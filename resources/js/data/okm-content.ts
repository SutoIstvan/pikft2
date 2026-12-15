/**
 * OKM Business product description, migrated from the old site (dimop.blade.php).
 * Static, trusted HTML rendered inside the Prose wrapper.
 */

export type TocEntry = {
    id: string;
    title: string;
    children: { id: string; title: string }[];
};

export const okmToc: TocEntry[] = [
    {
        id: 'chapter-1',
        title: '1. Bevezetés',
        children: [
            {
                id: 'subchapter-1-1',
                title: '1.1 A digitális dokumentumkezelés szerepe a vállalkozásoknál',
            },
            {
                id: 'subchapter-1-2',
                title: '1.2 Az Okm Business rendszer célja',
            },
            {
                id: 'subchapter-1-3',
                title: '1.3 Milyen problémákat old meg',
            },
        ],
    },
    {
        id: 'chapter-2',
        title: '2. Rendszer áttekintés',
        children: [
            {
                id: 'subchapter-2-1',
                title: '2.1 Az Okm Business felépítése',
            },
            {
                id: 'subchapter-2-2',
                title: '2.2 Fő funkcionális területek',
            },
            {
                id: 'subchapter-2-3',
                title: '2.3 Felhasználási területek (KKV, ipar, szolgáltatás)',
            },
        ],
    },
    {
        id: 'chapter-3',
        title: '3. Fő funkciók',
        children: [
            {
                id: 'subchapter-3-1',
                title: '3.1 Dokumentumtár és fájlkezelés',
            },
            {
                id: 'subchapter-3-2',
                title: '3.2 Verziókezelés és előzmények',
            },
            {
                id: 'subchapter-3-3',
                title: '3.3 Metaadatok és címkézés',
            },
            {
                id: 'subchapter-3-4',
                title: '3.4 Jogosultságkezelés és hozzáférés',
            },
            {
                id: 'subchapter-3-5',
                title: '3.5 Keresés és szűrés (teljes szöveges keresés)',
            },
            {
                id: 'subchapter-3-6',
                title: '3.6 Automatikus archiválás',
            },
        ],
    },
    {
        id: 'chapter-4',
        title: '4. Dokumentumkezelési folyamatok',
        children: [
            {
                id: 'subchapter-4-1',
                title: '4.1 Dokumentumok feltöltése és rendszerezése',
            },
            {
                id: 'subchapter-4-2',
                title: '4.2 Jóváhagyási folyamatok (workflow)',
            },
            {
                id: 'subchapter-4-3',
                title: '4.3 Verziókövetés és audit napló',
            },
            {
                id: 'subchapter-4-4',
                title: '4.4 Iratkezelési szabályok és struktúra',
            },
        ],
    },
    {
        id: 'chapter-5',
        title: '5. CRM irányultság és ügyfélkezelés',
        children: [
            {
                id: 'subchapter-5-1',
                title: '5.1 Ügyfélmappák és struktúra',
            },
            {
                id: 'subchapter-5-2',
                title: '5.2 Projektek és ügyfélhez kötött dokumentumok',
            },
            {
                id: 'subchapter-5-3',
                title: '5.3 Státuszkezelés és nyomon követés',
            },
            {
                id: 'subchapter-5-4',
                title: '5.4 Kapcsolattartási adatok kezelése',
            },
            {
                id: 'subchapter-5-5',
                title: '5.5 Ajánlatok, szerződések kezelése',
            },
        ],
    },
    {
        id: 'chapter-6',
        title: '6. Adminisztrációs felület',
        children: [
            {
                id: 'subchapter-6-1',
                title: '6.1 Felhasználók kezelése',
            },
            {
                id: 'subchapter-6-2',
                title: '6.2 Jogosultsági rendszer (role alapú hozzáférés)',
            },
            {
                id: 'subchapter-6-3',
                title: '6.3 Csoportok és szervezeti egységek',
            },
            {
                id: 'subchapter-6-4',
                title: '6.4 Naplózás és audit',
            },
            {
                id: 'subchapter-6-5',
                title: '6.5 Rendszerbeállítások',
            },
        ],
    },
    {
        id: 'chapter-7',
        title: '7. Automatizálás és workflow',
        children: [
            {
                id: 'subchapter-7-1',
                title: '7.1 Automatizált folyamatok',
            },
            {
                id: 'subchapter-7-2',
                title: '7.2 Esemény alapú műveletek',
            },
            {
                id: 'subchapter-7-3',
                title: '7.3 Jóváhagyási láncok kialakítása',
            },
            {
                id: 'subchapter-7-4',
                title: '7.4 Értesítések és státuszváltások',
            },
        ],
    },
    {
        id: 'chapter-8',
        title: '8. Integrációs lehetőségek',
        children: [
            {
                id: 'subchapter-8-1',
                title: '8.1 Külső rendszerekkel való kapcsolat',
            },
            {
                id: 'subchapter-8-2',
                title: '8.2 API alapú integráció',
            },
            {
                id: 'subchapter-8-3',
                title: '8.3 Irodai szoftverekkel való együttműködés',
            },
            {
                id: 'subchapter-8-4',
                title: '8.4 E-mail integráció',
            },
        ],
    },
    {
        id: 'chapter-9',
        title: '9. Keresés és riportálás',
        children: [
            {
                id: 'subchapter-9-1',
                title: '9.1 Speciális keresési lehetőségek',
            },
            {
                id: 'subchapter-9-2',
                title: '9.2 Mentett keresések',
            },
            {
                id: 'subchapter-9-3',
                title: '9.3 Riportok és kimutatások',
            },
        ],
    },
    {
        id: 'chapter-10',
        title: '10. Biztonság és adatvédelem',
        children: [
            {
                id: 'subchapter-10-1',
                title: '10.1 Adatbiztonsági megoldások',
            },
            {
                id: 'subchapter-10-2',
                title: '10.2 Hozzáférés szabályozás',
            },
            {
                id: 'subchapter-10-3',
                title: '10.3 Mentések és visszaállítás',
            },
            {
                id: 'subchapter-10-4',
                title: '10.4 Jogszabályi megfelelés',
            },
        ],
    },
    {
        id: 'chapter-11',
        title: '11. Rendszer architektúra',
        children: [
            {
                id: 'subchapter-11-1',
                title: '11.1 Szerver oldali működés',
            },
            {
                id: 'subchapter-11-2',
                title: '11.2 Skálázhatóság',
            },
            {
                id: 'subchapter-11-3',
                title: '11.3 Telepítési lehetőségek (helyi / felhő)',
            },
        ],
    },
    {
        id: 'chapter-12',
        title: '12. Használati példák',
        children: [
            {
                id: 'subchapter-12-1',
                title: '12.1 Dokumentumkezelés cégen belül',
            },
            {
                id: 'subchapter-12-2',
                title: '12.2 Pályázatkezelés',
            },
            {
                id: 'subchapter-12-3',
                title: '12.3 Projektmenedzsment támogatás',
            },
            {
                id: 'subchapter-12-4',
                title: '12.4 Szerződéskezelés',
            },
        ],
    },
    {
        id: 'chapter-13',
        title: '13. Előnyök és üzleti érték',
        children: [
            {
                id: 'subchapter-13-1',
                title: '13.1 Időmegtakarítás',
            },
            {
                id: 'subchapter-13-2',
                title: '13.2 Átláthatóság növelése',
            },
            {
                id: 'subchapter-13-3',
                title: '13.3 Hibák csökkentése',
            },
            {
                id: 'subchapter-13-4',
                title: '13.4 Digitalizáció támogatása',
            },
        ],
    },
    {
        id: 'chapter-14',
        title: '14. Bevezetési folyamat',
        children: [
            {
                id: 'subchapter-14-1',
                title: '14.1 Igényfelmérés',
            },
            {
                id: 'subchapter-14-2',
                title: '14.2 Testreszabás',
            },
            {
                id: 'subchapter-14-3',
                title: '14.3 Oktatás',
            },
            {
                id: 'subchapter-14-4',
                title: '14.4 Élesítés',
            },
        ],
    },
    {
        id: 'chapter-15',
        title: '15. Támogatás és üzemeltetés',
        children: [
            {
                id: 'subchapter-15-1',
                title: '15.1 Rendszerkarbantartás',
            },
            {
                id: 'subchapter-15-2',
                title: '15.2 Frissítések',
            },
            {
                id: 'subchapter-15-3',
                title: '15.3 Ügyféltámogatás',
            },
        ],
    },
    {
        id: 'chapter-16',
        title: '16. Technikai követelmények',
        children: [
            {
                id: 'subchapter-16-1',
                title: '16.1 Hardver igények',
            },
            {
                id: 'subchapter-16-2',
                title: '16.2 Szoftver környezet',
            },
            {
                id: 'subchapter-16-3',
                title: '16.3 Hálózati követelmények',
            },
        ],
    },
    {
        id: 'chapter-17',
        title: '17. Bővíthetőség és testreszabás',
        children: [
            {
                id: 'subchapter-17-1',
                title: '17.1 Egyedi fejlesztések',
            },
            {
                id: 'subchapter-17-2',
                title: '17.2 Moduláris bővítés',
            },
            {
                id: 'subchapter-17-3',
                title: '17.3 Céges igényekhez igazítás',
            },
        ],
    },
    {
        id: 'chapter-18',
        title: '18. Összefoglalás',
        children: [
            {
                id: 'subchapter-18-1',
                title: '18.1 Miért az Okm Business',
            },
            {
                id: 'subchapter-18-2',
                title: '18.2 Versenyelőnyök',
            },
            {
                id: 'subchapter-18-3',
                title: '18.3 Jövőbeni fejlesztési irányok',
            },
        ],
    },
];

export const okmHtml =
    '<h2 id="chapter-1">1. Bevezetés</h2>\n <h3 id="subchapter-1-1">1.1 A digitális dokumentumkezelés szerepe a vállalkozásoknál</h3>\n <div class="gallery"><img src="/images/okm/1.jpeg" alt="OKM Business képernyőkép" loading="lazy" />\n <img src="/images/okm/2.jpeg" alt="OKM Business képernyőkép" loading="lazy" /></div>\n<p>A modern vállalkozások működésének egyik legkritikusabb eleme az információ gyors és pontos elérhetősége. A napi működés során keletkező dokumentumok – szerződések, ajánlatok, számlák, műszaki leírások, ügyféladatok – kezelése hagyományos módszerekkel egyre kevésbé hatékony.</p>\n <p>A papíralapú vagy rendezetlen digitális tárolás problémái:</p>\n <ul>\n <li>dokumentumok nehézkes visszakeresése </li>\n <li>verziók elvesztése vagy felülírása </li>\n <li>párhuzamos munkavégzés akadályozottsága </li>\n <li>átláthatatlan jogosultságkezelés </li>\n <li>hibás vagy elavult információk használata </li>\n </ul>\n <p>A digitális dokumentumkezelő rendszerek célja ezeknek a problémáknak a megszüntetése, strukturált, kereshető és biztonságos környezet biztosításával.</p>\n <p>Az Okm Business ebben a környezetben nem csak egy tárhely, hanem egy <strong>üzleti folyamatokat támogató központi rendszer</strong>, amely:</p>\n <ul>\n <li>egységesíti a dokumentumkezelést </li>\n <li>szabályozza a hozzáféréseket </li>\n <li>biztosítja a nyomon követhetőséget </li>\n <li>támogatja az együttműködést </li>\n </ul>\n <h3 id="subchapter-1-2">1.2 Az Okm Business rendszer célja</h3>\n <div class="gallery"><img src="/images/okm/3.jpeg" alt="OKM Business képernyőkép" loading="lazy" />\n <img src="/images/okm/4.jpeg" alt="OKM Business képernyőkép" loading="lazy" /></div>\n<p>Az Okm Business rendszer célja, hogy a vállalkozások számára egy olyan integrált platformot biztosítson, amely egyszerre kezeli:</p>\n <ul>\n <li>a dokumentumokat </li>\n <li>az ügyfélhez kapcsolódó adatokat </li>\n <li>a belső folyamatokat </li>\n <li>az együttműködést </li>\n </ul>\n <p>A rendszer kialakítása során az alábbi üzleti igények kerültek fókuszba:</p>\n <ul>\n <li>gyors dokumentumelérés (másodpercek alatt) </li>\n <li>strukturált adattárolás </li>\n <li>ügyfél- és projektalapú gondolkodás </li>\n <li>automatizált jóváhagyási és feldolgozási folyamatok </li>\n <li>skálázható működés növekvő cégek számára </li>\n </ul>\n <p>Az Okm Business nem egy általános fájlkezelő, hanem egy <strong>folyamatközpontú vállalati rendszer</strong>, amely támogatja a napi operatív működést és a vezetői döntéshozatalt is.</p>\n <h3 id="subchapter-1-3">1.3 Milyen problémákat old meg</h3>\n <div class="gallery"><img src="/images/okm/5.jpeg" alt="OKM Business képernyőkép" loading="lazy" />\n <img src="/images/okm/6.jpeg" alt="OKM Business képernyőkép" loading="lazy" /></div>\n<p>Az Okm Business bevezetésével a vállalkozások a következő tipikus problémákat tudják megszüntetni:</p>\n <p><strong>1. Dokumentumok szétszórtsága</strong><br />Fájlok különböző számítógépeken, e-mailekben, pendrive-okon.<br />→ Megoldás: központi, strukturált dokumentumtár.</p>\n <p><strong>2. Verziókezelési problémák</strong><br />Nem egyértelmű, melyik a legfrissebb dokumentum.<br />→ Megoldás: automatikus verziókövetés és előzmények.</p>\n <p><strong>3. Lassú visszakeresés</strong><br />Időigényes keresés mappák között.<br />→ Megoldás: teljes szöveges és metaadat alapú keresés.</p>\n <p><strong>4. Jogosultsági káosz</strong><br />Nem megfelelő hozzáférések, adatbiztonsági kockázat.<br />→ Megoldás: role alapú hozzáférés-kezelés.</p>\n <p><strong>5. Folyamatok hiánya</strong><br />Nincs kontroll a jóváhagyások, státuszok felett.<br />→ Megoldás: automatizált workflow és státuszkezelés.</p>\n <p><strong>6. Ügyfélkezelés és dokumentumok szétválása</strong><br />CRM és dokumentumok külön rendszerekben.<br />→ Megoldás: ügyfélhez rendelt dokumentumstruktúra.</p>\n <p><strong>7. Átláthatatlanság vezetői szinten</strong><br />Nincs valós idejű kép a folyamatokról.<br />→ Megoldás: riportok, státuszok, naplózás.</p>\n <p><strong>Összefoglalva:</strong><br />Az Okm Business célja egy olyan digitális működési alap létrehozása, amely <strong>rendbe teszi a dokumentumokat, szabályozza a folyamatokat és összeköti az ügyfélkezelést a napi működéssel</strong>.</p>\n <h2 id="chapter-2">2. Rendszer áttekintés</h2>\n <h3 id="subchapter-2-1">2.1 Az Okm Business felépítése</h3>\n <div class="gallery"><img src="/images/okm/7.jpeg" alt="OKM Business képernyőkép" loading="lazy" />\n <img src="/images/okm/8.jpeg" alt="OKM Business képernyőkép" loading="lazy" /></div>\n<p>Az Okm Business egy moduláris felépítésű, szerver-kliens architektúrán alapuló rendszer, amely böngészőből érhető el, külön telepítés nélkül.</p>\n <p><strong>Fő komponensek:</strong></p>\n <ul>\n <li><strong>Központi dokumentumtár</strong>\n <ul>\n <li>fájlok és mappák hierarchikus kezelése </li>\n <li>metaadatok és címkék tárolása </li>\n </ul>\n </li>\n <li><strong>Workflow motor</strong>\n <ul>\n <li>jóváhagyási és feldolgozási folyamatok kezelése </li>\n <li>státuszváltások automatizálása </li>\n </ul>\n </li>\n <li><strong>Felhasználó- és jogosultságkezelés</strong>\n <ul>\n <li>role alapú hozzáférés </li>\n <li>csoportok és szervezeti egységek </li>\n </ul>\n </li>\n <li><strong>Keresőmotor</strong>\n <ul>\n <li>teljes szöveges keresés </li>\n <li>metaadat alapú szűrés </li>\n </ul>\n </li>\n <li><strong>Adminisztrációs modul</strong>\n <ul>\n <li>rendszerbeállítások </li>\n <li>audit és naplózás </li>\n </ul>\n </li>\n <li><strong>Integrációs réteg</strong>\n <ul>\n <li>API kapcsolatok külső rendszerekhez </li>\n <li>e-mail és irodai integrációk </li>\n </ul>\n </li>\n </ul>\n <p>A rendszer központi szerveren fut, amely lehet:</p>\n <ul>\n <li>helyi (on-premise) infrastruktúra </li>\n <li>felhő alapú környezet</li>\n </ul>\n <h3 id="subchapter-2-2">2.2 Fő funkcionális területek</h3>\n <div class="gallery"><img src="/images/okm/9.jpeg" alt="OKM Business képernyőkép" loading="lazy" /></div>\n\n <p>Az Okm Business több, egymással szorosan együttműködő funkcionális területből áll:</p>\n <p><strong>1. Dokumentumkezelés</strong></p>\n <ul>\n <li>fájlok tárolása, verziózása </li>\n <li>strukturált mappakezelés </li>\n <li>dokumentum életciklus kezelés </li>\n </ul>\n <p><strong>2. Ügyfél- és projektkezelés (CRM irányultság)</strong></p>\n <ul>\n <li>ügyfél alapú mappastruktúra </li>\n <li>projektekhez kapcsolt dokumentumok </li>\n <li>státusz és előrehaladás követése </li>\n </ul>\n <p><strong>3. Workflow és automatizálás</strong></p>\n <ul>\n <li>jóváhagyási folyamatok </li>\n <li>automatikus lépések (pl. státuszváltás) </li>\n <li>értesítések </li>\n </ul>\n <p><strong>4. Keresés és riportálás</strong></p>\n <ul>\n <li>gyors dokumentum elérés </li>\n <li>mentett keresések </li>\n <li>kimutatások </li>\n </ul>\n <p><strong>5. Adminisztráció és kontroll</strong></p>\n <ul>\n <li>jogosultságok kezelése </li>\n <li>audit napló </li>\n <li>rendszerparaméterek </li>\n </ul>\n <p>Ezek a területek egységes felületen jelennek meg, így a felhasználók egy rendszerben végzik a teljes munkafolyamatot.</p>\n <h3 id="subchapter-2-3">2.3 Felhasználási területek</h3>\n <p>Az Okm Business különböző iparágakban alkalmazható, különösen ott, ahol nagy mennyiségű dokumentum és ügyféladat kezelése szükséges.</p>\n <p><strong>KKV szektor</strong></p>\n <ul>\n <li>szerződések, ajánlatok kezelése </li>\n <li>ügyfélkommunikáció dokumentálása </li>\n <li>adminisztráció digitalizálása </li>\n </ul>\n <p><strong>Kivitelezés / építőipar</strong></p>\n <ul>\n <li>projektenkénti dokumentumtár </li>\n <li>műszaki dokumentációk kezelése </li>\n <li>helyszíni és irodai munka összekapcsolása </li>\n </ul>\n <p><strong>Szolgáltató cégek</strong></p>\n <ul>\n <li>ügyfélmappák kezelése </li>\n <li>folyamatos dokumentáció és státusz követés </li>\n <li>ajánlat → szerződés → teljesítés folyamat támogatása </li>\n </ul>\n <p><strong>Pályázatkezelés</strong></p>\n <ul>\n <li>pályázati dokumentumok rendszerezése </li>\n <li>státuszok nyomon követése </li>\n <li>több ügyfél párhuzamos kezelése </li>\n </ul>\n <p><strong>Belső vállalati működés</strong></p>\n <ul>\n <li>HR dokumentumok </li>\n <li>belső szabályzatok </li>\n <li>minőségbiztosítási dokumentáció </li>\n </ul>\n <p><strong>Összefoglalva:</strong><br />Az Okm Business egy egységes rendszerben kezeli a dokumentumokat, az ügyféladatokat és a folyamatokat, így megszünteti a széttagolt működést és átlátható, skálázható digitális alapot biztosít a vállalkozások számára.</p>\n <h2 id="chapter-3">3. Fő funkciók</h2>\n <h3 id="subchapter-3-1">3.1 Dokumentumtár és fájlkezelés</h3>\n <div class="gallery"><img src="/images/okm/10.jpeg" alt="OKM Business képernyőkép" loading="lazy" />\n <img src="/images/okm/11.jpeg" alt="OKM Business képernyőkép" loading="lazy" /></div>\n\n <p>Az Okm Business alapja a központi dokumentumtár, amely strukturált és átlátható módon kezeli a fájlokat.</p>\n <p><strong>Fő jellemzők:</strong></p>\n <ul>\n <li>hierarchikus mappastruktúra (pl. Ügyfél → Projekt → Dokumentumok) </li>\n <li>drag &amp; drop feltöltés </li>\n <li>több fájl egyidejű kezelése </li>\n <li>dokumentumok típus szerinti rendszerezése </li>\n </ul>\n <p><strong>Gyakorlati példa:</strong></p>\n <ul>\n <li>Ügyfél mappa → „Kovács Kft.” </li>\n <li>Alatta: „Ajánlatok”, „Szerződések”, „Számlák”, „Műszaki dokumentáció” </li>\n </ul>\n <h3 id="subchapter-3-2">3.2 Verziókezelés és előzmények</h3>\n <div class="gallery"><img src="/images/okm/12.jpeg" alt="OKM Business képernyőkép" loading="lazy" /></div>\n\n <p>Minden dokumentumhoz automatikus verziókövetés tartozik.</p>\n <p><strong>Funkciók:</strong></p>\n <ul>\n <li>minden módosítás új verzióként mentődik </li>\n <li>visszaállás korábbi állapotra </li>\n <li>verziók összehasonlítása </li>\n <li>módosítások nyomon követése </li>\n </ul>\n <p><strong>Eredmény:</strong></p>\n <ul>\n <li>nincs „végleges_v2_javított3.docx” típusú káosz </li>\n <li>egyértelmű, melyik az aktuális verzió</li>\n </ul>\n <h3 id="subchapter-3-3">3.3 Metaadatok és címkézés</h3>\n <p>A dokumentumokhoz strukturált adatok rendelhetők.</p>\n <p><strong>Metaadat példák:</strong></p>\n <ul>\n <li>ügyfél neve </li>\n <li>projekt azonosító </li>\n <li>státusz (pl. „ajánlat alatt”, „szerződött”) </li>\n <li>dátumok </li>\n </ul>\n <p><strong>Előny:</strong></p>\n <ul>\n <li>nem csak mappák alapján keresel </li>\n <li>komplex szűrések lehetségesek </li>\n </ul>\n <h3 id="subchapter-3-4">3.4 Jogosultságkezelés és hozzáférés</h3>\n <div class="gallery"><img src="/images/okm/13.jpeg" alt="OKM Business képernyőkép" loading="lazy" /></div>\n\n <p>Finomhangolt hozzáférés-szabályozás biztosítja az adatbiztonságot.</p>\n <p><strong>Lehetőségek:</strong></p>\n <ul>\n <li>felhasználó szintű jogosultság </li>\n <li>csoport alapú hozzáférés </li>\n <li>olvasás / írás / törlés külön kezelve </li>\n </ul>\n <p><strong>Példa:</strong></p>\n <ul>\n <li>könyvelő → csak számlákhoz fér hozzá </li>\n <li>projektvezető → teljes projekt dokumentáció </li>\n </ul>\n <h3 id="subchapter-3-5">3.5 Keresés és szűrés (teljes szöveges keresés)</h3>\n <p>A rendszer egyik legerősebb funkciója a gyors keresés.</p>\n <p><strong>Keresési módok:</strong></p>\n <ul>\n <li>fájlnév alapján </li>\n <li>metaadat alapján </li>\n <li>dokumentum tartalmában (PDF, Word stb.) </li>\n </ul>\n <p><strong>Eredmény:</strong></p>\n <ul>\n <li>dokumentumok másodpercek alatt megtalálhatók </li>\n </ul>\n <h3 id="subchapter-3-6">3.6 Automatikus archiválás</h3>\n <div class="gallery"><img src="/images/okm/14.jpeg" alt="OKM Business képernyőkép" loading="lazy" /></div>\n\n <p>A dokumentumok életciklusa automatizáltan kezelhető.</p>\n <p><strong>Funkciók:</strong></p>\n <ul>\n <li>archiválási szabályok (pl. 1 év után) </li>\n <li>státusz alapú mozgatás </li>\n <li>régi dokumentumok elkülönítése </li>\n </ul>\n <p><strong>Előny:</strong></p>\n <ul>\n <li>aktív és archivált adatok szétválasztása </li>\n <li>rendszer tisztán tartása </li>\n </ul>\n <p><strong>Összefoglalva:</strong><br />Az Okm Business fő funkciói biztosítják, hogy a dokumentumok kezelése <strong>strukturált, visszakövethető és gyors legyen</strong>, miközben a rendszer támogatja az üzleti folyamatokat és az együttműködést.</p>\n <h2 id="chapter-4">4. Dokumentumkezelési folyamatok</h2>\n <div class="gallery"><img src="/images/okm/15.jpeg" alt="OKM Business képernyőkép" loading="lazy" /></div>\n<h3 id="subchapter-4-1">4.1 Dokumentumok feltöltése és rendszerezése</h3>\n <p>Az Okm Business-ben a dokumentumkezelés egységes, szabályozott módon történik már a feltöltés pillanatától.</p>\n <p><strong>Folyamat:</strong></p>\n <ol>\n <li>Dokumentum feltöltése (drag &amp; drop vagy import) </li>\n <li>Automatikus vagy manuális besorolás (mappa) </li>\n <li>Metaadatok rögzítése (ügyfél, projekt, státusz) </li>\n <li>Verzió létrehozása </li>\n </ol>\n <p><strong>Strukturálás logikája:</strong></p>\n <ul>\n <li>Ügyfél → Projekt → Dokumentumtípus </li>\n <li>vagy </li>\n <li>Osztály → Folyamat → Dokumentum </li>\n </ul>\n <p><strong>Eredmény:</strong></p>\n <ul>\n <li>minden dokumentum azonnal a megfelelő helyre kerül </li>\n <li>nincs utólagos „rendet rakás” </li>\n </ul>\n <h3 id="subchapter-4-2">4.2 Jóváhagyási folyamatok (workflow)</h3>\n <div class="gallery"><img src="/images/okm/16.jpeg" alt="OKM Business képernyőkép" loading="lazy" /></div>\n\n <p>A dokumentumokhoz automatizált jóváhagyási folyamatok rendelhetők.</p>\n <p><strong>Tipikus workflow lépések:</strong></p>\n <ul>\n <li>tervezet </li>\n <li>ellenőrzés </li>\n <li>jóváhagyás </li>\n <li>véglegesítés </li>\n </ul>\n <p><strong>Működés:</strong></p>\n <ul>\n <li>státuszváltás csak jogosult személy által </li>\n <li>automatikus értesítések </li>\n <li>következő lépés aktiválása </li>\n </ul>\n <p><strong>Példa (ajánlat):</strong></p>\n <ul>\n <li>értékesítő feltölti → státusz: „tervezet” </li>\n <li>vezető ellenőrzi → „ellenőrzés alatt” </li>\n <li>jóváhagyás → „küldhető” </li>\n </ul>\n <h3 id="subchapter-4-3">4.3 Verziókövetés és audit napló</h3>\n <div class="gallery"><img src="/images/okm/17.jpeg" alt="OKM Business képernyőkép" loading="lazy" /></div>\n\n <p>A rendszer minden műveletet naplóz.</p>\n <p><strong>Rögzített események:</strong></p>\n <ul>\n <li>feltöltés </li>\n <li>módosítás </li>\n <li>törlés </li>\n <li>letöltés </li>\n <li>státuszváltás </li>\n </ul>\n <p><strong>Audit funkció:</strong></p>\n <ul>\n <li>ki, mikor, mit módosított </li>\n <li>visszakövethető teljes dokumentuméletút </li>\n </ul>\n <p><strong>Felhasználás:</strong></p>\n <ul>\n <li>belső ellenőrzés </li>\n <li>minőségbiztosítás </li>\n <li>jogi megfelelés </li>\n </ul>\n <h3 id="subchapter-4-4">4.4 Iratkezelési szabályok és struktúra</h3>\n <div class="gallery"><img src="/images/okm/18.jpeg" alt="OKM Business képernyőkép" loading="lazy" /></div>\n\n <p>Az Okm Business lehetőséget biztosít szabályozott iratkezelési rendszer kialakítására.</p>\n <p><strong>Beállítható elemek:</strong></p>\n <ul>\n <li>mappastruktúra sablonok </li>\n <li>kötelező metaadat mezők </li>\n <li>elnevezési szabályok </li>\n <li>archiválási időszakok </li>\n </ul>\n <p><strong>Példa szabály:</strong></p>\n <ul>\n <li>minden szerződéshez kötelező: <ul>\n <li>ügyfél neve </li>\n <li>dátum </li>\n <li>státusz </li>\n </ul>\n </li>\n </ul>\n <p><strong>Előny:</strong></p>\n <ul>\n <li>egységes céges működés </li>\n <li>gyors betanítás új kollégáknak </li>\n <li>hibák minimalizálása </li>\n </ul>\n <p><strong>Gyakorlati folyamat példa (end-to-end)</strong></p>\n <p><strong>Ajánlat → Szerződés → Teljesítés</strong></p>\n <ol>\n <li>Ajánlat létrehozása </li>\n <li>Feltöltés és metaadatok rögzítése </li>\n <li>Jóváhagyási workflow </li>\n <li>Elfogadás után szerződés generálása </li>\n <li>Teljesítési dokumentumok csatolása </li>\n <li>Projekt lezárása → archiválás </li>\n </ol>\n <p><strong>Összefoglalva:</strong><br />Az Okm Business nem csak tárolja a dokumentumokat, hanem <strong>irányítja azok életciklusát</strong>, biztosítva a kontrollált, átlátható és automatizált működést.</p>\n <h2 id="chapter-5">5. CRM irányultság és ügyfélkezelés</h2>\n <div class="gallery"><img src="/images/okm/19.jpeg" alt="OKM Business képernyőkép" loading="lazy" /></div>\n\n <h3 id="subchapter-5-1">5.1 Ügyfélmappák és struktúra</h3>\n <p>Az Okm Business egyik kulcseleme az ügyfélközpontú működés.</p>\n <p>A rendszerben minden ügyfélhez egy dedikált mappastruktúra tartozik, amely tartalmazza:</p>\n <ul>\n <li>projektek </li>\n <li>szerződések </li>\n <li>ajánlatok </li>\n <li>számlák </li>\n <li>kommunikációs dokumentumok </li>\n </ul>\n <p><strong>Struktúra példa:</strong></p>\n <ul>\n <li>Kovács Kft. <ul>\n <li>Ajánlatok </li>\n <li>Szerződések </li>\n <li>Projektek </li>\n <li>Számlák </li>\n </ul>\n </li>\n </ul>\n <p><strong>Előny:</strong></p>\n <ul>\n <li>minden információ egy helyen </li>\n <li>ügyfélhez kötött teljes átláthatóság </li>\n </ul>\n <h3 id="subchapter-5-2">5.2 Projektek és ügyfélhez kötött dokumentumok</h3>\n <div class="gallery"><img src="/images/okm/20.jpeg" alt="OKM Business képernyőkép" loading="lazy" /></div>\n\n <p>Az ügyfeleken belül projektek kezelhetők, amelyekhez külön dokumentumstruktúra tartozik.</p>\n <p><strong>Projekt szintű kezelés:</strong></p>\n <ul>\n <li>külön mappa minden projekthez </li>\n <li>projekt státusz (pl. folyamatban, lezárt) </li>\n <li>dokumentumok automatikus hozzárendelése </li>\n </ul>\n <p><strong>Példa :</strong></p>\n <ul>\n <li>Ügyfél: XY Kft. <ul>\n <li>Projekt: „Iroda felújítás” <ul>\n <li>Műszaki tervek </li>\n <li>Árajánlatok </li>\n <li>Szerződés </li>\n <li>Teljesítési dokumentáció </li>\n </ul>\n </li>\n </ul>\n </li>\n </ul>\n <p><strong>Eredmény:</strong></p>\n <ul>\n <li>projektenként teljes dokumentáció </li>\n <li>visszakereshető teljes életciklus </li>\n </ul>\n <h3 id="subchapter-5-3">5.3 Státuszkezelés és nyomon követés</h3>\n <div class="gallery"><img src="/images/okm/21.jpeg" alt="OKM Business képernyőkép" loading="lazy" /></div>\n\n <p>A rendszer lehetőséget ad státuszok kezelésére és folyamatok követésére.</p>\n <p><strong>Tipikus státuszok:</strong></p>\n <ul>\n <li>új érdeklődő </li>\n <li>ajánlat alatt </li>\n <li>szerződött </li>\n <li>kivitelezés alatt </li>\n <li>lezárt </li>\n </ul>\n <p><strong>Működés:</strong></p>\n <ul>\n <li>dokumentumok és projektek státuszhoz kötve </li>\n <li>workflow-hoz kapcsolható </li>\n <li>riportokban megjeleníthető </li>\n </ul>\n <p><strong>Előny:</strong></p>\n <ul>\n <li>mindig látható, hol tart egy ügy </li>\n <li>nem vesznek el folyamatok </li>\n </ul>\n <h3 id="subchapter-5-4">5.4 Kapcsolattartási adatok kezelése</h3>\n <p>Az Okm Business lehetőséget biztosít az ügyfelekhez tartozó adatok strukturált kezelésére.</p>\n <p><strong>Tárolható adatok:</strong></p>\n <ul>\n <li>cégnév </li>\n <li>kapcsolattartó </li>\n <li>e-mail, telefonszám </li>\n <li>cím </li>\n <li>megjegyzések </li>\n </ul>\n <p><strong>Kapcsolat a dokumentumokkal:</strong></p>\n <ul>\n <li>minden dokumentum ügyfélhez köthető </li>\n <li>kereshető ügyfél alapján </li>\n </ul>\n <div class="gallery"><img src="/images/okm/22.jpeg" alt="OKM Business képernyőkép" loading="lazy" /></div>\n<h3 id="subchapter-5-5">5.5 Ajánlatok és szerződések kezelése</h3>\n <p>Az Okm Business támogatja az értékesítési és szerződéskezelési folyamatokat.</p>\n <p><strong>Folyamat:</strong></p>\n <ol>\n <li>Ajánlat létrehozása </li>\n <li>Jóváhagyás </li>\n <li>Ügyfélnek küldés </li>\n <li>Elfogadás </li>\n <li>Szerződés létrehozása </li>\n <li>Teljesítés dokumentálása </li>\n </ol>\n <p><strong>Funkciók:</strong></p>\n <ul>\n <li>verziókezelés ajánlatokra </li>\n <li>státusz követés </li>\n <li>dokumentumok összekapcsolása </li>\n </ul>\n <p><strong>Eredmény:</strong></p>\n <ul>\n <li>teljes értékesítési folyamat egy rendszerben </li>\n <li>nincs szétszórt adat (email, mappák stb.) </li>\n </ul>\n <p><strong>Összefoglalva</strong></p>\n <p>Az Okm Business CRM irányultsága lehetővé teszi, hogy a vállalkozás:</p>\n <ul>\n <li>ügyfél alapon gondolkodjon </li>\n <li>projektekben kezelje a munkát </li>\n <li>dokumentumokat és folyamatokat összekapcsolja </li>\n </ul>\n <p>Ez különösen fontos olyan működésnél, ahol:</p>\n <ul>\n <li>több ügyfél fut párhuzamosan </li>\n <li>projektekhez kötött dokumentáció van </li>\n <li>ajánlat → szerződés → kivitelezés lánc működik</li>\n </ul>\n <h2 id="chapter-6">6. Adminisztrációs felület</h2>\n <h3 id="subchapter-6-1">6.1 Felhasználók kezelése</h3>\n <p>Az Okm Business adminisztrációs felülete lehetővé teszi a felhasználók teljes körű kezelését.</p>\n <p><strong>Funkciók:</strong></p>\n <ul>\n <li>új felhasználók létrehozása </li>\n <li>felhasználói adatok módosítása </li>\n <li>jelszókezelés </li>\n <li>fiók aktiválás / tiltás </li>\n </ul>\n <p><strong>Tipikus felhasználói szerepek:</strong></p>\n <ul>\n <li>adminisztrátor </li>\n <li>projektvezető </li>\n <li>ügyintéző </li>\n <li>külsős partner </li>\n </ul>\n <p><strong>Előny:</strong></p>\n <ul>\n <li>gyors onboarding új munkatársaknak </li>\n <li>kontrollált hozzáférés </li>\n </ul>\n <h3 id="subchapter-6-2">6.2 Jogosultsági rendszer (role alapú hozzáférés)</h3>\n <p>A rendszer role alapú jogosultságkezelést alkalmaz.</p>\n <p><strong>Jogosultsági szintek:</strong></p>\n <ul>\n <li>olvasás </li>\n <li>módosítás </li>\n <li>törlés </li>\n <li>adminisztráció </li>\n </ul>\n <p><strong>Kezelési módok:</strong></p>\n <ul>\n <li>felhasználó szinten </li>\n <li>csoport szinten </li>\n <li>mappa vagy dokumentum szinten </li>\n </ul>\n <p><strong>Példa:</strong></p>\n <ul>\n <li>vezetőség → teljes hozzáférés </li>\n <li>adminisztráció → csak pénzügyi dokumentumok </li>\n <li>kivitelező → projekt dokumentáció </li>\n </ul>\n <h3 id="subchapter-6-3">6.3 Csoportok és szervezeti egységek</h3>\n <p>A felhasználók csoportokba és szervezeti egységekbe rendezhetők.</p>\n <p><strong>Csoport példák:</strong></p>\n <ul>\n <li>értékesítés </li>\n <li>kivitelezés </li>\n <li>pénzügy </li>\n <li>vezetőség </li>\n </ul>\n <p><strong>Előny:</strong></p>\n <ul>\n <li>nem egyesével kell jogosultságot adni </li>\n <li>skálázható felhasználókezelés </li>\n </ul>\n <p><strong>Használat:</strong></p>\n <ul>\n <li>új dolgozó → csoportba helyezés → automatikus jogosultság </li>\n </ul>\n <h3 id="subchapter-6-4">6.4 Naplózás és audit</h3>\n <p>A rendszer részletes naplózást biztosít minden műveletről.</p>\n <p><strong>Naplózott események:</strong></p>\n <ul>\n <li>bejelentkezések </li>\n <li>dokumentum műveletek </li>\n <li>jogosultság változások </li>\n <li>workflow lépések </li>\n </ul>\n <p><strong>Audit funkciók:</strong></p>\n <ul>\n <li>visszakereshető eseménytörténet </li>\n <li>felhasználói aktivitás elemzése </li>\n <li>megfelelőségi ellenőrzések támogatása </li>\n </ul>\n <h3 id="subchapter-6-5">6.5 Rendszerbeállítások</h3>\n <p>Az adminisztrátorok a rendszer működését finomhangolhatják.</p>\n <p><strong>Beállítási lehetőségek:</strong></p>\n <ul>\n <li>dokumentumtár struktúra </li>\n <li>metaadat mezők </li>\n <li>workflow sablonok </li>\n <li>értesítések </li>\n </ul>\n <p><strong>Testreszabás:</strong></p>\n <ul>\n <li>céges igényekhez igazítás </li>\n <li>egyedi működési logika kialakítása </li>\n </ul>\n <p><strong>Összefoglalva</strong></p>\n <p>Az adminisztrációs felület biztosítja, hogy a rendszer:</p>\n <ul>\n <li>biztonságosan működjön </li>\n <li>skálázható legyen </li>\n <li>a cég struktúrájához igazodjon </li>\n </ul>\n <p>Ez különösen fontos növekvő vállalkozásoknál, ahol:</p>\n <ul>\n <li>sok felhasználó dolgozik </li>\n <li>több projekt fut párhuzamosan </li>\n <li>szükséges a kontroll és az átláthatóság</li>\n </ul>\n <h2 id="chapter-7">7. Automatizálás és workflow</h2>\n <div class="gallery"><img src="/images/okm/23.jpeg" alt="OKM Business képernyőkép" loading="lazy" /></div>\n<h3 id="subchapter-7-1">7.1 Automatizált folyamatok</h3>\n <p>Az Okm Business egyik legnagyobb üzleti értéke az automatizálás.</p>\n <p>A rendszer képes a dokumentumokhoz kapcsolódó folyamatokat automatikusan kezelni, így csökkenti a manuális munkát és a hibalehetőséget.</p>\n <p><strong>Automatizálható események:</strong></p>\n <ul>\n <li>dokumentum feltöltés </li>\n <li>státuszváltás </li>\n <li>jóváhagyás </li>\n <li>határidő elérése </li>\n </ul>\n <p><strong>Automatikus műveletek:</strong></p>\n <ul>\n <li>mappába helyezés </li>\n <li>metaadat kitöltés </li>\n <li>értesítés küldése </li>\n <li>következő workflow lépés indítása </li>\n </ul>\n <p><strong>Eredmény:</strong></p>\n <ul>\n <li>kevesebb manuális adminisztráció </li>\n <li>gyorsabb folyamatok </li>\n <li>egységes működés </li>\n </ul>\n <h3 id="subchapter-7-2">7.2 Esemény alapú műveletek</h3>\n <p>A rendszer eseményvezérelt logikával működik.</p>\n <p><strong>Alapelv:</strong><br />„Ha történik valami → akkor történjen automatikusan egy művelet”</p>\n <p><strong>Példák:</strong></p>\n <ul>\n <li>ha dokumentum státusz = „jóváhagyva”<br />→ automatikusan áthelyezés „Végleges” mappába </li>\n <li>ha új dokumentum érkezik<br />→ értesítés a felelősnek </li>\n <li>ha határidő lejár<br />→ figyelmeztetés küldése </li>\n </ul>\n <p><strong>Előny:</strong></p>\n <ul>\n <li>nem kell manuálisan figyelni a folyamatokat </li>\n <li>csökken az emberi hiba </li>\n </ul>\n <h3 id="subchapter-7-3">7.3 Jóváhagyási láncok kialakítása</h3>\n <p>Összetett, több szintű jóváhagyási folyamatok is kialakíthatók.</p>\n <p><strong>Felépítés:</strong></p>\n <ul>\n <li>lépések sorozata </li>\n <li>minden lépéshez felelős személy </li>\n <li>feltételekhez kötött továbblépés </li>\n </ul>\n <p><strong>Példa (szerződés):</strong></p>\n <ol>\n <li>készítő </li>\n <li>jogi ellenőrzés </li>\n <li>pénzügyi jóváhagyás </li>\n <li>vezetői aláírás </li>\n </ol>\n <p><strong>Funkciók:</strong></p>\n <ul>\n <li>kötelező lépések </li>\n <li>párhuzamos jóváhagyás </li>\n <li>visszaküldés javításra </li>\n </ul>\n <h3 id="subchapter-7-4">7.4 Értesítések és státuszváltások</h3>\n <p>A rendszer automatikus értesítésekkel támogatja a folyamatokat.</p>\n <p><strong>Értesítési típusok:</strong></p>\n <ul>\n <li>e-mail </li>\n <li>rendszerüzenet </li>\n <li>feladat értesítés </li>\n </ul>\n <p><strong>Mikor történik értesítés:</strong></p>\n <ul>\n <li>új feladat érkezik </li>\n <li>jóváhagyás szükséges </li>\n <li>határidő közeleg vagy lejárt </li>\n <li>státusz változik </li>\n </ul>\n <p><strong>Eredmény:</strong></p>\n <ul>\n <li>nincs elfelejtett feladat </li>\n <li>mindenki időben reagál </li>\n </ul>\n <p><strong>Gyakorlati automatizálási példa</strong></p>\n <p><strong>Pályázati dokumentum kezelése:</strong></p>\n <ol>\n <li>Dokumentum feltöltése </li>\n <li>Automatikus metaadat kitöltés </li>\n <li>Workflow indul: <ul>\n <li>ellenőrzés → jóváhagyás → beadás </li>\n </ul>\n </li>\n <li>Státusz frissítés </li>\n <li>Archiválás a folyamat végén </li>\n </ol>\n <p><strong>Összefoglalva</strong></p>\n <p>Az Okm Business automatizálási és workflow rendszere:</p>\n <ul>\n <li>csökkenti az adminisztrációt </li>\n <li>gyorsítja a folyamatokat </li>\n <li>biztosítja a következetes működést </li>\n </ul>\n <p>Ez különösen fontos:</p>\n <ul>\n <li>több párhuzamos projekt esetén </li>\n <li>komplex jóváhagyási folyamatoknál </li>\n <li>növekvő cégek működésében </li>\n </ul>\n <h2 id="chapter-8">8. Integrációs lehetőségek</h2>\n <h3 id="subchapter-8-1">8.1 Külső rendszerekkel való kapcsolat</h3>\n <p>Az Okm Business nyitott rendszerként illeszthető más vállalati megoldásokhoz.</p>\n <p><strong>Kapcsolható rendszerek:</strong></p>\n <ul>\n <li>vállalatirányítási rendszerek (ERP) </li>\n <li>ügyfélkezelő rendszerek (CRM) </li>\n <li>számlázó rendszerek </li>\n <li>projektmenedzsment eszközök </li>\n </ul>\n <p><strong>Cél:</strong></p>\n <ul>\n <li>adatok központi kezelése </li>\n <li>duplikációk megszüntetése </li>\n <li>automatizált adatáramlás </li>\n </ul>\n <p><strong>Példa:</strong></p>\n <ul>\n <li>CRM-ben létrejön egy ügyfél<br />→ automatikusan létrejön a mappastruktúra az Okm Business-ben </li>\n </ul>\n <h3 id="subchapter-8-2">8.2 API alapú integráció</h3>\n <div class="gallery"><img src="/images/okm/24.jpeg" alt="OKM Business képernyőkép" loading="lazy" /></div>\n\n <p>A rendszer API-n keresztül programozott módon is elérhető.</p>\n <p><strong>API lehetőségek:</strong></p>\n <ul>\n <li>dokumentumok feltöltése / letöltése </li>\n <li>metaadatok kezelése </li>\n <li>mappák létrehozása </li>\n <li>workflow indítása </li>\n </ul>\n <p><strong>Technikai előnyök:</strong></p>\n <ul>\n <li>automatizált integrációk </li>\n <li>egyedi fejlesztések támogatása </li>\n <li>külső rendszerek összekapcsolása </li>\n </ul>\n <p><strong>Gyakorlati példa:</strong></p>\n <ul>\n <li>webes űrlap kitöltése után<br />→ dokumentum automatikusan létrejön a rendszerben </li>\n </ul>\n <h3 id="subchapter-8-3">8.3 Irodai szoftverekkel való együttműködés</h3>\n <p>Az Okm Business integrálható irodai dokumentumszerkesztő megoldásokkal.</p>\n <p><strong>Funkciók:</strong></p>\n <ul>\n <li>dokumentumok megnyitása közvetlenül a rendszerből </li>\n <li>online szerkesztés </li>\n <li>több felhasználós együttműködés </li>\n </ul>\n <p><strong>Támogatott dokumentumok:</strong></p>\n <ul>\n <li>szöveges dokumentumok </li>\n <li>táblázatok </li>\n <li>prezentációk </li>\n </ul>\n <p><strong>Előny:</strong></p>\n <ul>\n <li>nincs szükség fájl letöltésre </li>\n <li>valós idejű közös munka </li>\n </ul>\n <h3 id="subchapter-8-4">8.4 E-mail integráció</h3>\n <p>A rendszer képes az e-mail kommunikáció kezelésére és archiválására.</p>\n <p><strong>Funkciók:</strong></p>\n <ul>\n <li>e-mailek automatikus mentése dokumentumként </li>\n <li>csatolmányok tárolása </li>\n <li>ügyfélhez rendelés </li>\n </ul>\n <p><strong>Példa:</strong></p>\n <ul>\n <li>beérkező ajánlatkérés e-mail<br />→ automatikusan bekerül az ügyfél mappájába </li>\n </ul>\n <p><strong>Előny:</strong></p>\n <ul>\n <li>teljes kommunikáció visszakereshető </li>\n <li>nincs elveszett információ </li>\n </ul>\n <p><strong>Összefoglalva</strong></p>\n <p>Az Okm Business integrációs képességei lehetővé teszik, hogy:</p>\n <ul>\n <li>ne egy különálló rendszer legyen </li>\n <li>hanem a vállalat digitális ökoszisztémájának része </li>\n </ul>\n <p>Ez különösen fontos:</p>\n <ul>\n <li>meglévő rendszerek használata esetén </li>\n <li>automatizált működés kialakításánál </li>\n <li>skálázódó vállalkozásoknál</li>\n </ul>\n <h2 id="chapter-9">9. Keresés és riportálás</h2>\n <h3 id="subchapter-9-1">9.1 Speciális keresési lehetőségek</h3>\n <p>Az Okm Business gyors és pontos keresési rendszert biztosít nagy mennyiségű dokumentum esetén is.</p>\n <p><strong>Keresési lehetőségek:</strong></p>\n <ul>\n <li>fájlnév alapján </li>\n <li>metaadatok alapján (ügyfél, projekt, státusz) </li>\n <li>teljes dokumentum tartalmában </li>\n </ul>\n <p><strong>Szűrési opciók:</strong></p>\n <ul>\n <li>dátum </li>\n <li>dokumentumtípus </li>\n <li>státusz </li>\n <li>felhasználó </li>\n </ul>\n <p><strong>Eredmény:</strong></p>\n <ul>\n <li>dokumentumok másodpercek alatt elérhetők </li>\n <li>nincs időveszteség keresgéléssel </li>\n </ul>\n <h3 id="subchapter-9-2">9.2 Mentett keresések</h3>\n <p>A gyakran használt keresések elmenthetők és egy kattintással elérhetők.</p>\n <p><strong>Példák:</strong></p>\n <ul>\n <li>„Aktív projektek” </li>\n <li>„Folyamatban lévő ajánlatok” </li>\n <li>„Lezáratlan szerződések” </li>\n </ul>\n <p><strong>Előny:</strong></p>\n <ul>\n <li>gyors napi használat </li>\n <li>egységes lekérdezések a csapatban </li>\n </ul>\n <h3 id="subchapter-9-3">9.3 Riportok és kimutatások</h3>\n <p>A rendszer lehetőséget biztosít különböző riportok és kimutatások készítésére.</p>\n <p><strong>Riport típusok:</strong></p>\n <ul>\n <li>dokumentum státusz riport </li>\n <li>projekt állapot kimutatás </li>\n <li>felhasználói aktivitás </li>\n <li>workflow előrehaladás </li>\n </ul>\n <p><strong>Felhasználás:</strong></p>\n <ul>\n <li>vezetői döntéshozatal </li>\n <li>teljesítmény nyomon követése </li>\n <li>folyamatok optimalizálása </li>\n </ul>\n <p><strong>Gyakorlati példa</strong></p>\n <p><strong>Vezetői lekérdezés:</strong></p>\n <p>„Mely projektek vannak még folyamatban és milyen státuszban?”</p>\n <p>→ egy mentett kereséssel azonnal lekérdezhető:</p>\n <ul>\n <li>ügyfél </li>\n <li>projekt </li>\n <li>státusz </li>\n <li>utolsó módosítás </li>\n </ul>\n <p><strong>Összefoglalva</strong></p>\n <p>Az Okm Business keresési és riportálási funkciói biztosítják, hogy:</p>\n <ul>\n <li>az információ gyorsan elérhető legyen </li>\n <li>a működés átlátható legyen </li>\n <li>a vezetők valós adatok alapján döntsenek</li>\n </ul>\n <h2 id="chapter-10">10. Biztonság és adatvédelem</h2>\n <h3 id="subchapter-10-1">10.1 Adatbiztonsági megoldások</h3>\n <p>Az Okm Business kiemelt hangsúlyt fektet az adatok védelmére, különösen üzleti és ügyféladatok kezelése esetén.</p>\n <p><strong>Alapvető biztonsági elemek:</strong></p>\n <ul>\n <li>titkosított adatátvitel (HTTPS) </li>\n <li>szerver oldali adatvédelem </li>\n <li>jogosultság alapú hozzáférés </li>\n <li>biztonságos hitelesítés </li>\n </ul>\n <p><strong>Eredmény:</strong></p>\n <ul>\n <li>az adatok védettek külső és belső kockázatokkal szemben </li>\n <li>megfelel a modern IT biztonsági elvárásoknak </li>\n </ul>\n <h3 id="subchapter-10-2">10.2 Hozzáférés szabályozás</h3>\n <p>A rendszer biztosítja, hogy minden felhasználó csak a számára releváns adatokhoz férjen hozzá.</p>\n <p><strong>Szabályozási lehetőségek:</strong></p>\n <ul>\n <li>mappa szintű hozzáférés </li>\n <li>dokumentum szintű korlátozás </li>\n <li>csoport alapú jogosultságok </li>\n <li>időszakos hozzáférések (pl. külsős partner) </li>\n </ul>\n <p><strong>Példa:</strong></p>\n <ul>\n <li>egy alvállalkozó csak a saját projektjét látja </li>\n <li>pénzügyi dokumentumok kizárólag vezetőknek </li>\n </ul>\n <h3 id="subchapter-10-3">10.3 Mentések és visszaállítás</h3>\n <p>A rendszer támogatja az adatok biztonsági mentését és gyors visszaállítását.</p>\n <p><strong>Mentési lehetőségek:</strong></p>\n <ul>\n <li>automatikus napi mentések </li>\n <li>teljes rendszer mentés </li>\n <li>dokumentum szintű visszaállítás </li>\n </ul>\n <p><strong>Kockázatkezelés:</strong></p>\n <ul>\n <li>hardverhiba </li>\n <li>véletlen törlés </li>\n <li>adatvesztés </li>\n </ul>\n <p><strong>Eredmény:</strong></p>\n <ul>\n <li>minimális adatvesztési kockázat </li>\n <li>gyors helyreállítás </li>\n </ul>\n <h3 id="subchapter-10-4">10.4 Jogszabályi megfelelés</h3>\n <p>Az Okm Business kialakítása megfelel a vállalati és adatvédelmi követelményeknek.</p>\n <p><strong>Támogatott megfelelőségek:</strong></p>\n <ul>\n <li>adatkezelési szabályok betartása </li>\n <li>auditálhatóság </li>\n <li>dokumentum életciklus követés </li>\n </ul>\n <p><strong>Fontos elemek:</strong></p>\n <ul>\n <li>naplózott műveletek </li>\n <li>visszakövethető módosítások </li>\n <li>strukturált adatkezelés </li>\n </ul>\n <p><strong>Összefoglalva</strong></p>\n <p>Az Okm Business biztonsági rendszere biztosítja, hogy:</p>\n <ul>\n <li>az adatok védettek legyenek </li>\n <li>a hozzáférések kontrolláltak legyenek </li>\n <li>az adatvesztés minimalizálva legyen </li>\n <li>a rendszer megfeleljen a jogszabályi elvárásoknak </li>\n </ul>\n <p>Ez különösen fontos:</p>\n <ul>\n <li>ügyféladatok kezelésekor </li>\n <li>szerződések és pénzügyi dokumentumok esetén </li>\n <li>pályázati és audit környezetben</li>\n </ul>\n <h2 id="chapter-11">11. Rendszer architektúra</h2>\n <h3 id="subchapter-11-1">11.1 Szerver oldali működés</h3>\n <p>Az Okm Business központi szerver alapú rendszerként működik, ahol minden adat és logika egy kontrollált környezetben kerül feldolgozásra.</p>\n <p><strong>Fő elemek:</strong></p>\n <ul>\n <li>alkalmazás szerver (üzleti logika) </li>\n <li>adatbázis (metaadatok, jogosultságok) </li>\n <li>fájltároló rendszer (dokumentumok) </li>\n <li>kereső index (gyors visszakereséshez) </li>\n </ul>\n <p><strong>Működési elv:</strong></p>\n <ul>\n <li>a felhasználók böngészőn keresztül csatlakoznak </li>\n <li>minden művelet a szerveren történik </li>\n <li>a kliens oldalon nincs adat tárolás </li>\n </ul>\n <p><strong>Előny:</strong></p>\n <ul>\n <li>központi kontroll </li>\n <li>egységes működés </li>\n <li>könnyű karbantartás </li>\n </ul>\n <h3 id="subchapter-11-2">11.2 Skálázhatóság</h3>\n <p>A rendszer úgy van kialakítva, hogy a vállalkozás növekedésével együtt bővíthető legyen.</p>\n <p><strong>Skálázási lehetőségek:</strong></p>\n <ul>\n <li>felhasználók számának növelése </li>\n <li>dokumentum mennyiség bővülése </li>\n <li>több párhuzamos folyamat kezelése </li>\n </ul>\n <p><strong>Technikai megoldások:</strong></p>\n <ul>\n <li>külön adatbázis és alkalmazás szerver </li>\n <li>terheléselosztás (load balancing) </li>\n <li>külön tároló rendszerek használata </li>\n </ul>\n <p><strong>Eredmény:</strong></p>\n <ul>\n <li>nem szükséges rendszerváltás növekedéskor </li>\n <li>stabil működés nagy terhelés mellett is </li>\n </ul>\n <h3 id="subchapter-11-3">11.3 Telepítési lehetőségek (helyi / felhő)</h3>\n <p>Az Okm Business rugalmasan telepíthető különböző környezetekbe.</p>\n <p><strong>1. Helyi telepítés (on-premise):</strong></p>\n <ul>\n <li>saját szerveren fut </li>\n <li>teljes kontroll az adatok felett </li>\n <li>belső hálózaton is használható </li>\n </ul>\n <p><strong>2. Felhő alapú működés:</strong></p>\n <ul>\n <li>külső szerveren üzemel </li>\n <li>távoli elérés bárhonnan </li>\n <li>nincs helyi infrastruktúra igény </li>\n </ul>\n <p><strong>3. Hibrid megoldás:</strong></p>\n <ul>\n <li>helyi + felhő kombináció </li>\n <li>kritikus adatok helyben </li>\n <li>külső elérés biztosítása </li>\n </ul>\n <h3 id="subchapter-11-4">11.4 Biztonsági architektúra</h3>\n <p>A rendszer több szinten védi az adatokat és a működést.</p>\n <p><strong>Védelmi rétegek:</strong></p>\n <ul>\n <li>hálózati védelem (tűzfal, VPN) </li>\n <li>alkalmazás szintű védelem </li>\n <li>felhasználói hitelesítés </li>\n <li>jogosultság kezelés </li>\n </ul>\n <p><strong>Támogatott megoldások:</strong></p>\n <ul>\n <li>titkosított kommunikáció </li>\n <li>naplózás és monitoring </li>\n <li>hozzáférés korlátozás </li>\n </ul>\n <h3 id="subchapter-11-5">11.5 Integrált működési modell</h3>\n <p>Az Okm Business nem önálló rendszerként működik, hanem egy integrált vállalati környezet részeként.</p>\n <p><strong>Kapcsolódási pontok:</strong></p>\n <ul>\n <li>webes felületek </li>\n <li>API alapú rendszerek </li>\n <li>irodai alkalmazások </li>\n <li>e-mail rendszerek </li>\n </ul>\n <p><strong>Eredmény:</strong></p>\n <ul>\n <li>egységes digitális működés </li>\n <li>adatáramlás automatizálása </li>\n <li>rendszerek közötti szinkron </li>\n </ul>\n <p><strong>Összefoglalva</strong></p>\n <p>Az Okm Business architektúrája:</p>\n <ul>\n <li>stabil és biztonságos </li>\n <li>skálázható növekedés esetén </li>\n <li>rugalmasan telepíthető </li>\n <li>integrálható más rendszerekkel </li>\n </ul>\n <p>Ez biztosítja, hogy a rendszer hosszú távon is megbízható alapot adjon a vállalkozás működéséhez.</p>\n <h2 id="chapter-12">12. Használati példák</h2>\n <h3 id="subchapter-12-1">12.1 Dokumentumkezelés cégen belül</h3>\n <p>Az Okm Business alapvető felhasználása a belső dokumentumok rendszerezése és kezelése.</p>\n <p><strong>Tipikus működés:</strong></p>\n <ul>\n <li>céges dokumentumok központi tárolása </li>\n <li>szerződések, szabályzatok, belső anyagok kezelése </li>\n <li>verziók és módosítások nyomon követése </li>\n </ul>\n <p><strong>Eredmény:</strong></p>\n <ul>\n <li>megszűnik a „ki hol mentette el” probléma </li>\n <li>minden dokumentum egy helyen, strukturáltan </li>\n </ul>\n <h3 id="subchapter-12-2">12.2 Pályázatkezelés</h3>\n <p>Az Okm Business kifejezetten alkalmas pályázati folyamatok kezelésére.</p>\n <p><strong>Folyamat:</strong></p>\n <ol>\n <li>ügyfél mappa létrehozása </li>\n <li>pályázati dokumentumok feltöltése </li>\n <li>státuszok kezelése (pl. „adatbekérés”, „beadva”) </li>\n <li>dokumentumok verziókövetése </li>\n <li>archiválás </li>\n </ol>\n <p><strong>Előny:</strong></p>\n <ul>\n <li>több pályázat párhuzamos kezelése </li>\n <li>átlátható státuszok </li>\n <li>teljes dokumentáció egy helyen </li>\n </ul>\n <p><strong>Gyakorlati előny (Paksi Informatika jelleg):</strong></p>\n <ul>\n <li>DIMOP jellegű projektek strukturált kezelése </li>\n <li>ügyfél → pályázat → dokumentum logika </li>\n </ul>\n <h3 id="subchapter-12-3">12.3 Projektmenedzsment támogatás</h3>\n <p>A rendszer támogatja a projektek teljes dokumentációját.</p>\n <p><strong>Példa (kivitelezési projekt):</strong></p>\n <ul>\n <li>ajánlat </li>\n <li>szerződés </li>\n <li>műszaki tervek </li>\n <li>kivitelezési dokumentáció </li>\n <li>átadás-átvétel </li>\n </ul>\n <p><strong>Működés:</strong></p>\n <ul>\n <li>minden projekt külön mappában </li>\n <li>dokumentumok státuszhoz kötve </li>\n <li>workflow alapú kezelés </li>\n </ul>\n <p><strong>Eredmény:</strong></p>\n <ul>\n <li>teljes projekt átlátható </li>\n <li>visszakereshető minden lépés </li>\n </ul>\n <h3 id="subchapter-12-4">12.4 Szerződéskezelés</h3>\n <p>Az Okm Business támogatja a szerződések teljes életciklusát.</p>\n <p><strong>Folyamat:</strong></p>\n <ol>\n <li>szerződés tervezet feltöltése </li>\n <li>belső egyeztetés (kommentek) </li>\n <li>jóváhagyási workflow </li>\n <li>véglegesítés </li>\n <li>archiválás </li>\n </ol>\n <p><strong>Funkciók:</strong></p>\n <ul>\n <li>verziókövetés </li>\n <li>státuszkezelés </li>\n <li>audit napló </li>\n </ul>\n <p><strong>Előny:</strong></p>\n <ul>\n <li>nincs elveszett vagy hibás verzió </li>\n <li>jogilag visszakövethető folyamat </li>\n </ul>\n <h3 id="subchapter-12-5">12.5 Ügyfélkezelés dokumentum alapon</h3>\n <p>Az Okm Business CRM jelleggel is használható.</p>\n <p><strong>Működés:</strong></p>\n <ul>\n <li>minden ügyfélhez saját mappa </li>\n <li>minden dokumentum ügyfélhez kötve </li>\n <li>státuszok követése </li>\n </ul>\n <p><strong>Példa:</strong></p>\n <ul>\n <li>érdeklődő → ajánlat → szerződés → teljesítés </li>\n </ul>\n <p><strong>Eredmény:</strong></p>\n <ul>\n <li>egy rendszerben az összes ügyfél adat </li>\n <li>nincs külön CRM + fájlkezelő </li>\n </ul>\n <h3 id="subchapter-12-6">12.6 Belső folyamatok digitalizálása</h3>\n <p>A rendszer alkalmas belső működés digitalizálására.</p>\n <p><strong>Felhasználás:</strong></p>\n <ul>\n <li>HR dokumentumok kezelése </li>\n <li>belső jóváhagyások </li>\n <li>szabályzatok kezelése </li>\n </ul>\n <p><strong>Példa:</strong></p>\n <ul>\n <li>szabadság igénylés dokumentum alapon </li>\n <li>beszerzési jóváhagyási folyamat </li>\n </ul>\n <h3 id="subchapter-12-7">12.7 Több telephelyes működés támogatása</h3>\n <p>Az Okm Business lehetővé teszi a távoli és több helyszínes munkát.</p>\n <p><strong>Előnyök:</strong></p>\n <ul>\n <li>központi rendszer minden telephelynek </li>\n <li>valós idejű hozzáférés </li>\n <li>egységes működés </li>\n </ul>\n <p><strong>Példa:</strong></p>\n <ul>\n <li>iroda + kivitelezési helyszín </li>\n <li>dokumentumok azonnal elérhetők </li>\n </ul>\n <p><strong>Összefoglalva</strong></p>\n <p>Az Okm Business rugalmasan alkalmazható:</p>\n <ul>\n <li>dokumentumkezelésre </li>\n <li>pályázatok kezelésére </li>\n <li>projektek nyomon követésére </li>\n <li>ügyfélkezelésre </li>\n <li>belső folyamatok digitalizálására </li>\n </ul>\n <p>Ez lehetővé teszi, hogy a rendszer több különálló megoldást kiváltson egy egységes platformmal.</p>\n <h2 id="chapter-13">13. Előnyök és üzleti érték</h2>\n <h3 id="subchapter-13-1">13.1 Időmegtakarítás</h3>\n <p>Az Okm Business jelentősen csökkenti a dokumentumokkal töltött adminisztrációs időt.</p>\n <p><strong>Hol nyersz időt:</strong></p>\n <ul>\n <li>dokumentumok azonnali megtalálása </li>\n <li>automatizált folyamatok (nem kell kézzel léptetni) </li>\n <li>egységes struktúra (nincs keresgélés) </li>\n </ul>\n <p><strong>Gyakorlati hatás:</strong></p>\n <ul>\n <li>napi több óra adminisztráció kiváltható </li>\n <li>gyorsabb ügyintézés </li>\n <li>rövidebb átfutási idők </li>\n </ul>\n <h3 id="subchapter-13-2">13.2 Átláthatóság növelése</h3>\n <p>A rendszer teljes képet ad a vállalkozás működéséről.</p>\n <p><strong>Mit látsz egyben:</strong></p>\n <ul>\n <li>projektek állapota </li>\n <li>dokumentumok státusza </li>\n <li>folyamatok előrehaladása </li>\n </ul>\n <p><strong>Eredmény:</strong></p>\n <ul>\n <li>nincs „nem tudom hol tart” helyzet </li>\n <li>vezetői kontroll növekszik </li>\n </ul>\n <h3 id="subchapter-13-3">13.3 Hibák csökkentése</h3>\n <p>Az automatizált működés minimalizálja az emberi hibákat.</p>\n <p><strong>Tipikus hibák, amik megszűnnek:</strong></p>\n <ul>\n <li>rossz verzió használata </li>\n <li>elfelejtett jóváhagyás </li>\n <li>hiányzó dokumentumok </li>\n <li>hibás adatkezelés </li>\n </ul>\n <p><strong>Ok:</strong></p>\n <ul>\n <li>rendszer szabályozza a folyamatokat </li>\n <li>kötelező mezők és lépések </li>\n </ul>\n <h3 id="subchapter-13-4">13.4 Digitalizáció támogatása</h3>\n <p>Az Okm Business a vállalkozás digitális alapja lehet.</p>\n <p><strong>Mit vált ki:</strong></p>\n <ul>\n <li>papíralapú működés </li>\n <li>e-mailben küldözgetett fájlok </li>\n <li>különálló rendszerek </li>\n </ul>\n <p><strong>Eredmény:</strong></p>\n <ul>\n <li>egységes digitális működés </li>\n <li>könnyebb skálázás </li>\n <li>modern vállalati működés </li>\n </ul>\n <h3 id="subchapter-13-5">13.5 Költségcsökkentés</h3>\n <p>A rendszer közvetlen és közvetett költségeket is csökkent.</p>\n <p><strong>Közvetlen:</strong></p>\n <ul>\n <li>papír és nyomtatás </li>\n <li>adminisztrációs munkaidő </li>\n </ul>\n <p><strong>Közvetett:</strong></p>\n <ul>\n <li>hibákból adódó veszteségek </li>\n <li>lassú folyamatok költsége </li>\n </ul>\n <h3 id="subchapter-13-6">13.6 Versenyelőny</h3>\n <p>A gyorsabb és átláthatóbb működés közvetlen üzleti előnyt ad.</p>\n <p><strong>Előnyök:</strong></p>\n <ul>\n <li>gyorsabb ajánlatadás </li>\n <li>pontosabb teljesítés </li>\n <li>jobb ügyfélélmény </li>\n </ul>\n <p><strong>Eredmény:</strong></p>\n <ul>\n <li>több lezárt üzlet </li>\n <li>magasabb ügyfél elégedettség </li>\n </ul>\n <h3 id="subchapter-13-7">13.7 Skálázható működés</h3>\n <p>A rendszer támogatja a növekedést.</p>\n <p><strong>Mit jelent:</strong></p>\n <ul>\n <li>több ügyfél kezelése </li>\n <li>több projekt párhuzamos futtatása </li>\n <li>új munkatársak gyors bevonása </li>\n </ul>\n <p><strong>Előny:</strong></p>\n <ul>\n <li>nem kell rendszert váltani növekedéskor </li>\n </ul>\n <p><strong>Összefoglalva</strong></p>\n <p>Az Okm Business üzleti értéke abban rejlik, hogy:</p>\n <ul>\n <li>gyorsítja a működést </li>\n <li>átláthatóvá teszi a folyamatokat </li>\n <li>csökkenti a hibákat </li>\n <li>támogatja a növekedést </li>\n </ul>\n <p>Ez nem csak egy szoftver, hanem egy <strong>működési modell</strong>, amely versenyelőnyt biztosít.</p>\n <h2 id="chapter-14">14. Bevezetési folyamat</h2>\n <h3 id="subchapter-14-1">14.1 Igényfelmérés</h3>\n <p>A bevezetés első lépése a vállalkozás működésének részletes felmérése.</p>\n <p><strong>Felmért területek:</strong></p>\n <ul>\n <li>jelenlegi dokumentumkezelési folyamatok </li>\n <li>használt rendszerek </li>\n <li>problémák és szűk keresztmetszetek </li>\n <li>üzleti célok </li>\n </ul>\n <p><strong>Eredmény:</strong></p>\n <ul>\n <li>pontos rendszerterv </li>\n <li>testreszabási igények meghatározása </li>\n </ul>\n <h3 id="subchapter-14-2">14.2 Testreszabás</h3>\n <p>Az Okm Business a cég működéséhez kerül igazításra.</p>\n <p><strong>Testreszabási elemek:</strong></p>\n <ul>\n <li>mappastruktúra kialakítása </li>\n <li>metaadat mezők beállítása </li>\n <li>workflow folyamatok kialakítása </li>\n <li>jogosultsági rendszer felépítése </li>\n </ul>\n <p><strong>Példa:</strong></p>\n <ul>\n <li>DIMOP pályázati struktúra előre kialakítva </li>\n <li>ügyfél → projekt → státusz logika </li>\n </ul>\n <h3 id="subchapter-14-3">14.3 Adatmigráció</h3>\n <p>A meglévő dokumentumok átemelése az új rendszerbe.</p>\n <p><strong>Források:</strong></p>\n <ul>\n <li>helyi gépek </li>\n <li>hálózati meghajtók </li>\n <li>e-mailek </li>\n <li>korábbi rendszerek </li>\n </ul>\n <p><strong>Folyamat:</strong></p>\n <ul>\n <li>rendszerezés </li>\n <li>tisztítás </li>\n <li>importálás </li>\n <li>ellenőrzés </li>\n </ul>\n <p><strong>Eredmény:</strong></p>\n <ul>\n <li>strukturált, tiszta adatbázis </li>\n </ul>\n <h3 id="subchapter-14-4">14.4 Oktatás</h3>\n <p>A felhasználók betanítása kulcsfontosságú a sikeres bevezetéshez.</p>\n <p><strong>Oktatási területek:</strong></p>\n <ul>\n <li>dokumentumkezelés </li>\n <li>keresés és használat </li>\n <li>workflow működés </li>\n <li>adminisztráció </li>\n </ul>\n <p><strong>Formák:</strong></p>\n <ul>\n <li>személyes oktatás </li>\n <li>online bemutató </li>\n <li>dokumentáció </li>\n </ul>\n <h3 id="subchapter-14-5">14.5 Élesítés</h3>\n <p>A rendszer bevezetése a napi működésbe.</p>\n <p><strong>Lépések:</strong></p>\n <ul>\n <li>tesztelés </li>\n <li>hibák javítása </li>\n <li>éles indulás </li>\n <li>felhasználói támogatás </li>\n </ul>\n <p><strong>Eredmény:</strong></p>\n <ul>\n <li>működő rendszer valós környezetben </li>\n </ul>\n <h3 id="subchapter-14-6">14.6 Utókövetés és finomhangolás</h3>\n <p>A bevezetés után a rendszer optimalizálása történik.</p>\n <p><strong>Tevékenységek:</strong></p>\n <ul>\n <li>felhasználói visszajelzések gyűjtése </li>\n <li>folyamatok finomítása </li>\n <li>új igények kezelése </li>\n </ul>\n <p><strong>Előny:</strong></p>\n <ul>\n <li>folyamatos fejlődés </li>\n <li>maximális hatékonyság </li>\n </ul>\n <p><strong>Összefoglalva</strong></p>\n <p>Az Okm Business bevezetése strukturált folyamat mentén történik:</p>\n <ol>\n <li>felmérés </li>\n <li>testreszabás </li>\n <li>migráció </li>\n <li>oktatás </li>\n <li>élesítés </li>\n <li>optimalizálás </li>\n </ol>\n <p>Ez biztosítja, hogy a rendszer:</p>\n <ul>\n <li>gyorsan bevezethető legyen </li>\n <li>illeszkedjen a működéshez </li>\n <li>valódi üzleti értéket adjon </li>\n </ul>\n <h2 id="chapter-15">15. Támogatás és üzemeltetés</h2>\n <h3 id="subchapter-15-1">15.1 Rendszerkarbantartás</h3>\n <p>Az Okm Business folyamatos, stabil működéséhez rendszeres karbantartás szükséges.</p>\n <p><strong>Feladatok:</strong></p>\n <ul>\n <li>rendszer állapot ellenőrzés </li>\n <li>logok és hibák monitorozása </li>\n <li>teljesítmény optimalizálás </li>\n <li>adatbázis karbantartás </li>\n </ul>\n <p><strong>Eredmény:</strong></p>\n <ul>\n <li>stabil működés </li>\n <li>minimális leállás </li>\n <li>megelőzhető hibák </li>\n </ul>\n <h3 id="subchapter-15-2">15.2 Frissítések</h3>\n <p>A rendszer folyamatos fejlesztés alatt áll, ezért rendszeres frissítések biztosítják a naprakész működést.</p>\n <p><strong>Frissítések tartalma:</strong></p>\n <ul>\n <li>biztonsági javítások </li>\n <li>új funkciók </li>\n <li>teljesítmény javítások </li>\n </ul>\n <p><strong>Működés:</strong></p>\n <ul>\n <li>tervezett frissítések </li>\n <li>tesztelés után élesítés </li>\n <li>visszaállítási lehetőség biztosítása </li>\n </ul>\n <h3 id="subchapter-15-3">15.3 Ügyféltámogatás</h3>\n <p>A rendszer használatához folyamatos szakmai támogatás biztosított.</p>\n <p><strong>Támogatási formák:</strong></p>\n <ul>\n <li>hibabejelentés kezelése </li>\n <li>használati kérdések megválaszolása </li>\n <li>rendszerrel kapcsolatos tanácsadás </li>\n </ul>\n <p><strong>Elérhetőség:</strong></p>\n <ul>\n <li>e-mail </li>\n <li>telefon </li>\n <li>távoli segítségnyújtás </li>\n </ul>\n <h3 id="subchapter-15-4">15.4 Monitoring és felügyelet</h3>\n <p>A rendszer működése folyamatosan ellenőrizhető.</p>\n <p><strong>Felügyeleti elemek:</strong></p>\n <ul>\n <li>szerver állapot figyelés </li>\n <li>szolgáltatások elérhetősége </li>\n <li>erőforrás használat (CPU, memória, tárhely) </li>\n </ul>\n <p><strong>Eredmény:</strong></p>\n <ul>\n <li>problémák időben észlelhetők </li>\n <li>gyors beavatkozás lehetséges </li>\n </ul>\n <h3 id="subchapter-15-5">15.5 Biztonsági üzemeltetés</h3>\n <p>Az adatbiztonság fenntartása folyamatos feladat.</p>\n <p><strong>Feladatok:</strong></p>\n <ul>\n <li>biztonsági mentések ellenőrzése </li>\n <li>hozzáférések felülvizsgálata </li>\n <li>naplózás figyelése </li>\n <li>incidensek kezelése </li>\n </ul>\n <h3 id="subchapter-15-6">15.6 SLA és rendelkezésre állás</h3>\n <p>A rendszer üzemeltetése szolgáltatási szintekhez köthető.</p>\n <p><strong>Lehetőségek:</strong></p>\n <ul>\n <li>garantált rendelkezésre állás </li>\n <li>reakcióidők meghatározása </li>\n <li>prioritás alapú hibakezelés </li>\n </ul>\n <p><strong>Eredmény:</strong></p>\n <ul>\n <li>kiszámítható működés </li>\n <li>üzletileg tervezhető rendszerhasználat </li>\n </ul>\n <p><strong>Összefoglalva</strong></p>\n <p>Az Okm Business üzemeltetése biztosítja, hogy a rendszer:</p>\n <ul>\n <li>folyamatosan működjön </li>\n <li>biztonságos legyen </li>\n <li>naprakész maradjon </li>\n <li>támogatott környezetben fusson </li>\n </ul>\n <p>Ez különösen fontos üzleti kritikus rendszerek esetén, ahol a leállás közvetlen kiesést okozhat.</p>\n <h2 id="chapter-16">16. Technikai követelmények</h2>\n <h3 id="subchapter-16-1">16.1 Hardver igények</h3>\n <p>Az Okm Business erőforrás igénye a felhasználók számától és a dokumentum mennyiségtől függ.</p>\n <p><strong>Alap konfiguráció (kisvállalkozás):</strong></p>\n <ul>\n <li>CPU: 4 mag </li>\n <li>RAM: 8–16 GB </li>\n <li>Tárhely: 200–500 GB (SSD ajánlott) </li>\n </ul>\n <p><strong>Közepes terhelés (10–30 felhasználó):</strong></p>\n <ul>\n <li>CPU: 6–8 mag </li>\n <li>RAM: 16–32 GB </li>\n <li>Tárhely: 500 GB – 2 TB </li>\n </ul>\n <p><strong>Nagyobb rendszer:</strong></p>\n <ul>\n <li>külön alkalmazás és adatbázis szerver </li>\n <li>dedikált tároló (NAS / SAN) </li>\n <li>skálázható infrastruktúra </li>\n </ul>\n <p><strong>Megjegyzés:</strong></p>\n <ul>\n <li>SSD használata erősen ajánlott a keresés és dokumentumkezelés gyorsítása miatt </li>\n </ul>\n <h3 id="subchapter-16-2">16.2 Szoftver környezet</h3>\n <p>Az Okm Business szabványos szerver környezetben futtatható.</p>\n <p><strong>Szerver oldal:</strong></p>\n <ul>\n <li>Linux alapú rendszer (ajánlott) </li>\n <li>konténeres környezet (Docker) </li>\n <li>adatbázis szerver </li>\n <li>web szerver </li>\n </ul>\n <p><strong>Kliens oldal:</strong></p>\n <ul>\n <li>modern webböngésző (Chrome, Edge, Firefox) </li>\n <li>nincs szükség telepítésre </li>\n </ul>\n <p><strong>Előny:</strong></p>\n <ul>\n <li>platformfüggetlen működés </li>\n <li>egyszerű hozzáférés </li>\n </ul>\n <h3 id="subchapter-16-3">16.3 Hálózati követelmények</h3>\n <p>A rendszer stabil hálózati kapcsolatot igényel.</p>\n <p><strong>Alap követelmények:</strong></p>\n <ul>\n <li>folyamatos internet kapcsolat (felhő esetén) </li>\n <li>belső hálózati elérés (helyi telepítésnél) </li>\n <li>megfelelő sávszélesség dokumentum kezeléshez </li>\n </ul>\n <p><strong>Ajánlások:</strong></p>\n <ul>\n <li>minimum 100 Mbps kapcsolat </li>\n <li>VPN használat külső eléréshez </li>\n <li>tűzfal és biztonsági beállítások </li>\n </ul>\n <h3 id="subchapter-16-4">16.4 Biztonsági követelmények</h3>\n <p>A rendszer biztonságos működéséhez megfelelő infrastruktúra szükséges.</p>\n <p><strong>Szükséges elemek:</strong></p>\n <ul>\n <li>SSL tanúsítvány </li>\n <li>tűzfal </li>\n <li>rendszeres frissítések </li>\n <li>jogosultságkezelés </li>\n </ul>\n <h3 id="subchapter-16-5">16.5 Mentési infrastruktúra</h3>\n <p>Az adatbiztonság érdekében külön mentési rendszer szükséges.</p>\n <p><strong>Ajánlott megoldások:</strong></p>\n <ul>\n <li>napi automatikus mentések </li>\n <li>külön fizikai vagy felhő tárhely </li>\n <li>visszaállítás tesztelése </li>\n </ul>\n <p><strong>Összefoglalva</strong></p>\n <p>Az Okm Business technikai követelményei:</p>\n <ul>\n <li>standard szerver infrastruktúrával teljesíthetők </li>\n <li>skálázhatóak a cég növekedésével </li>\n <li>nem igényelnek speciális kliens oldali telepítést </li>\n </ul>\n <p>Ez biztosítja a gyors bevezetést és a rugalmas működést.</p>\n <h2 id="chapter-17">17. Bővíthetőség és testreszabás</h2>\n <h3 id="subchapter-17-1">17.1 Egyedi fejlesztések</h3>\n <p>Az Okm Business lehetőséget biztosít egyedi igények szerinti bővítésre.</p>\n <p><strong>Fejleszthető területek:</strong></p>\n <ul>\n <li>egyedi workflow-k </li>\n <li>speciális metaadat mezők </li>\n <li>automatizált folyamatok </li>\n <li>integrációk külső rendszerekkel </li>\n </ul>\n <p><strong>Példa:</strong></p>\n <ul>\n <li>pályázati státuszkezelő rendszer kialakítása </li>\n <li>egyedi riportok fejlesztése </li>\n </ul>\n <p><strong>Eredmény:</strong></p>\n <ul>\n <li>a rendszer pontosan a cég működésére szabható </li>\n </ul>\n <h3 id="subchapter-17-2">17.2 Moduláris bővítés</h3>\n <p>A rendszer moduláris felépítésének köszönhetően fokozatosan bővíthető.</p>\n <p><strong>Bővíthető területek:</strong></p>\n <ul>\n <li>dokumentumkezelés → CRM funkciókkal </li>\n <li>alap workflow → komplex automatizmusok </li>\n <li>egyszerű struktúra → több szintű rendszer </li>\n </ul>\n <p><strong>Előny:</strong></p>\n <ul>\n <li>nem kell egyszerre mindent bevezetni </li>\n <li>költséghatékony fejlesztés </li>\n </ul>\n <h3 id="subchapter-17-3">17.3 Céges igényekhez igazítás</h3>\n <p>Az Okm Business egyik legnagyobb erőssége a testreszabhatóság.</p>\n <p><strong>Testreszabási lehetőségek:</strong></p>\n <ul>\n <li>mappastruktúra kialakítása </li>\n <li>mezők és adatstruktúra </li>\n <li>workflow logika </li>\n <li>jogosultsági rendszer </li>\n </ul>\n <p><strong>Példa (valós működés):</strong></p>\n <ul>\n <li>ügyfél → pályázat → státusz → dokumentum </li>\n <li>kivitelezés → projekt → szakasz → dokumentum </li>\n </ul>\n <h3 id="subchapter-17-4">17.4 Integráció alapú bővítés</h3>\n <p>A rendszer könnyen összekapcsolható más megoldásokkal.</p>\n <p><strong>Lehetőségek:</strong></p>\n <ul>\n <li>webes rendszerek </li>\n <li>vállalatirányítási rendszerek </li>\n <li>automatizációs eszközök </li>\n </ul>\n <p><strong>Eredmény:</strong></p>\n <ul>\n <li>egy központi adatkezelési rendszer </li>\n <li>automatizált működés </li>\n </ul>\n <h3 id="subchapter-17-5">17.5 Folyamatos fejleszthetőség</h3>\n <p>A rendszer nem statikus, hanem folyamatosan fejleszthető.</p>\n <p><strong>Mit jelent:</strong></p>\n <ul>\n <li>új funkciók hozzáadása </li>\n <li>meglévő folyamatok finomítása </li>\n <li>új üzleti igények kiszolgálása </li>\n </ul>\n <p><strong>Előny:</strong></p>\n <ul>\n <li>hosszú távon is használható </li>\n <li>nem kell rendszert váltani </li>\n </ul>\n <p><strong>Összefoglalva</strong></p>\n <p>Az Okm Business:</p>\n <ul>\n <li>rugalmasan testreszabható </li>\n <li>modulárisan bővíthető </li>\n <li>egyedi igényekhez igazítható </li>\n <li>hosszú távon fejleszthető </li>\n </ul>\n <p>Ez biztosítja, hogy a rendszer a vállalkozás növekedésével együtt fejlődjön.</p>\n <h2 id="chapter-18">18. Összefoglalás</h2>\n <h3 id="subchapter-18-1">18.1 Miért az Okm Business</h3>\n <p>Az Okm Business egy olyan komplex vállalati rendszer, amely egyesíti:</p>\n <ul>\n <li>dokumentumkezelést </li>\n <li>ügyfélkezelési logikát </li>\n <li>workflow alapú működést </li>\n <li>automatizálást </li>\n </ul>\n <p><strong>Mit ad a cégnek:</strong></p>\n <ul>\n <li>rendet a dokumentumok között </li>\n <li>átlátható működést </li>\n <li>gyorsabb ügyintézést </li>\n </ul>\n <h3 id="subchapter-18-2">18.2 Versenyelőnyök</h3>\n <p>Az Okm Business használatával a vállalkozás működése jelentősen hatékonyabbá válik.</p>\n <p><strong>Fő előnyök:</strong></p>\n <ul>\n <li>gyors dokumentumelérés </li>\n <li>strukturált adatkezelés </li>\n <li>automatizált folyamatok </li>\n <li>csökkentett hibaarány </li>\n </ul>\n <p><strong>Üzleti hatás:</strong></p>\n <ul>\n <li>gyorsabb ajánlatadás </li>\n <li>jobb ügyfélkiszolgálás </li>\n <li>kevesebb adminisztráció </li>\n </ul>\n <h3 id="subchapter-18-3">18.3 Jövőbeni fejlesztési irányok</h3>\n <p>Az Okm Business hosszú távon is fejleszthető rendszer.</p>\n <p><strong>Lehetséges irányok:</strong></p>\n <ul>\n <li>további automatizálás </li>\n <li>mesterséges intelligencia alapú keresés és feldolgozás </li>\n <li>mélyebb integrációk más rendszerekkel </li>\n <li>mobil használat bővítése </li>\n </ul>\n <h3 id="subchapter-18-4">18.4 Kinek ajánlott</h3>\n <p>Az Okm Business ideális választás:</p>\n <ul>\n <li>kis- és középvállalkozások számára </li>\n <li>projektekben dolgozó cégeknek </li>\n <li>dokumentum intenzív működés esetén </li>\n <li>pályázatokkal foglalkozó vállalkozásoknak </li>\n </ul>\n <h3 id="subchapter-18-5">18.5 Üzleti érték összefoglalva</h3>\n <p>Az Okm Business bevezetésével a vállalkozás:</p>\n <ul>\n <li>gyorsabbá válik </li>\n <li>átláthatóbb lesz </li>\n <li>kevesebb hibával működik </li>\n <li>könnyebben skálázódik </li>\n </ul>\n <p><strong>Záró gondolat</strong></p>\n <p>Az Okm Business nem csupán egy dokumentumkezelő rendszer, hanem egy olyan digitális alap, amely támogatja a vállalkozás teljes működését – az ügyféltől a projekten át a dokumentumok kezeléséig.</p>\n <p>Ezáltal a vállalkozás nem csak hatékonyabbá válik, hanem felkészül a további növekedésre és digitalizációra.</p>';
