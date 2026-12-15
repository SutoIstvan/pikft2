<?php

namespace App\Http\Controllers;

use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\Response;

/**
 * Website-building questionnaire (Weboldal készítési kérdőív).
 */
class QuestionnaireController extends Controller
{
    private const RECIPIENT = 'info@pikft.hu';

    /**
     * Single-value fields, grouped by questionnaire section.
     */
    private const TEXT_FIELDS = [
        'company', 'contact', 'phone', 'email', 'address', 'companyData',                       // 1. Cégadatok
        'mainGoal',                                                                              // 2. Cél
        'van_domain', 'domainName', 'domainProvider', 'domainWant', 'van_tarhely',               // 3. Domain
        'domain_email', 'emailAccounts',
        'van_jelenlegi', 'currentWebsite', 'keepOld', 'removeOld',                               // 4. Jelenlegi weboldal
        'style', 'colors', 'logo', 'arculat', 'likedSites', 'likedReason', 'dislikedSites',      // 5. Arculat
        'otherMenu', 'kesz_szoveg', 'mainService', 'introText', 'services',                      // 6. Tartalom
        'sajat_kepek', 'fotozas', 'stock_foto', 'video', 'documents',                            // 7. Képek
        'referenciak_megjelenitese', 'references',                                               // 8. Referenciák
        'kapcsolati_urlap', 'ajanlatkero_urlap', 'google_terkep', 'displayPhone',                // 9. Kapcsolat
        'displayEmail', 'displayAddress', 'openingHours',
        'otherFeatures',                                                                         // 10. Funkciók
        'seo_igeny', 'hirdetesi_igeny', 'keywords', 'regions', 'kampany_beallitas',              // 11. SEO
        'social_bekotes', 'facebook', 'instagram', 'linkedin', 'tiktok', 'youtube',              // 12. Social
        'adatvedelmi', 'aszf', 'urlap_adatkezeles', 'hirlevel_adatkezeles',                      // 13. Jogi
        'accessNote',                                                                            // 14. Hozzáférések
        'deadline', 'fix_hatarido', 'deadlineReason', 'materialDate',                            // 15. Határidő
        'atadas_utani_frissites', 'havi_karbantartas',                                           // 16. Karbantartás
        'van_koltsegkeret', 'koltsegkeret',                                                      // 17. Költségkeret
        'otherNeeds',                                                                            // 18. Egyéb
    ];

    /**
     * Multi-choice (checkbox group) fields.
     */
    private const LIST_FIELDS = [
        'weboldal_celja', 'jelenlegi_problema', 'menupontok', 'kepek_formaja', 'referencia_forma',
        'ajanlatkero_mezok', 'funkciok', 'hozzaferesek', 'karbantartasi_igeny', 'mellekletek',
    ];

    /**
     * Send the questionnaire by email.
     */
    public function submit(Request $request): RedirectResponse
    {
        $request->validate([
            'company' => 'required|string|max:255',
            'contact' => 'required|string|max:255',
            'email' => 'required|email',
        ], [], [
            'company' => 'Cég neve',
            'contact' => 'Kapcsolattartó neve',
            'email' => 'E-mail cím',
        ]);

        $data = $this->collectData($request);

        Mail::send('emails.kerdoiv', ['data' => $data], function ($message) use ($data) {
            $message->to(self::RECIPIENT)
                ->replyTo($data['email'], $data['contact'])
                ->subject('Weboldal készítési kérdőív – '.($data['company'] ?: $data['contact']));
        });

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Köszönjük! A kérdőívet sikeresen elküldtük!',
        ]);

        return back();
    }

    /**
     * Download the (possibly partially filled) questionnaire as PDF.
     */
    public function downloadPdf(Request $request): Response
    {
        $data = $this->collectData($request);

        return Pdf::setOptions(['defaultFont' => 'DejaVu Sans'])
            ->loadView('pdf.kerdoiv_pdf', ['data' => $data])
            ->setPaper('a4', 'portrait')
            ->download('weboldal_kerdoiv_'.date('Y-m-d').'.pdf');
    }

    /**
     * Collect all questionnaire answers, ignoring malformed input.
     *
     * @return array<string, string|list<string>>
     */
    private function collectData(Request $request): array
    {
        $data = [];

        foreach (self::TEXT_FIELDS as $field) {
            $value = $request->input($field);
            $data[$field] = is_scalar($value) ? mb_substr(trim((string) $value), 0, 5000) : '';
        }

        foreach (self::LIST_FIELDS as $field) {
            $value = $request->input($field);
            $data[$field] = is_array($value)
                ? array_values(array_filter($value, fn ($v) => is_string($v) && $v !== ''))
                : [];
        }

        return $data;
    }
}
