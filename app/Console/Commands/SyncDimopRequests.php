<?php
namespace App\Console\Commands;

use App\Services\DimopSync;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Throwable;

class SyncDimopRequests extends Command
{
    protected $signature='dimop:sync {--fixture : Only the approved staging fixture}';
    protected $description='Create a CRM Lead and linked CRM Task for queued requests';
    public function handle(DimopSync $sync): int
    {
        $test=(bool)$this->option('fixture');
        if (!$test && (!app()->environment('production') || !config('dimop.enabled'))) {
            $this->info('Automatic CRM sync disabled');
            return self::SUCCESS;
        }
        $ids=$test?[DimopSync::FIXTURE]:DB::table('dimop_requests')
            ->whereIn('crm_state',['queued','lead_saved','synced'])->where('status','pending_approval')
            ->orderBy('created_at')->limit(20)->pluck('id');
        $failed=false;
        foreach ($ids as $id) {
            try {
                $sync->sync($id,$test);
            } catch (Throwable $e) {
                $failed=true;
            }
            $r=DB::table('dimop_requests')->find($id);
            $this->line(substr($id,0,8).' '.($r->crm_state??'missing').' '.($r->crm_error??''));
        }
        return $failed?self::FAILURE:self::SUCCESS;
    }
}
