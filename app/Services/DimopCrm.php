<?php

namespace App\Services;

final class DimopCrm
{
    /** No transport here. Only the server may supply the resolved CRM Lead ID. */
    public static function lead(object $request): array
    {
        $contact = decrypt($request->contact_encrypted);
        return [
            'first_name' => $contact['contact'],
            'organization' => $contact['company'],
            'email' => $contact['email'],
            'phone' => $contact['phone'],
        ];
    }

    public static function review(object $request, string $leadId): array
    {
        if (trim($leadId)==='' || $request->status !== 'pending_approval') {
            throw new \LogicException('A feladathoz CRM-azonosító és jóváhagyásra váró kérelem szükséges.');
        }
        $contact = decrypt($request->contact_encrypted);
        $items = json_decode($request->items,true,512,JSON_THROW_ON_ERROR);
        $money = static fn($n) => number_format($n,0,',',' ').' Ft';
        $ref = strtoupper(substr($request->id,0,8));
        $mode = match ($request->settlement) {
            'net'=>'nettó', 'gross'=>'bruttó'
        };
        $lines = [
            'Kérelem: '.$request->id,
            'Adószám: '.$contact['tax'],
            'Pályázati azonosító: '.($contact['project'] ?? 'nincs megadva'),
            'Elszámolás: '.$mode,
            'Partner: '.($request->partner ?? 'közvetlen'),
            'Támogatói okirat: '.($request->has_attachment?'feltöltve':'nincs'),
        ];
        foreach ($items as $item) {
            $lines[] = sprintf('%s (%s) · %d db · bruttó %s',$item['name'],$item['sku'],$item['qty'],$money($item['sum']));
        }
        $lines[] = 'Nettó összesen: '.$money($request->net);
        $lines[] = 'Bruttó összesen: '.$money($request->gross);
        $lines[] = 'Ráfizetés (bruttó): '.$money($request->extra_gross);
        if (!empty($contact['notes'])) $lines[] = 'Ügyfél megjegyzése: '.$contact['notes'];
        return [
            'title'=>"DIMOP {$request->program} · {$ref} · Ár és készlet ellenőrzése",
            'priority'=>'Low',
            'status'=>'Todo',
            'reference_doctype'=>'CRM Lead',
            'reference_docname'=>$leadId,
            'description'=>'<p>Az ajánlattervezet jóváhagyásra vár. A feladat lezárása nem engedélyezi a kiküldést.</p><p>'.
                implode('<br>',array_map(static fn($v)=>e($v),$lines)).'</p>',
        ];
    }
}
