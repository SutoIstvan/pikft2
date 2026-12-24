<?php
namespace App\Services;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use RuntimeException;
use Throwable;

final class DimopSync
{
    public const FIXTURE = '7a7dd490-0cb2-4e39-a7fb-bb3a0b533e61';

    private function client()
    {
        $path = config('dimop.credentials');
        if (!$path || !is_readable($path) || (fileperms($path) & 0077)) {
            throw new RuntimeException('Credentials unavailable');
        }
        $auth = json_decode(file_get_contents($path), true, 8, JSON_THROW_ON_ERROR);
        return Http::baseUrl('https://crm.pikft.hu/api')->withoutRedirecting()
            ->connectTimeout(5)->timeout(20)->acceptJson()
            ->withToken($auth['key'].':'.$auth['secret'], 'token');
    }

    public function sync(string $id, bool $fixture=false): void
    {
        $test = app()->environment('staging') && $fixture && $id===self::FIXTURE
            && DB::connection()->getDatabaseName()==='hostinger_dimopdev';
        if (!$test && (!app()->environment('production') || !config('dimop.enabled') || $fixture || $id===self::FIXTURE)) {
            throw new RuntimeException('Sync not enabled');
        }
        $row = DB::table('dimop_requests')->where('id',$id);
        $r = $row->first();
        if (!$r || $r->status !== 'pending_approval') throw new RuntimeException('Invalid request');
        if ($r->crm_state==='quote_saved') return;
        $lead = DimopCrm::lead($r);
        if ($test) {
            if ($lead['email']!=='teszt@example.invalid' || $r->gross!=352044) throw new RuntimeException('Invalid fixture');
            $lead=['first_name'=>'DIMOP TESZT','organization'=>'DIMOP TESZT · 7A7DD490'];
        }
        $who = $this->client()->get('method/frappe.auth.get_logged_user');
        if (!$who->ok() || $who->json('message') !== 'webshop@pikft.hu') throw new RuntimeException('Wrong CRM identity');

        foreach (['lead','task'] as $step) {
            $r=$row->first();
            $field='crm_'.$step.'_id';
            if ($r->$field) continue;
            $state=$step==='lead'?($test?'sandbox':'queued'):'lead_saved';
            $payload=$step==='lead'?$lead:DimopCrm::review($r,$r->crm_lead_id);
            if ($step==='task') {
                $payload['description']='<p>Forrás: '.($test?'dev.pikft.hu · TESZT':'pikft.hu').'</p>'.$payload['description'];
                if ($test) $payload['title']='DIMOP TESZT · 7A7DD490 · Nincs teendő';
            }
            $claim=(clone $row)->where('crm_state',$state)->whereNull($field)
                ->where('status','pending_approval')->update(['crm_state'=>$step.'_sending','crm_error'=>null,'updated_at'=>now()]);
            if (!$claim) throw new RuntimeException('Already claimed or requires review');
            $result='uncertain';
            $error='transport';
            try {
                $response=$this->client()->post('resource/CRM%20'.ucfirst($step),$payload);
                $name=$response->json('data.name');
                if (is_int($name) && $name > 0) $name=(string)$name;
                if (!$response->successful() || !is_string($name) || $name==='') {
                    $error='HTTP '.$response->status().' '.preg_replace('/[^a-zA-Z0-9_]/','',substr((string)$response->json('exc_type'),0,48));
                    if (in_array($response->status(),[400,401,403,404,417,422],true)) $result='rejected';
                    throw new RuntimeException('CRM rejected request');
                }
                (clone $row)->where('crm_state',$step.'_sending')->update([
                    $field=>$name,'crm_state'=>$step==='lead'?'lead_saved':'synced','updated_at'=>now()
                ]);
            } catch (Throwable $e) {
                // A timeout may mean Frappe saved the record. Never replay a POST blindly.
                (clone $row)->where('crm_state',$step.'_sending')->update([
                    'crm_state'=>$step.'_'.$result,'crm_error'=>$error,'updated_at'=>now()
                ]);
                throw new RuntimeException($step.' '.$result.' '.$error);
            }
        }
        $r=$row->first();
        if ($r->crm_state!=='synced' || !$r->crm_lead_id || !$r->crm_task_id) {
            throw new RuntimeException('Missing CRM records');
        }
        $payload=[
            'id'=>$id, 'lead'=>$r->crm_lead_id, 'task'=>(string)$r->crm_task_id,
            'company'=>$test?'DIMOP TESZT Kft.':$lead['organization'],
            'program'=>$r->program, 'settlement'=>$r->settlement,
            'net'=>(int)$r->net,'gross'=>(int)$r->gross,'extra'=>(int)$r->extra_gross,
            'items'=>json_decode($r->items,true,512,JSON_THROW_ON_ERROR),
        ];
        $response=$this->client()->post('method/pikft_hu.dimop.receive',[
            'payload'=>json_encode($payload,JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE)
        ]);
        if (!$response->successful() || $response->json('message')!==$id) {
            $row->update(['crm_error'=>'Quote HTTP '.$response->status()]);
            throw new RuntimeException('Quote rejected');
        }
        $row->where('crm_state','synced')->update(['crm_state'=>'quote_saved','crm_error'=>null,'updated_at'=>now()]);
    }
}
