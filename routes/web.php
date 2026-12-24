<?php

use App\Http\Controllers\ContactController;
use App\Http\Controllers\QuestionnaireController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::inertia('/', 'welcome')->name('home');

/*
|--------------------------------------------------------------------------
| Public site pages (migrated from the old site, same URLs)
|--------------------------------------------------------------------------
*/

Route::inertia('/contacts', 'site/contacts')->name('contacts');
Route::inertia('/references', 'site/references')->name('references');
Route::inertia('/gdpr', 'site/gdpr')->name('gdpr');

// DIMOP Plusz / OKM Business
Route::inertia('/okm-business', 'site/okm-business')->name('dimop');
// DIMOP Plusz eszközbeszerzés catalog (ported from pibt). It also redirects /dimop-jelentkezes-gyorsitasa.
require __DIR__.'/dimop-catalog.php';
Route::inertia('/dimop-plusz-1-2-6-b-palyazati-lehetosegek-vallalkozasoknak', 'site/dimop/plusz')->name('dimopplusz');
Route::inertia('/dimop-plusz-1-2-6-b-palyazat-gyakran-ismert-kerdesek', 'site/dimop/gyik')->name('dimoppluszgyik');
Route::inertia('/mali', 'site/dimop/mali')->name('dimopplusz2');
Route::inertia('/dimop-plusz-wiki', 'site/dimop/wiki')->name('dimopwiki');

Route::prefix('services')->name('services.')->group(function () {
    $services = [
        'server-maintenance' => 'server_maintenance',
        'network-infrastructure' => 'network_infrastructure',
        'access-control-systems' => 'access_control_systems',
        'surveillance-systems' => 'surveillance_systems',
        'computer-services' => 'computer_services',
        'web-development' => 'web_development',
    ];

    foreach ($services as $slug => $name) {
        Route::get($slug, fn () => Inertia::render('site/services/show', ['slug' => $slug]))->name($name);
    }

    Route::inertia('weboldal_keszitesi_kerdoiv', 'site/services/kerdoiv')->name('weboldal_keszitesi_kerdoiv');
    // The PDF download is a plain fetch (not an Inertia visit) and sends no email, so it is throttled more loosely.
    Route::post('kerdoiv/pdf', [QuestionnaireController::class, 'downloadPdf'])->middleware('throttle:20,1')->name('kerdoiv.pdf');
});

Route::middleware('throttle:5,1')->group(function () {
    Route::post('/contact', [ContactController::class, 'submit'])->name('contact.submit');
    Route::post('/phone', [ContactController::class, 'phonesubmit'])->name('contact.phonesubmit');
    Route::post('/kalkulacio', [ContactController::class, 'kalkulacioSubmit'])->name('kalkulacio.submit');
    Route::post('/services/kerdoiv/submit', [QuestionnaireController::class, 'submit'])->name('services.kerdoiv.submit');
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';
