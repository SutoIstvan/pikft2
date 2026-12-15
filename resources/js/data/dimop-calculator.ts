/**
 * DIMOP Plusz 1.2.6/C unit costs (egységköltségek), migrated 1:1 from the old site's calculator.
 * n = nettó, b = bruttó unit cost in HUF.
 */

export type DeviceItem = {
    id: string;
    s: string;
    nev: string;
    spec: string;
    n: number;
    b: number;
};

export type ImmItem = {
    id: string;
    s: string;
    cel: string;
    nev: string;
    info: string;
    elv: 'Kötelező' | 'Választható';
    me: string;
    n: number;
    b: number;
    /** "Felhasználó szám" column is not applicable – multiplier fixed to 1. */
    noF?: boolean;
    /** Counts towards the IKT-képzés (max. 20%) limit. */
    kepzes?: boolean;
    /** Counts towards the IKT-biztonsági képzés (max. 10%) limit. */
    biz?: boolean;
};

export type ImmGroup = {
    title: string;
    /** Short rule text shown under the group title. */
    rule: string;
    /** Exclusivity warning. */
    warning?: string;
    items: ImmItem[];
};

export const MAX_ELIGIBLE = 13_333_333;
export const MAX_SUPPORT = 12_000_000;

export const devices: DeviceItem[] = [
    {
        id: 'e1',
        s: '1.',
        nev: 'Számítógép',
        spec: 'Intel i7 / AMD Ryzen 7 / Apple M2 Pro / M3 / Qualcomm Snapdragon X Elite, 512 GB SSD, 16 GB RAM',
        n: 388600,
        b: 493522,
    },
    {
        id: 'e2',
        s: '2.',
        nev: 'Monitor',
        spec: 'QHD 2560×1440, 27"',
        n: 62300,
        b: 79121,
    },
    {
        id: 'e3',
        s: '3.',
        nev: 'Laptop',
        spec: '14", Intel i7 / AMD Ryzen 7 / Apple M2 Pro / M3, 512 GB SSD, 16 GB RAM',
        n: 338300,
        b: 429641,
    },
    {
        id: 'e4',
        s: '4.',
        nev: 'Hálózati adattároló – NAS',
        spec: '2 fiókos, 2×4 TB HDD',
        n: 251400,
        b: 319278,
    },
    {
        id: 'e5',
        s: '5.',
        nev: 'Router',
        spec: 'Vezetékes, 1× WAN 2,5 Gbit, 5× LAN 1 Gbit',
        n: 68200,
        b: 86614,
    },
    {
        id: 'e6',
        s: '6.',
        nev: 'Mobiltelefon',
        spec: '5G, 12 GB RAM, 256 GB tárhely',
        n: 212200,
        b: 269494,
    },
    {
        id: 'e7',
        s: '7.',
        nev: 'Tablet',
        spec: '8 GB RAM, 128 GB háttértár, min. 11" kijelző, Bluetooth, GPS, kamera, 4G LTE/5G',
        n: 256500,
        b: 325755,
    },
    {
        id: 'e8',
        s: '8.',
        nev: 'Multifunkciós nyomtató',
        spec: 'Lézernyomtató, szkenner, kétoldalas, színes, 1200×1200 DPI, USB, Wi-Fi/LAN',
        n: 152300,
        b: 193421,
    },
];

const ALL_REQUIRED = 'Ha választod, az összes összetevő kötelező.';

export const immGroups: ImmGroup[] = [
    {
        title: '1. Távoli hozzáférés (e-mail, dokumentumok, üzleti alkalmazás)',
        rule: ALL_REQUIRED,
        items: [
            {
                id: 'i1a',
                s: '1.',
                cel: 'Távoli hozzáférés',
                nev: 'SaaS irodai csomag',
                info: 'E-mail fiókhoz való hozzáférést lehetővé tevő üzleti megoldások (saját domaines e-mail, naptár). Dokumentummegosztást vagy kollaborációs munkát támogató üzleti felhő megoldások (közös szerkesztés). VPN távoli hozzáférés az üzleti munkakörnyezethez, adatokhoz, dokumentumokhoz (pl. tárhely). Vagy bármely igazolható olyan üzleti megoldás megléte, amely a fenti funkciókhoz távolról való hozzáférést támogatja.',
                elv: 'Kötelező',
                me: 'felhasználó/hó',
                n: 5900,
                b: 7493,
            },
            {
                id: 'i1b',
                s: '',
                cel: '',
                nev: 'Domain regisztráció',
                info: 'Regisztráció/ fenntartás, DNS-kezelés.',
                elv: 'Kötelező',
                me: 'hó',
                n: 200,
                b: 254,
            },
            {
                id: 'i1c',
                s: '',
                cel: '',
                nev: 'Havidíjas IT-üzemeltetés (alapszint)',
                info: 'A SaaS irodai csomaggal kapcsolatos távoli segítségnyújtás, frissítés, alapbiztonsági felügyelet, melynek keretében megvalósítható pl. Tenant létrehozás, DNS/MX beállítás, 5 postafiók, az esetlegesen szükséges felhasználói migráció (Régi levelek/fájlok áthozása).',
                elv: 'Kötelező',
                me: 'hó',
                n: 127300,
                b: 161671,
            },
        ],
    },
    {
        title: '2. Online (távoli) megbeszélések tartása',
        rule: ALL_REQUIRED,
        items: [
            {
                id: 'i2a',
                s: '2.',
                cel: 'Online megbeszélések',
                nev: 'Videókonferencia platform',
                info: 'Saját domaines integráció, képernyőmegosztás, felvétel, min. 100 résztvevő.',
                elv: 'Kötelező',
                me: 'felhasználó/hó',
                n: 5300,
                b: 6731,
                noF: true,
            },
            {
                id: 'i2b',
                s: '',
                cel: '',
                nev: 'Bevezetési, üzemeltetési szolgáltatás',
                info: 'A videókonferencia platform hosszú távú működését támogató szolgáltatás, amely magában foglalja a felhasználói fiókok létrehozását és törlését, jogosultságkezelést, rendszerfrissítéseket, hibajavításokat és alapvető helpdesk támogatást.',
                elv: 'Kötelező',
                me: 'hó',
                n: 53000,
                b: 67310,
                noF: true,
            },
        ],
    },
    {
        title: '3. IKT-képzés az alkalmazottaknak (max. 20%)',
        rule: ALL_REQUIRED,
        items: [
            {
                id: 'i3a',
                s: '3.',
                cel: 'IKT-képzés',
                nev: 'IKT-alapképzés',
                info: 'Legalább 5 napos képzés az alapkészségekre: e-mail, felhőhasználat, adatvédelem, alap IT-biztonság.',
                elv: 'Kötelező',
                me: 'fő',
                n: 67310,
                b: 96901,
                kepzes: true,
            },
            {
                id: 'i3b',
                s: '',
                cel: '',
                nev: 'Haladó digitális készségfejlesztés',
                info: 'Legalább 2 napos képzés a haladó készségfejlesztésre: felhőeszközök (MS 365, Google Workspace), online együttműködés, adatmegosztás.',
                elv: 'Kötelező',
                me: 'fő',
                n: 191100,
                b: 242697,
                kepzes: true,
            },
        ],
    },
    {
        title: '4. IKT-szakember igénybevétele',
        rule: ALL_REQUIRED,
        items: [
            {
                id: 'i4a',
                s: '4.',
                cel: 'IKT-szakember',
                nev: 'IKT-szakember igénybevétele',
                info: 'Helyszíni hibaelhárítás, konfiguráció, konzultáció, informatikai és hálózati hibák elemzése, javítása.',
                elv: 'Kötelező',
                me: 'óra',
                n: 9200,
                b: 11684,
                noF: true,
            },
        ],
    },
    {
        title: '5. Alkalmazottak tájékoztatása IKT-biztonsági kötelezettségeikről (max. 10%)',
        rule: ALL_REQUIRED,
        items: [
            {
                id: 'i5a',
                s: '5.',
                cel: 'IKT-biztonsági képzés',
                nev: 'IKT-biztonsági képzés',
                info: 'Legalább 3 napos IKT-biztonsági képzés: Kiberbiztonsági tudatosság, jelszókezelés, adathalászat felismerése, GDPR alapok.',
                elv: 'Kötelező',
                me: 'fő',
                n: 207100,
                b: 263017,
                biz: true,
                noF: true,
            },
        ],
    },
    {
        title: '6. Legalább 3 IKT-biztonsági intézkedés alkalmazása',
        rule: ALL_REQUIRED,
        items: [
            {
                id: 'i6a',
                s: '6.',
                cel: 'IKT-biztonsági intézkedések',
                nev: 'Végpontvédelmi licenc',
                info: 'Vírus- és kártevővédelem, valós idejű frissítés, tűzfal-integráció központi menedzsment.',
                elv: 'Kötelező',
                me: 'db/hó',
                n: 1400,
                b: 1778,
            },
            {
                id: 'i6b',
                s: '',
                cel: '',
                nev: 'Biztonsági mentés',
                info: 'Fájlrendszer/posta mentés, napi inkrementális mentés, felhő vagy helyi cél.',
                elv: 'Kötelező',
                me: 'db/hó',
                n: 3000,
                b: 3810,
            },
        ],
    },
    {
        title: '7. IKT-biztonsági dokumentumok megléte',
        rule: 'Ha választod, az IBSZ kötelező, a többi szabadon választható.',
        items: [
            {
                id: 'i7a',
                s: '7.',
                cel: 'Biztonsági dokumentumok',
                nev: 'IBSZ kidolgozása',
                info: 'Helyzetfelmérést, szabályzat kidolgozását (mely egyebek mellett tartalmazza a jogosultságkezelési és mentési rend és a biztonsági előírásokat) és a vezetői jóváhagyását szükséges tartalmaznia.',
                elv: 'Kötelező',
                me: 'egyszeri költség',
                n: 524300,
                b: 665861,
                noF: true,
            },
            {
                id: 'i7b',
                s: '',
                cel: '',
                nev: 'GDPR alapfelmérés és adatkezelési nyilvántartás',
                info: 'A felmérést, a dokumentációk (adatáramlási térkép, incidenskezelési folyamat) elkészítését és az adatkezelési nyilvántartás összeállítását szükséges tartalmaznia.',
                elv: 'Választható',
                me: 'egyszeri költség',
                n: 257900,
                b: 327533,
                noF: true,
            },
            {
                id: 'i7c',
                s: '',
                cel: '',
                nev: 'Incidenskezelési terv és oktatás',
                info: 'Incidenskezelési menedzsment képzés: jelszókezelés, adathalászat és annak felismerése, biztonságos eszközhasználat, adatvédelem, GDPR',
                elv: 'Választható',
                me: 'fő',
                n: 294300,
                b: 373761,
            },
            {
                id: 'i7d',
                s: '',
                cel: '',
                nev: 'Digitális aláírás szolgáltatás',
                info: 'Minősített tanúsítványon alapuló elektronikus aláírás, időbélyeggel. Az IKT-biztonsági szabályzatok, adatkezelési és működési dokumentumok hitelesítésére, valamint elektronikus szerződéskötésre alkalmas megoldás.',
                elv: 'Választható',
                me: 'felhasználó/hó',
                n: 5200,
                b: 6604,
                noF: true,
            },
        ],
    },
    {
        title: '8. Saját weboldallal/honlappal való rendelkezés',
        rule: ALL_REQUIRED,
        items: [
            {
                id: 'i8a',
                s: '8.',
                cel: 'Weboldal',
                nev: 'Saját weboldal kialakítása',
                info: '3–5 aloldal, reszponzív sablon, kapcsolatfelvételi űrlap, GDPR-cookie banner',
                elv: 'Kötelező',
                me: 'egyszeri költség',
                n: 345100,
                b: 438277,
            },
            {
                id: 'i8b',
                s: '',
                cel: '',
                nev: 'Karbantartás/frissítés',
                info: 'CMS-frissítések, biztonsági mentések, hibajavítás a weboldalhoz kapcsolódóan',
                elv: 'Kötelező',
                me: 'hó',
                n: 10100,
                b: 12827,
            },
            {
                id: 'i8c',
                s: '',
                cel: '',
                nev: 'Webtárhely',
                info: 'tárhely (weboldal tárhelye)',
                elv: 'Kötelező',
                me: 'hó',
                n: 1900,
                b: 2413,
            },
            {
                id: 'i8d',
                s: '',
                cel: '',
                nev: 'SSL tanúsítvány',
                info: 'DV vagy OV tanúsítvány (Let’s Encrypt: 0 Ft)',
                elv: 'Kötelező',
                me: 'hó',
                n: 600,
                b: 762,
            },
        ],
    },
    {
        title: '9. Bármilyen közösségi média használata',
        rule: ALL_REQUIRED,
        warning: 'Nem választható együtt a 12. ponttal.',
        items: [
            {
                id: 'i9a',
                s: '9.',
                cel: 'Közösségi média (1 típus)',
                nev: 'Tartalomgyártás',
                info: 'Tartalomkészítés és publikálás egy közösségi média platformon, beleértve a grafikai elemek elkészítését, a bejegyzések ütemezését, a fiók beállítását és optimalizálását, valamint a tevékenységről készített havi riportot.',
                elv: 'Kötelező',
                me: 'hó',
                n: 74900,
                b: 95123,
            },
        ],
    },
    {
        title: '10. Kettő vagy több típusú közösségi média',
        rule: 'Ha választod, az online jelenlét és hirdetések kötelező, a képzés választható.',
        warning: 'Nem választható együtt a 11. ponttal.',
        items: [
            {
                id: 'i10a',
                s: '10.',
                cel: 'Közösségi média (2+ típus)',
                nev: 'Online jelenlét és hirdetések',
                info: 'Közösségimédia-felületek (pl. Facebook, Instagram) rendszeres frissítése és tartalomgyártása; alapvető célcsoport-meghatározás, posztok és vizuális anyagok elkészítése, ütemezése, valamint hirdetések létrehozása és kezelése.',
                elv: 'Kötelező',
                me: 'hó',
                n: 96300,
                b: 122301,
                noF: true,
            },
            {
                id: 'i10b',
                s: '',
                cel: '',
                nev: 'Képzés (maximum 1 fő)',
                info: 'Online marketing alapfogalmak megismerése, így hatékony profil kialakítása, közösségi média kommunikáció alapjai, tartalomkészítés és kampánytervezés bevezető szinten.',
                elv: 'Választható',
                me: 'fő',
                n: 374500,
                b: 475615,
            },
        ],
    },
    {
        title: '11. Bármilyen fizetős felhőszolgáltatás használata',
        rule: 'Ha választod, az összes összetevő kötelező, az MI szolgáltatás szabadon választható.',
        items: [
            {
                id: 'i11a',
                s: '11.',
                cel: 'Felhőszolgáltatás',
                nev: 'Virtuális szerver (IaaS)',
                info: '1 OCPU, 20-24 GB RAM, 200 GB SSD tárhely, 99,9% rendelkezésre állás, fix IP.',
                elv: 'Kötelező',
                me: 'hó',
                n: 21800,
                b: 27686,
            },
            {
                id: 'i11b',
                s: '',
                cel: '',
                nev: 'Adattárolás és mentés (felhő storage)',
                info: '1 TB redundáns tárhely, automatikus mentés, verziókövetés.',
                elv: 'Kötelező',
                me: 'hó',
                n: 109100,
                b: 138557,
            },
            {
                id: 'i11c',
                s: '',
                cel: '',
                nev: 'Bevezetés, testre szabás',
                info: 'Üzleti igények felmérése, rendszerbeállítás, jogosultság konfigurálás.',
                elv: 'Kötelező',
                me: 'egyszeri költség',
                n: 1379800,
                b: 1752346,
            },
            {
                id: 'i11d',
                s: '',
                cel: '',
                nev: 'MI szolgáltatás',
                info: 'Üzenetküldés és feltöltés, képalkotás, mélyreható kutatás és ügynök mód.',
                elv: 'Választható',
                me: 'felhasználó/hó',
                n: 14400,
                b: 18288,
            },
        ],
    },
    {
        title: '12. Vállalati erőforrás-tervezési (ERP) megoldás használata',
        rule: ALL_REQUIRED,
        items: [
            {
                id: 'i12a',
                s: '12.',
                cel: 'ERP megoldás',
                nev: 'ERP szoftverlicenc / előfizetés (SaaS, min. 2 új modul)',
                info: '5–10 felhasználós rendszer, modulok pl.: pénzügy, értékesítés, raktár, alap CRM. Elvárás legalább két új modul bevezetése és használata.',
                elv: 'Kötelező',
                me: 'felhasználó/hó',
                n: 24800,
                b: 31496,
                noF: true,
            },
            {
                id: 'i12b',
                s: '',
                cel: '',
                nev: 'Bevezetés, testre szabás, felhasználói oktatás',
                info: 'Igényfelmérés, paraméterezés, adatimport, tesztelés, oktatás (max. 20 fő).',
                elv: 'Kötelező',
                me: 'egyszeri költség',
                n: 1994300,
                b: 2532761,
                noF: true,
            },
        ],
    },
    {
        title: '13. Ügyfélkapcsolat-kezelési (CRM) megoldás használata',
        rule: ALL_REQUIRED,
        items: [
            {
                id: 'i13a',
                s: '13.',
                cel: 'CRM megoldás',
                nev: 'CRM szoftverlicenc / előfizetés',
                info: '3–10 felhasználós rendszer, ügyféladatbázis, értékesítési csővezeték (pipeline), e-mail integráció, riportok.',
                elv: 'Kötelező',
                me: 'felhasználó/hó',
                n: 20700,
                b: 26289,
                noF: true,
            },
            {
                id: 'i13b',
                s: '',
                cel: '',
                nev: 'Bevezetés és testre szabás',
                info: 'Igényfelmérés, adatmigráció, jogosultságok beállítása, testreszabott mezők létrehozása.',
                elv: 'Kötelező',
                me: 'egyszeri költség',
                n: 1329500,
                b: 1688465,
                noF: true,
            },
        ],
    },
    {
        title: '14. Automatizált feldolgozásra alkalmas e-számlák küldése',
        rule: ALL_REQUIRED,
        items: [
            {
                id: 'i14a',
                s: '14.',
                cel: 'E-számla',
                nev: 'Online számlázó szoftver előfizetés',
                info: 'Korlátlan számlakiállítás, NAV API kapcsolat, e-számla funkció.',
                elv: 'Kötelező',
                me: 'hó',
                n: 3200,
                b: 4064,
            },
        ],
    },
    {
        title: '15. Webes értékesítés',
        rule: ALL_REQUIRED,
        items: [
            {
                id: 'i15a',
                s: '15.',
                cel: 'Webshop',
                nev: 'Bérelhető webshop rendszer',
                info: 'Termékkatalógus, kosár, rendeléskövetés, alap integrációk. Bankkártyás fizetés beállítása, tesztelés.',
                elv: 'Kötelező',
                me: 'hó',
                n: 19200,
                b: 24384,
                noF: true,
            },
            {
                id: 'i15b',
                s: '',
                cel: '',
                nev: 'Domain és tárhely',
                info: 'Webshophoz rendelt .hu domain, SSL, 10–20 GB tárhely',
                elv: 'Kötelező',
                me: 'hó',
                n: 3000,
                b: 3810,
                noF: true,
            },
        ],
    },
];

export const formatHuf = (n: number): string =>
    `${n.toLocaleString('hu-HU')} Ft`;
