<?php

namespace App\Services;

/**
 * DIMOP Plusz eszközbeszerzés catalog (ported from the pibt project).
 * Products are read from the shared private directory, outside the repository.
 */
final class DimopCatalog
{
    public const BASE = '/dimop-plusz-eszkozbeszerzes';

    /** Partner codes accepted in the `?k=` query string. */
    public const PARTNERS = ['P001', 'P002', 'FB01'];

    /**
     * slug => [product type, page title, heading, description]
     *
     * @var array<string, array{0: string, 1: string, 2: string, 3: string}>
     */
    public const PAGES = [
        '' => ['', 'DIMOP Plusz 1.2.6 – Eszközbeszerzés és árajánlat', 'DIMOP Plusz eszközbeszerzés vállalkozásoknak', 'Válassz laptopot, asztali számítógépet, monitort vagy hálózati eszközt. Ellenőrizd a keretet, és kérj tételes ajánlatot minősített beszállítótól.'],
        'laptop' => ['Laptop', 'DIMOP Plusz laptopok és notebookok', 'Üzleti laptopok DIMOP Plusz eszközbeszerzéshez', 'Hasonlítsd össze az üzleti notebookokat memória, processzor és kijelző alapján. Nézd meg a bruttó ráfizetést, majd kérj ajánlatot.'],
        'asztali-szamitogep' => ['Számítógép', 'DIMOP Plusz asztali számítógépek', 'Asztali számítógépek DIMOP Plusz pályázathoz', 'Keress irodai PC-t a szükséges memória, tárhely és processzor alapján. Állítsd össze a munkaállomásokat, és kérj tételes árajánlatot.'],
        'monitor' => ['Monitor', 'DIMOP Plusz monitorok irodai munkához', 'Monitorok DIMOP Plusz eszközbeszerzéshez', 'Válassz irodai monitort képátló, felbontás és paneltípus alapján. Ellenőrizd a nettó árat és a bruttó keretkülönbséget ajánlatkérés előtt.'],
        'mobiltelefon' => ['Mobiltelefon', 'DIMOP Plusz mobiltelefonok', 'Céges mobiltelefonok DIMOP Plusz pályázathoz', 'Hasonlítsd össze az okostelefonok kijelzőjét, memóriáját és tárhelyét. Tervezd meg a céges telefonbeszerzést, és kérj ajánlatot.'],
        'tablet' => ['Tablet', 'DIMOP Plusz tabletek és táblagépek', 'Tabletek DIMOP Plusz eszközbeszerzéshez', 'Válassz táblagépet helyszíni adatfelvételhez vagy ügyfélbemutatóhoz. Nézd meg a memória és a tárhely méretét, majd kérj céges ajánlatot.'],
        'nas' => ['NAS', 'DIMOP Plusz NAS hálózati adattárolás', 'NAS hálózati adattároló DIMOP Plusz pályázathoz', 'Tervezz közös fájltárolást az irodában. Ellenőrizd a NAS lemezhelyeit, a meghajtók kapacitását és az árat, majd kérj ajánlatot.'],
        'router' => ['Router', 'DIMOP Plusz routerek céges hálózathoz', 'Üzleti routerek DIMOP Plusz eszközbeszerzéshez', 'Vesd össze a routerek WAN és LAN csatlakozóit az irodai hálózat sebességével. Ellenőrizd a keretet, és kérj ajánlatot.'],
        'nyomtato' => ['Nyomtató', 'DIMOP Plusz irodai nyomtató', 'Irodai nyomtató DIMOP Plusz pályázathoz', 'Nézd meg a színes lézernyomtató felbontását, kétoldalas nyomtatási lehetőségét és hálózati csatlakozását. Kérj tételes ajánlatot.'],
    ];

    /** The production site (pikft.hu) is detected by its install path, as on pibt. */
    public static function live(): bool
    {
        return base_path() === '/home/hostinger/web/pikft.hu/public_html';
    }

    /**
     * Products with the computed net price. The purchase price (`source`) never leaves the server.
     *
     * @return list<array<string, mixed>>
     */
    public static function products(): array
    {
        $rows = json_decode(file_get_contents(config('dimop.private').'/products.json'), true, 512, JSON_THROW_ON_ERROR);

        foreach ($rows as &$p) {
            $p['net'] = DimopPricing::net($p['source'], $p['limit']);
            unset($p['source']);
        }

        return $rows;
    }
}
