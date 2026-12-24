<?php

namespace App\Http\Controllers;

use App\Services\DimopCatalog;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use RuntimeException;
use Symfony\Component\HttpFoundation\Response;
use Throwable;

/**
 * DIMOP Plusz eszközbeszerzés: product catalog with a procurement plan and quote request.
 */
class DimopCatalogController extends Controller
{
    public function show(Request $request, string $slug = ''): Response
    {
        abort_unless(isset(DimopCatalog::PAGES[$slug]), 404);

        [$type, $title, $heading, $description] = DimopCatalog::PAGES[$slug];
        $live = DimopCatalog::live();

        $partner = $request->query('k');
        if ($partner !== null) {
            $request->session()->put('dimop_partner', in_array($partner, DimopCatalog::PARTNERS, true) ? $partner : null);
        }

        $tabs = [];
        foreach (DimopCatalog::PAGES as $path => [$tabType]) {
            if ($path !== '') {
                $tabs[] = ['slug' => $path, 'type' => $tabType];
            }
        }

        $response = Inertia::render('site/dimop/eszkozbeszerzes', [
            'products' => DimopCatalog::products(),
            'tabs' => $tabs,
            'category' => $type ?: 'Laptop',
            'slug' => $slug,
            'base' => DimopCatalog::BASE,
            'title' => $title,
            'heading' => $heading,
            'description' => $description,
            'canonical' => 'https://pikft.hu'.DimopCatalog::BASE.($slug ? '/'.$slug : ''),
            'live' => $live,
        ])->toResponse($request);

        $response->headers->set('Cache-Control', 'private, no-store');
        $response->headers->set('X-Robots-Tag', $live ? 'index, follow' : 'noindex');

        return $response;
    }

    /** Old URLs (/dimop, /dimop-jelentkezes-gyorsitasa) point to the catalog. */
    public function legacy(Request $request): Response
    {
        $query = $request->server('QUERY_STRING', '');
        $url = (DimopCatalog::live() ? 'https://pikft.hu' : 'https://dev.pikft.hu').DimopCatalog::BASE.($query !== '' ? '?'.$query : '');

        return $request->header('X-Inertia') ? Inertia::location($url) : redirect()->away($url, 301);
    }

    public function store(Request $request): RedirectResponse
    {
        $live = DimopCatalog::live();

        // Requests are only stored in the production or the dev database (pibt rule).
        if (DB::connection()->getDatabaseName() !== ($live ? 'hostinger_pikft_db' : 'hostinger_dimopdev')) {
            throw ValidationException::withMessages([
                'form' => 'Az ajánlatkérés ezen a környezeten nem menthető. Kérdésedet a dimop@pikft.hu címen jelezheted.',
            ]);
        }

        $products = collect(DimopCatalog::products())->keyBy('sku');

        $v = $request->validate([
            'program' => 'required|in:B-26,C-26',
            'settlement' => 'required|in:net,gross',
            'company' => 'required|string|max:120',
            'tax' => ['required', 'regex:/^[0-9]{8}-[0-9]-[0-9]{2}$/'],
            'contact' => 'required|string|max:100',
            'email' => 'required|email:rfc|max:150',
            'phone' => ['required', 'regex:/^[+0-9 ()-]{7,30}$/', 'regex:/(?:\D*\d){7}/'],
            'project' => 'nullable|string|max:100',
            'notes' => 'nullable|string|max:1500',
            'document' => 'nullable|file|mimetypes:application/pdf|max:5120',
            'consent' => 'accepted',
            'lines' => 'required|array|min:1|max:50',
            'lines.*' => 'array:sku,qty,unit',
            'lines.*.unit' => 'required|integer|min:1',
            'lines.*.sku' => ['required', 'string', 'distinct', Rule::in($products->keys()->all())],
            'lines.*.qty' => 'required|integer|min:1|max:99',
        ], [
            'program' => 'Válassz konstrukciót.',
            'settlement' => 'Válassz elszámolási módot.',
            'company' => 'Add meg a cégnevet (legfeljebb 120 karakter).',
            'tax' => 'Ellenőrizd az adószám formátumát (12345678-1-12).',
            'contact' => 'Add meg a kapcsolattartó nevét.',
            'email' => 'Ellenőrizd az e-mail-címet.',
            'phone' => 'Adj meg érvényes telefonszámot legalább 7 számjeggyel.',
            'project' => 'A pályázati azonosító legfeljebb 100 karakter lehet.',
            'notes' => 'A megjegyzés legfeljebb 1500 karakter lehet.',
            'document' => 'Csak PDF tölthető fel, legfeljebb 5 MB méretben.',
            'consent' => 'Az ajánlatkéréshez fogadd el az adatkezelést.',
            'lines' => 'Ellenőrizd a kosarat (1–50 tétel).',
            'lines.*' => 'Ellenőrizd a kosarat. Frissítsd az oldalt, majd próbáld újra.',
        ]);

        $items = [];
        $net = $gross = $extra = 0;
        foreach ($v['lines'] as $line) {
            $p = $products[$line['sku']];
            $qty = (int) $line['qty'];
            $unit = $p['net'];
            if ($unit !== (int) $line['unit']) {
                throw ValidationException::withMessages([
                    'lines' => 'Az árak megváltoztak. Ellenőrizd a kosarad, majd küldd el újra az ajánlatkérést.',
                ]);
            }
            $sum = $qty * (int) round($unit * 1.27);
            $items[] = ['sku' => $p['sku'], 'name' => $p['name'], 'qty' => $qty, 'unit' => $unit, 'sum' => $sum, 'limit' => $p['limit']];
            $net += $unit * $qty;
            $gross += $sum;
            $extra += $qty * (int) round(max(0, $unit - $p['limit']) * 1.27);
        }

        $id = (string) Str::uuid();
        $contact = collect($v)->only(['company', 'tax', 'contact', 'email', 'phone', 'project', 'notes', 'consent'])->all();
        $dir = config('dimop.private').'/requests/'.$id;
        $pdf = Pdf::loadView('dimop-draft', compact('v', 'items', 'net', 'gross', 'extra', 'id'))
            ->setOption(['isRemoteEnabled' => false, 'isPhpEnabled' => false])->setPaper('a4')->output();

        File::ensureDirectoryExists($dir, 0700);
        try {
            if (File::put($dir.'/draft.pdf', $pdf) !== strlen($pdf)) {
                throw new RuntimeException('Draft write failed');
            }
            if ($request->hasFile('document')) {
                $request->file('document')->move($dir, 'document.pdf');
            }
            DB::table('dimop_requests')->insert([
                'id' => $id, 'program' => $v['program'], 'settlement' => $v['settlement'],
                'crm_state' => $live ? 'queued' : 'sandbox',
                'partner' => $request->session()->get('dimop_partner'),
                'contact_encrypted' => encrypt($contact), 'items' => json_encode($items, JSON_THROW_ON_ERROR),
                'net' => $net, 'gross' => $gross, 'extra_gross' => $extra,
                'has_attachment' => $request->hasFile('document') || is_file($dir.'/document.pdf'),
                'created_at' => now(), 'updated_at' => now(),
            ]);
        } catch (Throwable $e) {
            File::deleteDirectory($dir);
            throw $e;
        }

        Inertia::flash('dimopReference', strtoupper(substr($id, 0, 8)));

        return back();
    }
}
