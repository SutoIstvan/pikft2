<?php

use App\Http\Controllers\DimopCatalogController;
use App\Services\DimopCatalog;
use Illuminate\Support\Facades\Route;

// As on pibt: never show debug pages on the public catalog and quote endpoints.
if (request()->is('dimop', 'dimop-plusz-eszkozbeszerzes', 'dimop-plusz-eszkozbeszerzes/*', 'dimop-jelentkezes-gyorsitasa')) {
    config(['app.debug' => false]);
}

Route::get('/dimop-jelentkezes-gyorsitasa', [DimopCatalogController::class, 'legacy']);
Route::get('/dimop', [DimopCatalogController::class, 'legacy']);
Route::get(DimopCatalog::BASE, [DimopCatalogController::class, 'show'])->name('dimop-jelentkezes-gyorsitasa');
Route::get(DimopCatalog::BASE.'/{slug}', [DimopCatalogController::class, 'show'])->name('dimop.catalog');
Route::post('/dimop', [DimopCatalogController::class, 'store'])->middleware('throttle:6,1')->name('dimop.request');
