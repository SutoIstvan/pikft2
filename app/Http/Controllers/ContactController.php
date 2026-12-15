<?php

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;

class ContactController extends Controller
{
    /**
     * Address that receives every form submission of the public site.
     */
    private const RECIPIENT = 'info@pikft.hu';

    /**
     * Quote request / contact form.
     */
    public function submit(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => 'required|max:255',
            'email' => 'required|email',
            // DIMOP lead forms (with business_year) have an optional message.
            'message' => 'nullable|required_without:business_year|min:10|max:5000',
            'company' => 'nullable|max:255',
            'phone' => 'nullable|max:50',
            'service' => 'nullable|string|max:255',
            'business_year' => 'nullable|in:igen',
            'company_location' => 'nullable|string|max:255',
            'webshop' => 'nullable|string|max:255',
            'accept' => 'accepted',
        ], [
            'business_year.in' => 'Sajnos 1 lezárt üzleti év hiányában nem indulhat ezen a pályázaton.',
        ], [
            'name' => 'Név',
            'email' => 'E-mail cím',
            'message' => 'Üzenet',
            'company' => 'Cég',
            'phone' => 'Telefonszám',
            'service' => 'Szolgáltatás',
            'accept' => 'Adatkezelési feltételek',
        ]);

        $isDimopLead = ! empty($validated['business_year']);

        Mail::send('emails.contact', ['data' => $validated], function ($message) use ($validated, $isDimopLead) {
            $message->to(self::RECIPIENT)
                ->replyTo($validated['email'], $validated['name'])
                ->subject($isDimopLead ? 'DIMOP Plusz jelentkezés' : 'Ajánlatkérés');
        });

        // As on the old site, DIMOP leads continue on the "next steps" page.
        if ($isDimopLead) {
            Inertia::flash('toast', [
                'type' => 'success',
                'message' => 'Köszönjük a jelentkezésed! Kérjük, kövesd az alábbi lépéseket.',
            ]);

            return redirect()->route('dimop-jelentkezes-gyorsitasa');
        }

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Köszönjük! Üzenetét sikeresen elküldtük, munkatársunk hamarosan felveszi Önnel a kapcsolatot.',
        ]);

        return back();
    }

    /**
     * DIMOP Plusz application: applicant data, uploaded documents and the cost calculation.
     */
    public function kalkulacioSubmit(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'company' => 'required|max:255',
            'name' => 'required|max:255',
            'phone' => 'required|max:255',
            'email' => 'required|email',
            'business_year' => 'required|in:igen',
            'company_location' => 'required|string|max:255',
            'webshop' => 'required|string|max:255',
            'mode' => 'required|in:netto,brutto',
            'eszkozok' => 'nullable|array|max:50',
            'eszkozok.*.nev' => 'required|string|max:255',
            'eszkozok.*.egysegar' => 'required|integer|min:0',
            'eszkozok.*.mennyiseg' => 'required|integer|min:0|max:999',
            'eszkozok.*.osszesen' => 'required|integer|min:0',
            'immaterialis' => 'nullable|array|max:100',
            'immaterialis.*.cel' => 'nullable|string|max:255',
            'immaterialis.*.nev' => 'required|string|max:255',
            'immaterialis.*.me' => 'nullable|string|max:255',
            'immaterialis.*.egysegar' => 'required|integer|min:0',
            'immaterialis.*.mennyiseg' => 'required|integer|min:0|max:999',
            'immaterialis.*.felhasznalo' => 'required|integer|min:0|max:999',
            'immaterialis.*.osszesen' => 'required|integer|min:0',
            'documents' => 'nullable|array|max:20',
            'documents.*' => 'file|max:10240|mimes:pdf,doc,docx,jpg,jpeg,png,zip',
            'accept' => 'accepted',
        ], [
            'business_year.in' => 'Sajnos 1 lezárt üzleti év hiányában nem indulhat ezen a pályázaton.',
        ], [
            'company' => 'Adószám',
            'name' => 'Név',
            'phone' => 'Telefonszám',
            'email' => 'E-mail cím',
            'business_year' => 'Lezárt üzleti év',
            'company_location' => 'Cég székhelye',
            'webshop' => 'Webáruház',
            'documents' => 'Dokumentumok',
            'documents.*' => 'Dokumentum',
            'accept' => 'Adatkezelési feltételek',
        ]);

        $eszkozok = $validated['eszkozok'] ?? [];
        $immaterialis = $validated['immaterialis'] ?? [];
        $sumEszkoz = array_sum(array_column($eszkozok, 'osszesen'));
        $sumImmaterialis = array_sum(array_column($immaterialis, 'osszesen'));

        $data = [
            'company' => $validated['company'],
            'name' => $validated['name'],
            'phone' => $validated['phone'],
            'email' => $validated['email'],
            'businessYear' => $validated['business_year'],
            'companyLocation' => $validated['company_location'],
            'webshopStatus' => $validated['webshop'],
            'mode' => $validated['mode'],
            'eszkozok' => $eszkozok,
            'immaterialis' => $immaterialis,
            'sum_eszkoz' => $sumEszkoz,
            'sum_immaterialis' => $sumImmaterialis,
            'sum_total' => $sumEszkoz + $sumImmaterialis,
            'documents' => array_map(
                fn ($file) => ['name' => $file->getClientOriginalName()],
                $request->file('documents', []),
            ),
        ];

        // Documents are attached to the e-mail instead of being stored publicly.
        Mail::send('emails.kalkulacio', ['data' => $data], function ($message) use ($data, $request) {
            $message->to(self::RECIPIENT)
                ->replyTo($data['email'], $data['name'])
                ->subject('DIMOP Plusz kalkuláció – '.($data['company'] ?: $data['name']));

            foreach ($request->file('documents', []) as $file) {
                $message->attach($file->getRealPath(), [
                    'as' => $file->getClientOriginalName(),
                    'mime' => $file->getMimeType(),
                ]);
            }
        });

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'A kalkuláció sikeresen elküldve! Hamarosan felvesszük veled a kapcsolatot.',
        ]);

        return back();
    }

    /**
     * "Visszahívás kérése" – callback request with a phone number only.
     */
    public function phonesubmit(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'phone' => ['required', 'max:50', 'regex:/^[0-9+()\/\-\s]{6,}$/'],
            'accept' => 'accepted',
        ], [], [
            'phone' => 'Telefonszám',
            'accept' => 'Adatkezelési feltételek',
        ]);

        Mail::send('emails.callback', ['phone' => $validated['phone']], function ($message) {
            $message->to(self::RECIPIENT)
                ->subject('Visszahívás kérése');
        });

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Köszönjük! Hamarosan visszahívjuk.',
        ]);

        return back();
    }
}
