// Weboldal készítési kérdőív – field schema migrated from the old site.

export type QCondition =
    | { field: string; in: string[] }
    | { any: { field: string; in: string[] }[] };

export type QOption = string | { value: string; label: string };

export type QField = {
    type:
        | 'text'
        | 'tel'
        | 'email'
        | 'date'
        | 'textarea'
        | 'select'
        | 'radio'
        | 'checkboxes';
    name: string;
    label: string;
    placeholder?: string;
    help?: string;
    required?: boolean;
    options?: QOption[];
    showIf?: QCondition;
};

export type QSection = {
    title: string;
    description?: string;
    fields: QField[];
};

export const kerdoivSections: QSection[] = [
    {
        title: '1. Cégadatok',
        description:
            'Kérjük, adja meg a weboldalon és az ajánlatkészítéshez szükséges alapadatokat.',
        fields: [
            {
                type: 'text',
                name: 'company',
                label: 'Cég neve *',
                required: true,
            },
            {
                type: 'text',
                name: 'contact',
                label: 'Kapcsolattartó neve *',
                required: true,
            },
            {
                type: 'tel',
                name: 'phone',
                label: 'Telefonszám',
            },
            {
                type: 'email',
                name: 'email',
                label: 'E-mail cím *',
                required: true,
            },
            {
                type: 'text',
                name: 'address',
                label: 'Székhely / telephely / iroda címe',
            },
            {
                type: 'text',
                name: 'companyData',
                label: 'Adószám / cégjegyzékszám, ha a weboldalon is szerepelnie kell',
            },
        ],
    },
    {
        title: '2. A weboldal célja',
        description: 'Jelölje meg, mire szeretné használni a weboldalt.',
        fields: [
            {
                type: 'checkboxes',
                name: 'weboldal_celja',
                label: '',
                options: [
                    'Céges bemutatkozó oldal',
                    'Szolgáltatások bemutatása',
                    'Termékek bemutatása',
                    'Ajánlatkérés gyűjtése',
                    'Kapcsolatfelvétel ösztönzése',
                    'Időpontfoglalás',
                    'Portfólió / referenciák',
                    {
                        value: 'Blog / hírek',
                        label: 'Blog / hírek / szakmai cikkek',
                    },
                    'Toborzás / álláshirdetés',
                ],
            },
            {
                type: 'textarea',
                name: 'mainGoal',
                label: 'Mi lenne a weboldal legfontosabb célja?',
                placeholder:
                    'Például: több ajánlatkérés, komolyabb céges megjelenés, új ügyfelek szerzése.',
            },
        ],
    },
    {
        title: '3. Domain, tárhely és e-mail',
        fields: [
            {
                type: 'radio',
                name: 'van_domain',
                label: 'Van már domain név?',
                options: ['Igen', 'Nem', 'Nem tudom'],
            },
            {
                type: 'text',
                name: 'domainName',
                label: 'Mi a domain neve?',
                placeholder: 'pl. cegnev.hu',
                showIf: {
                    field: 'van_domain',
                    in: ['Igen'],
                },
            },
            {
                type: 'text',
                name: 'domainProvider',
                label: 'Hol van jelenleg kezelve a domain?',
                placeholder: 'pl. Rackhost, Forpsi, Websupport',
                showIf: {
                    field: 'van_domain',
                    in: ['Igen'],
                },
            },
            {
                type: 'text',
                name: 'domainWant',
                label: 'Milyen domain nevet szeretne?',
                placeholder: 'pl. cegnev.hu',
                showIf: {
                    field: 'van_domain',
                    in: ['Nem'],
                },
            },
            {
                type: 'radio',
                name: 'van_tarhely',
                label: 'Van már tárhely?',
                options: ['Igen', 'Nem', 'Nem tudom'],
            },
            {
                type: 'radio',
                name: 'domain_email',
                label: 'Szükség van e-mail címekre is a domainhez?',
                options: ['Igen', 'Nem', 'Már van'],
            },
            {
                type: 'text',
                name: 'emailAccounts',
                label: 'Milyen e-mail címekre lenne szükség?',
                placeholder: 'pl. info@cegnev.hu, iroda@cegnev.hu',
                showIf: {
                    field: 'domain_email',
                    in: ['Igen'],
                },
            },
        ],
    },
    {
        title: '4. Jelenlegi weboldal',
        fields: [
            {
                type: 'radio',
                name: 'van_jelenlegi',
                label: 'Van jelenlegi weboldal?',
                options: ['Igen', 'Nem'],
            },
            {
                type: 'text',
                name: 'currentWebsite',
                label: 'Mi a jelenlegi weboldal címe?',
                placeholder: 'https://',
                showIf: {
                    field: 'van_jelenlegi',
                    in: ['Igen'],
                },
            },
            {
                type: 'checkboxes',
                name: 'jelenlegi_problema',
                label: 'Mi a probléma a jelenlegi oldallal?',
                options: [
                    'Elavult',
                    'Nem mobilbarát',
                    'Lassú',
                    'Nehezen kezelhető',
                    'Nem hoz érdeklődőket',
                    'Nem tetszik a megjelenése',
                    'Nincs megfelelő tartalom',
                ],
                showIf: {
                    field: 'van_jelenlegi',
                    in: ['Igen'],
                },
            },
            {
                type: 'textarea',
                name: 'keepOld',
                label: 'Mit szeretne megtartani a régi oldalból?',
                showIf: {
                    field: 'van_jelenlegi',
                    in: ['Igen'],
                },
            },
            {
                type: 'textarea',
                name: 'removeOld',
                label: 'Mit szeretne elhagyni vagy átalakítani?',
                showIf: {
                    field: 'van_jelenlegi',
                    in: ['Igen'],
                },
            },
        ],
    },
    {
        title: '5. Arculat és megjelenés',
        fields: [
            {
                type: 'select',
                name: 'style',
                label: 'Milyen stílust szeretne?',
                options: [
                    {
                        value: '',
                        label: 'Kérem válasszon',
                    },
                    'Modern',
                    'Elegáns',
                    'Letisztult',
                    'Prémium',
                    'Barátságos',
                    'Ipari / műszaki',
                    'Klasszikus',
                    'Fiatalos',
                    'Egyéb',
                ],
            },
            {
                type: 'text',
                name: 'colors',
                label: 'Van meghatározott színvilág? (pl. márkaszínek)',
                placeholder: 'pl. kék #0055A5, fehér #FFFFFF',
            },
            {
                type: 'radio',
                name: 'logo',
                label: 'Van céges logó?',
                options: [
                    'Igen, vektoros formátumban is',
                    'Igen, csak képformátumban',
                    'Nincs, szükség lenne logó készítésre',
                    'Nem tudom',
                ],
            },
            {
                type: 'radio',
                name: 'arculat',
                label: 'Van meglévő arculat?',
                options: ['Igen', 'Nincs', 'Részben van'],
            },
            {
                type: 'textarea',
                name: 'likedSites',
                label: 'Van olyan weboldal, ami tetszik? Kérjük, küldjön 2–3 példát.',
                placeholder: 'Linkek és rövid megjegyzések.',
            },
            {
                type: 'textarea',
                name: 'likedReason',
                label: 'Mi tetszik ezekben az oldalakban?',
            },
            {
                type: 'textarea',
                name: 'dislikedSites',
                label: 'Van olyan weboldal, ami nem tetszik? Miért?',
            },
        ],
    },
    {
        title: '6. Tartalom és menüpontok',
        description:
            'Jelölje meg a szükséges menüpontokat, majd írja le a fontosabb tartalmi igényeket.',
        fields: [
            {
                type: 'checkboxes',
                name: 'menupontok',
                label: '',
                options: [
                    'Főoldal',
                    'Rólunk / Bemutatkozás',
                    'Szolgáltatások',
                    'Termékek',
                    'Referenciák',
                    'Galéria',
                    'Blog / Hírek',
                    'Kapcsolat',
                    'Ajánlatkérés',
                    'Adatvédelmi tájékoztató',
                    'ÁSZF',
                ],
            },
            {
                type: 'textarea',
                name: 'otherMenu',
                label: 'Egyéb kért menüpontok',
            },
            {
                type: 'radio',
                name: 'kesz_szoveg',
                label: 'Van már kész szöveges tartalom?',
                options: ['Igen', 'Részben', 'Nincs, segítséget kérünk'],
            },
            {
                type: 'textarea',
                name: 'mainService',
                label: 'Melyik szolgáltatás / termék a legfontosabb üzletileg?',
            },
            {
                type: 'textarea',
                name: 'introText',
                label: 'Rövid céges bemutatkozás',
            },
            {
                type: 'textarea',
                name: 'services',
                label: 'Milyen fő szolgáltatásokat / termékeket kell bemutatni?',
            },
        ],
    },
    {
        title: '7. Képek, videók, dokumentumok',
        fields: [
            {
                type: 'radio',
                name: 'sajat_kepek',
                label: 'Vannak saját képek?',
                options: ['Igen', 'Nincs', 'Részben'],
            },
            {
                type: 'checkboxes',
                name: 'kepek_formaja',
                label: 'A képek milyen formában állnak rendelkezésre?',
                options: [
                    'Rendezett mappákban',
                    'Ömlesztve',
                    'Weboldalról / Facebookról kell leszedni',
                    'Még el kell készíteni',
                ],
                showIf: {
                    field: 'sajat_kepek',
                    in: ['Igen', 'Részben'],
                },
            },
            {
                type: 'radio',
                name: 'fotozas',
                label: 'Szükség van fotózásra?',
                options: ['Igen', 'Nem', 'Később eldöntjük'],
            },
            {
                type: 'radio',
                name: 'stock_foto',
                label: 'Szükség van stock fotókra / illusztrációkra?',
                options: ['Igen', 'Nem', 'Nem tudom'],
            },
            {
                type: 'radio',
                name: 'video',
                label: 'Van videó, amit be kell építeni?',
                options: ['Igen', 'Nem'],
            },
            {
                type: 'textarea',
                name: 'documents',
                label: 'Van letölthető dokumentum?',
                placeholder: 'pl. katalógus, árlista, prospektus, tanúsítvány',
            },
        ],
    },
    {
        title: '8. Referenciák',
        fields: [
            {
                type: 'radio',
                name: 'referenciak_megjelenitese',
                label: 'Szeretnének referenciákat megjeleníteni?',
                options: ['Igen', 'Nem'],
            },
            {
                type: 'checkboxes',
                name: 'referencia_forma',
                label: 'Ha igen, milyen formában?',
                options: [
                    'Képes referencia',
                    'Rövid szöveges leírás',
                    'Projektadatokkal',
                    'Ügyfélvéleménnyel',
                    'Előtte-utána képekkel',
                ],
                showIf: {
                    field: 'referenciak_megjelenitese',
                    in: ['Igen'],
                },
            },
            {
                type: 'textarea',
                name: 'references',
                label: 'Fontosabb referenciák',
                showIf: {
                    field: 'referenciak_megjelenitese',
                    in: ['Igen'],
                },
            },
        ],
    },
    {
        title: '9. Kapcsolati adatok és űrlapok',
        fields: [
            {
                type: 'radio',
                name: 'kapcsolati_urlap',
                label: 'Kapcsolati űrlap szükséges?',
                options: ['Igen', 'Nem'],
            },
            {
                type: 'radio',
                name: 'ajanlatkero_urlap',
                label: 'Ajánlatkérő űrlap szükséges?',
                options: ['Igen', 'Nem'],
            },
            {
                type: 'radio',
                name: 'google_terkep',
                label: 'Google Térkép beágyazás szükséges?',
                options: ['Igen', 'Nem'],
            },
            {
                type: 'checkboxes',
                name: 'ajanlatkero_mezok',
                label: 'Milyen mezők legyenek az ajánlatkérő űrlapon?',
                options: [
                    'Név',
                    'Cégnév',
                    'Telefonszám',
                    'E-mail',
                    'Szolgáltatás kiválasztása',
                    'Üzenet',
                    'Fájl feltöltés',
                ],
                showIf: {
                    field: 'ajanlatkero_urlap',
                    in: ['Igen'],
                },
            },
            {
                type: 'tel',
                name: 'displayPhone',
                label: 'Weboldalon megjelenő telefonszám',
            },
            {
                type: 'email',
                name: 'displayEmail',
                label: 'Weboldalon megjelenő e-mail cím',
            },
            {
                type: 'text',
                name: 'displayAddress',
                label: 'Weboldalon megjelenő cím',
            },
            {
                type: 'textarea',
                name: 'openingHours',
                label: 'Nyitvatartás',
            },
        ],
    },
    {
        title: '10. Funkciók',
        description:
            'Webshop funkciókat ez a kérdőív nem tartalmaz, arra külön kérdőív készül.',
        fields: [
            {
                type: 'checkboxes',
                name: 'funkciok',
                label: '',
                options: [
                    'Egyszerű bemutatkozó weboldal',
                    'Kapcsolati űrlap',
                    'Ajánlatkérő űrlap',
                    'Hírlevél feliratkozás',
                    'Blog / hírek kezelése',
                    'Galéria',
                    'Referencia oldal',
                    'Többnyelvű weboldal',
                    'Időpontfoglalás',
                    'Ügyfélkapu / belépés',
                    'Dokumentum feltöltés',
                    'Letölthető fájlok',
                    'Chat / Messenger / WhatsApp kapcsolat',
                    'Google Analytics',
                    'Cookie kezelő',
                    'Facebook Pixel / Meta Pixel',
                    'Google Ads követés',
                ],
            },
            {
                type: 'textarea',
                name: 'otherFeatures',
                label: 'Egyéb funkcióigények',
            },
        ],
    },
    {
        title: '11. Keresőoptimalizálás és hirdetés',
        fields: [
            {
                type: 'radio',
                name: 'seo_igeny',
                label: 'Fontos, hogy a weboldal Google-ben jól szerepeljen?',
                options: ['Igen', 'Nem', 'Később'],
            },
            {
                type: 'radio',
                name: 'hirdetesi_igeny',
                label: 'Terveznek Google Ads vagy Facebook hirdetést?',
                options: ['Igen', 'Nem', 'Később'],
            },
            {
                type: 'text',
                name: 'keywords',
                label: 'Milyen kulcsszavakra szeretnének megjelenni?',
                showIf: {
                    field: 'seo_igeny',
                    in: ['Igen'],
                },
            },
            {
                type: 'text',
                name: 'regions',
                label: 'Milyen településeken / régiókban dolgoznak?',
                showIf: {
                    any: [
                        {
                            field: 'seo_igeny',
                            in: ['Igen'],
                        },
                        {
                            field: 'hirdetesi_igeny',
                            in: ['Igen'],
                        },
                    ],
                },
            },
            {
                type: 'radio',
                name: 'kampany_beallitas',
                label: 'Szükség van hirdetési kampány beállítására is?',
                options: ['Igen', 'Nem', 'Később'],
                showIf: {
                    field: 'hirdetesi_igeny',
                    in: ['Igen'],
                },
            },
        ],
    },
    {
        title: '12. Közösségi média',
        fields: [
            {
                type: 'radio',
                name: 'social_bekotes',
                label: 'Vannak közösségi média oldalai, amiket be kell kötni a weboldalra?',
                options: ['Igen', 'Nem'],
            },
            {
                type: 'text',
                name: 'facebook',
                label: 'Facebook oldal',
                placeholder: 'https://',
                showIf: {
                    field: 'social_bekotes',
                    in: ['Igen'],
                },
            },
            {
                type: 'text',
                name: 'instagram',
                label: 'Instagram oldal',
                placeholder: 'https://',
                showIf: {
                    field: 'social_bekotes',
                    in: ['Igen'],
                },
            },
            {
                type: 'text',
                name: 'linkedin',
                label: 'LinkedIn oldal',
                placeholder: 'https://',
                showIf: {
                    field: 'social_bekotes',
                    in: ['Igen'],
                },
            },
            {
                type: 'text',
                name: 'tiktok',
                label: 'TikTok oldal',
                placeholder: 'https://',
                showIf: {
                    field: 'social_bekotes',
                    in: ['Igen'],
                },
            },
            {
                type: 'text',
                name: 'youtube',
                label: 'YouTube csatorna',
                placeholder: 'https://',
                showIf: {
                    field: 'social_bekotes',
                    in: ['Igen'],
                },
            },
        ],
    },
    {
        title: '13. Jogszabályi és adatvédelmi elemek',
        fields: [
            {
                type: 'radio',
                name: 'adatvedelmi',
                label: 'Szükséges adatvédelmi tájékoztató?',
                options: ['Igen', 'Van saját', 'Nem tudom'],
            },
            {
                type: 'radio',
                name: 'aszf',
                label: 'Szükséges ÁSZF?',
                options: ['Igen', 'Van saját', 'Nem tudom'],
            },
            {
                type: 'radio',
                name: 'urlap_adatkezeles',
                label: 'Lesz kapcsolatfelvételi / ajánlatkérő űrlap?',
                options: ['Igen', 'Nem'],
            },
            {
                type: 'radio',
                name: 'hirlevel_adatkezeles',
                label: 'Lesz hírlevél feliratkozás?',
                options: ['Igen', 'Nem'],
            },
        ],
    },
    {
        title: '14. Technikai hozzáférések',
        description:
            'Jelszavakat ne írjon a kérdőívbe. A hozzáféréseket külön, biztonságos csatornán kérjük átadni.',
        fields: [
            {
                type: 'checkboxes',
                name: 'hozzaferesek',
                label: '',
                options: [
                    {
                        value: 'Domain kezelő',
                        label: 'Domain kezelő hozzáférés',
                    },
                    {
                        value: 'Tárhely',
                        label: 'Tárhely hozzáférés',
                    },
                    {
                        value: 'Jelenlegi weboldal admin',
                        label: 'Jelenlegi weboldal admin hozzáférés',
                    },
                    {
                        value: 'Google Analytics',
                        label: 'Google Analytics hozzáférés',
                    },
                    {
                        value: 'Google Search Console',
                        label: 'Google Search Console hozzáférés',
                    },
                    {
                        value: 'Facebook oldal admin',
                        label: 'Facebook oldal admin hozzáférés',
                    },
                    {
                        value: 'Meta Business',
                        label: 'Meta Business hozzáférés',
                    },
                    {
                        value: 'Google Cégprofil',
                        label: 'Google Cégprofil hozzáférés',
                    },
                    'E-mail fiók hozzáférések',
                    'Egyik sem / segítséget kérünk',
                ],
            },
            {
                type: 'textarea',
                name: 'accessNote',
                label: 'Megjegyzés a hozzáférésekhez',
            },
        ],
    },
    {
        title: '15. Határidő és ütemezés',
        fields: [
            {
                type: 'date',
                name: 'deadline',
                label: 'Mikorra szeretnék a weboldalt elkészíttetni?',
            },
            {
                type: 'radio',
                name: 'fix_hatarido',
                label: 'Van fix határidő?',
                options: ['Igen', 'Nem'],
            },
            {
                type: 'textarea',
                name: 'deadlineReason',
                label: 'Ha igen, miért fontos a határidő?',
                placeholder: 'pl. pályázat, kampány, rendezvény, szezonkezdés',
                showIf: {
                    field: 'fix_hatarido',
                    in: ['Igen'],
                },
            },
            {
                type: 'textarea',
                name: 'materialDate',
                label: 'Mikor tudják átadni a szükséges anyagokat?',
            },
        ],
    },
    {
        title: '16. Karbantartás és későbbi kezelés',
        fields: [
            {
                type: 'radio',
                name: 'atadas_utani_frissites',
                label: 'Ki fogja frissíteni a weboldalt az átadás után?',
                options: ['Megrendelő', 'Kivitelező', 'Közösen', 'Nem tudom'],
            },
            {
                type: 'radio',
                name: 'havi_karbantartas',
                label: 'Szükséges havi karbantartás?',
                options: ['Igen', 'Nem', 'Később'],
            },
            {
                type: 'checkboxes',
                name: 'karbantartasi_igeny',
                label: 'Milyen karbantartásra lenne szükség?',
                options: [
                    'Biztonsági frissítések',
                    'Tartalomfrissítés',
                    'Képek feltöltése',
                    'Blogcikkek feltöltése',
                    'Technikai felügyelet',
                    'Mentések',
                    'Hirdetéskezelés',
                ],
                showIf: {
                    field: 'havi_karbantartas',
                    in: ['Igen'],
                },
            },
        ],
    },
    {
        title: '17. Költségkeret',
        fields: [
            {
                type: 'radio',
                name: 'van_koltsegkeret',
                label: 'Van előzetes költségkeret a weboldalra?',
                options: ['Igen', 'Nem', 'Még nem tudjuk'],
            },
            {
                type: 'radio',
                name: 'koltsegkeret',
                label: 'Mekkora összeggel számolnak?',
                options: [
                    '100 000 – 250 000 Ft',
                    '250 000 – 500 000 Ft',
                    '500 000 – 1 000 000 Ft',
                    '1 000 000 Ft felett',
                    'Egyedi ajánlatot kérünk',
                ],
                showIf: {
                    field: 'van_koltsegkeret',
                    in: ['Igen'],
                },
            },
        ],
    },
    {
        title: '18. Egyéb igények és mellékletek',
        fields: [
            {
                type: 'textarea',
                name: 'otherNeeds',
                label: 'Egyéb elképzelés, kérés vagy probléma',
            },
            {
                type: 'checkboxes',
                name: 'mellekletek',
                label: 'Kérjük, ha rendelkezésre állnak, küldje el külön mellékletként:',
                options: [
                    'Logó',
                    'Arculati anyag',
                    'Céges bemutatkozó',
                    'Szolgáltatásleírások',
                    'Terméklisták',
                    'Képek',
                    'Videók',
                    'Referenciák',
                    'Tanúsítványok',
                    'Árlista',
                    'Katalógus',
                    'Korábbi weboldal adatai',
                ],
                help: 'Beküldés előtt javasolt a kérdőívet PDF-ben letölteni.',
            },
        ],
    },
];
