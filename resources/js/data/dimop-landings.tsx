import type {
    LandingContent,
    LandingPackage,
} from '@/components/site/dimop/dimop-landing';

const prices: LandingPackage['prices'] = [
    { label: 'Hardver', value: '3 300 000 Ft' },
    { label: 'Szoftver', value: '1 320 000 Ft / 12 hó' },
    { label: 'Szolgáltatás', value: '5 940 000 Ft' },
    { label: 'Képzés', value: '1 980 000 Ft' },
    { label: 'Projektérték', value: '13 200 000 Ft' },
];

const smartOffice = (cta: string, note?: string): LandingPackage => ({
    category: 'Digitális irodai csomag',
    name: 'SmartOffice AI',
    sub: 'Adminisztratív, szolgáltató és irodai működésű vállalkozásoknak',
    tags: ['Microsoft 365', 'Copilot AI', 'Felhőalapú működés'],
    forList: [
        'sok dokumentummal, e-maillel és adminisztrációval dolgozol',
        'szeretnéd gyorsítani az irodai folyamatokat AI támogatással',
        'fontos a felhő, a csapatmunka és a távoli munkavégzés',
    ],
    parts: [
        {
            title: 'Hardver',
            sub: 'ügyfél által választott',
            items: [
                'Modern irodai eszközök: laptop, monitor, mobiltelefon',
                'Hibrid munkavégzés támogatása',
            ],
        },
        {
            title: 'Szoftver',
            sub: 'Microsoft 365 + Copilot AI',
            items: [
                'Teams, Outlook, SharePoint, OneDrive',
                'AI támogatás dokumentum- és e-mail kezeléshez',
                'Felhőalapú együttműködés és fájlmegosztás',
            ],
        },
        {
            title: 'Szolgáltatás',
            sub: 'kialakítás, bevezetés, üzemeltetés',
            items: [
                'Microsoft 365 bevezetés',
                'AI workflow kialakítás',
                'Dokumentumkezelés és kollaboráció beállítása',
            ],
        },
        {
            title: 'Képzés',
            sub: 'használat, kezelés, IKT oktatás',
            items: [
                'Copilot használat',
                'Csapatmunka eszközök betanítása',
                'Digitális hatékonyság növelése a gyakorlatban',
            ],
        },
    ],
    prices,
    note,
    cta,
});

const shopMaster = (cta: string, note?: string): LandingPackage => ({
    category: 'Kereskedői csomag',
    name: 'ShopMaster',
    sub: 'Kereskedőknek, webshopot és készletkezelést fejlesztő cégeknek',
    tags: ['Webshop', 'ERP', 'Automatizálás'],
    featured: true,
    forList: [
        'webshopot szeretnél vagy már van online értékesítésed',
        'probléma a készletkezelés, rendeléskezelés vagy számlázás',
        'szeretnéd egy rendszerbe szervezni a kereskedelmi folyamataidat',
    ],
    parts: [
        {
            title: 'Hardver',
            sub: 'ügyfél által választott',
            items: [
                'Raktári és irodai eszközök: tablet, laptop, vonalkódolvasó, nyomtató',
                'A webshop és a készletkezelés kiszolgálásához szükséges eszközök',
            ],
        },
        {
            title: 'Szoftver',
            sub: 'UNAS + ERP + alap AI',
            items: [
                'Webshop rendszer',
                'Készlet- és raktárkezelés',
                'Számlázás és rendeléskezelés',
                'Automatizált működés',
            ],
        },
        {
            title: 'Szolgáltatás',
            sub: 'kialakítás, bevezetés, üzemeltetés',
            items: [
                'Webshop + ERP integráció',
                'Raktári folyamatok digitalizálása',
                'Cloud és IT háttér biztosítása',
            ],
        },
        {
            title: 'Képzés',
            sub: 'használat, kezelés, IKT oktatás',
            items: [
                'Webshop kezelés',
                'Készletkezelési folyamatok',
                'Napi működés és adminisztráció betanítása',
            ],
        },
    ],
    prices,
    note,
    cta,
});

const PALYAZATIRAS_NOTE = 'Komplett csomag – a pályázatírás díját mi álljuk';

/** /dimop-plusz-1-2-6-b-palyazati-lehetosegek-vallalkozasoknak */
export const dimopPluszContent: LandingContent = {
    hero: {
        badge: 'DIMOP Plusz 1.2.6/B · Beadás: 2026. márciustól',
        before: 'Mondd el, mire van szükséged. ',
        highlight: 'Mi megvalósítjuk.',
        lead: (
            <p>
                Akár{' '}
                <strong className="text-foreground">
                    12 millió forint vissza nem térítendő támogatás
                </strong>{' '}
                a vállalkozásod digitális fejlesztéséhez. Ha az igényed kilóg a
                sablonból – nálunk akkor is van megoldás.
            </p>
        ),
        buttons: [{ label: 'Jelentkezés a pályázatra', href: '#kapcsolat' }],
        stats: [
            { value: '3–12 M Ft', label: 'Vissza nem térítendő', gold: true },
            { value: '90%', label: 'Támogatási intenzitás', gold: true },
            { value: '10%', label: 'Csak ennyi az önerő' },
        ],
    },
    help: {
        badge: 'Miért más a Paksi Informatika',
        title: 'Nincs két egyforma vállalkozás.',
        lead: 'Éppen ezért nem sablonban gondolkodunk. A pályázati keretrendszer adott – de azon belül szinte bármi megvalósítható.',
        box: {
            title: 'Te mondod, mit akarsz.',
            sub: 'Mi megoldjuk, hogy meg is kapd.',
            text: '20+ éves tapasztalatunkkal nemcsak kivitelezünk – megtervezzük a projektet úgy, hogy a pályázati elvárásoknak is megfeleljen, és valóban azt kapd, amire szükséged van.',
        },
        steps: [
            {
                title: 'Felmérjük az igényeidet',
                text: 'Ingyenes konzultáción feltérképezzük, mire van szükséged – és mi az, amit a pályázat keretén belül meg tudunk valósítani.',
            },
            {
                title: 'Összerakjuk a szakmai tartalmat',
                text: 'Segítünk a digitális intenzitás felmérésben, a fejlesztési célok kiválasztásában és a kérelem szakmai tartalmának összeállításában.',
            },
            {
                title: 'Megvalósítjuk és fenntartjuk',
                text: 'A nyertes pályázat után mi szállítjuk, bevezetjük és üzemeltetjük – a további fenntartási kötelezettséggel sem vagy egyedül.',
            },
            {
                title: 'Validálás és zárás',
                text: 'A záró beszámoló benyújtásáig végig melletted vagyunk – az MKIK és DKF Kft. validálási folyamatában is segítünk.',
            },
        ],
    },
    banner: {
        title: 'Komplett csomag esetén a pályázatírás díját mi álljuk.',
        text: (
            <>
                Ha a három csomag egyikét választod, a pályázatíró partnereink
                díját{' '}
                <strong className="text-foreground">
                    teljes egészében átvállaljuk.
                </strong>{' '}
                Neked csak az igényed kell – a papírmunkát mi intézzük.
            </>
        ),
        cta: 'Érdekel a komplett csomag',
    },
    areas: {
        badge: 'Mire fordítható a támogatás',
        title: 'Eszköztől a képzésig – minden belefér.',
        lead: 'A pályázat négy nagy területet fed le. Ha a te igényed ezek valamelyikéhez kapcsolódik – és a legtöbb vállalkozásfejlesztés igen –, van megoldás.',
        cards: [
            {
                icon: '💻',
                title: 'Eszközök',
                items: [
                    'Laptop, asztali számítógép',
                    'Monitor, tablet, mobiltelefon',
                    'Hálózati adattároló (NAS)',
                    'Router, multifunkciós nyomtató',
                    'és minden, amire szükséged van…',
                ],
            },
            {
                icon: '⚙️',
                title: 'Szoftverek',
                items: [
                    'Felhőalapú irodai csomag (SaaS)',
                    'ERP vállalatirányítási rendszer',
                    'CRM ügyfélkezelő szoftver',
                    'Videókonferencia, számlázó, webshop',
                    'és minden, amire szükséged van…',
                ],
            },
            {
                icon: '🛠️',
                title: 'Szolgáltatások',
                items: [
                    'IT-üzemeltetés, rendszergazda',
                    'Weboldal kialakítása',
                    'Kibervédelmi intézkedések',
                    'GDPR-felmérés, IBSZ kidolgozás',
                    'és minden, amire szükséged van…',
                ],
            },
            {
                icon: '🎓',
                title: 'Képzések',
                items: [
                    'IKT-alapképzés munkatársaknak',
                    'Haladó digitális készségfejlesztés',
                    'Kibervédelmi tréning',
                    'Szoftverhasználati oktatás',
                    'és minden, amire szükséged van…',
                ],
            },
        ],
        note: (
            <p>
                <strong className="text-foreground">
                    Ha nem látod a listában, ami neked kell – akkor is hívj
                    minket.
                </strong>{' '}
                20+ éves tapasztalatunkkal szinte minden igényre találunk
                legális, szakmailag megalapozott megoldást. Nem az a kérdés,
                hogy <em>mi van a listán</em> – hanem az, hogy{' '}
                <em>mire van szükséged.</em>
            </p>
        ),
    },
    process: {
        badge: 'A folyamat',
        title: 'A konzultációtól a kész rendszerig.',
        lead: 'Egyszerű, átlátható folyamat – mi végig ott vagyunk melletted.',
        steps: [
            {
                title: 'Ingyenes konzultáció',
                text: 'Felmérjük az igényeidet, a digitális intenzitás szintjét és a jogosultságot. Semmi kötelezettség.',
            },
            {
                title: 'Tervezés & szakmai tartalom',
                text: 'Összerakjuk a fejlesztési célokat és a projekttervet – úgy, hogy a te igényeidnek és a pályázatnak is megfeleljen.',
            },
            {
                title: 'Beadás & döntés',
                text: 'Segítünk a kérelem véglegesítésében és benyújtásában. Folyamatosan tájékoztatunk a státuszról.',
            },
            {
                title: 'Megvalósítás & üzemeltetés',
                text: 'Leszállítjuk, bevezetjük, betanítjuk – és a 3 éves fenntartási időszakban is melletted maradunk.',
            },
        ],
    },
    eligibility: {
        badge: 'Neked szól ez a pályázat?',
        title: 'Gyorsan ellenőrizd a jogosultságot.',
        lead: 'A legfontosabb feltételek egy pillanat alatt átláthatóak – de ha bizonytalan vagy, inkább hívj minket.',
        yes: {
            title: 'Jellemzően jogosult, ha…',
            items: [
                'Mikro- vagy kisvállalkozást vezetsz (max. 49 fő)',
                'Van legalább 1 lezárt teljes üzleti éved',
                'A fejlesztést kevésbé fejlett régióban valósítod meg',
                'A vállalkozás digitális szintje alacsony (segítünk felmérni)',
                'Kft., Bt., egyéni vállalkozó, Rt., ügyvédi iroda…',
                'Az elmúlt 3 évben nem kaptál azonos tartalmú fejlesztésre EU-s támogatást',
            ],
        },
        other: {
            title: 'Nem jogosult, ha…',
            variant: 'no',
            items: [
                'Mezőgazdasági termelő vagy az árbevételed 50%+ mezőgazdasági',
                'Középvállalkozás vagy nagyvállalat (50+ alkalmazott)',
                'Konzorciumi formában szeretnéd beadni',
                'A fejlesztés helyszíne Budapest vagy Pest megye',
                'Az elmúlt 5 évben szabálytalansági döntéssel lezárt pályázatod volt',
            ],
        },
        note: (
            <p>
                <strong className="text-foreground">
                    Bizonytalan vagy valamelyik pontban?
                </strong>{' '}
                Ne add fel azonnal. Komplex cégstruktúra, speciális iparág,
                egyedi fejlesztési igény – 20+ évnyi tapasztalattal szinte
                minden esetre van megoldás. Hívj minket, 15 perc alatt kiderül.
            </p>
        ),
    },
    packages: {
        badge: 'Orientációs csomagok',
        title: 'Kiindulási pontok – nem korlátok.',
        lead: (
            <p>
                Három tipikus fejlesztési irányt mutatunk be. Ha valamelyik
                közel áll az igényedhez, tökéletes alap. Ha nem – akkor is
                tudunk segíteni.{' '}
                <strong className="text-foreground">
                    Mindhárom esetén a pályázatírás díját mi álljuk.
                </strong>
            </p>
        ),
        items: [
            smartOffice('Jelentkezés a pályázatra', PALYAZATIRAS_NOTE),
            shopMaster('Jelentkezés a pályázatra', PALYAZATIRAS_NOTE),
            {
                category: 'Weboldal csomag',
                name: 'ProfiWeb AI',
                sub: 'Professzionális weboldal AI chatbottal',
                tags: ['Weboldal', 'AI', 'MS 365'],
                forList: [
                    'ha professzionális weboldalt szeretnél, ügyfélszerző AI-val, chatbottal és online hirdetésekkel.',
                    'ha több érdeklődőt, több ügyfelet és mérhető növekedést szeretnél online.',
                    'ha automatizálnád az ügyfélszerzést, és a weboldalad helyetted is dolgozna.',
                ],
                parts: [
                    {
                        title: 'Hardver',
                        sub: 'ügyfél által választott',
                        items: [
                            'Irodai és adminisztrációs eszközök',
                            'A működéshez és a napi feladatokhoz szükséges háttér',
                        ],
                    },
                    {
                        title: 'Szoftver',
                        sub: 'Modern mobilra optimalizált weboldal csomag',
                        items: [
                            'SEO barát, hirdetésre optimalizált weboldal reszponzív kinézettel',
                            'Mobilon, tableten és gépen is jól működő, átlátható, ügyfélszerzést támogató felépítés',
                            'Rugalmasan bővíthető rendszer',
                        ],
                    },
                    {
                        title: 'Szolgáltatás',
                        sub: 'kialakítás, bevezetés, üzemeltetés',
                        items: [
                            'A komplett rendszer testreszabása',
                            'Folyamatok digitalizálása',
                            'Integrációk és automatizmusok kialakítása',
                        ],
                    },
                    {
                        title: 'Képzés',
                        sub: 'használat, kezelés, IKT oktatás',
                        items: [
                            'A modulok használata',
                            'Napi működés és riportok',
                            'Adatbiztonsági és információbiztonsági kultúra oktatás',
                        ],
                    },
                ],
                prices,
                note: PALYAZATIRAS_NOTE,
                cta: 'Jelentkezés a pályázatra',
            },
        ],
        custom: {
            title: 'Valami egészen más kell?',
            text: (
                <>
                    A fenti csomagok csak kiindulási pontok. Ha a te igényed nem
                    illik bele egyikbe sem –{' '}
                    <strong className="text-foreground">
                        az nem probléma, hanem kihívás, amire van megoldásunk.
                    </strong>{' '}
                    Mondd el, mit szeretnél elérni.
                </>
            ),
            cta: 'Megmondom mire van szükségem',
        },
    },
    why: {
        badge: 'Miért a Paksi Informatika',
        title: 'Nem csak kivitelezünk – gondolkodunk.',
        lead: '20+ év, valódi projektek, valódi ügyfelek. Ezért döntenek mellettünk.',
        cards: [
            {
                title: 'Minden igényre van megoldás',
                text: 'Ha az igényed kilóg a sztenderd kategóriákból, megtaláljuk a legális és szakmailag megalapozott utat.',
            },
            {
                title: '20+ év tapasztalat',
                text: 'Több mint két évtizede támogatjuk a magyarországi KKV-kat. Tudjuk, mi működik a valóságban.',
            },
            {
                title: 'Tanácsadás és megvalósítás egy kézben',
                text: 'A konzultációtól a beadáson át a megvalósításig és fenntartásig egyetlen partner.',
            },
            {
                title: 'Pályázatírás – mi álljuk a díját',
                text: 'Komplett csomag esetén a pályázatíró partnereink díját teljes egészében átvállaljuk. Neked csak az igényed kell.',
            },
            {
                title: 'Országos lefedettség, gyors reakció',
                text: 'Szervezett csapat, saját és partneri erőforrásokkal, amely gyorsan reagál és valóban elérhető.',
            },
            {
                title: 'Hosszú távú partner',
                text: 'A bevezetés után sem maradsz egyedül. A 3 éves fenntartási kötelezettséget együtt teljesítjük.',
            },
        ],
    },
    faq: {
        badge: 'Gyakori kérdések',
        title: 'Amit a legtöbben megkérdeznek',
        lead: 'Röviden összefoglaltuk a legfontosabb tudnivalókat.',
        items: [
            {
                q: 'Kell önerő a projekthez?',
                a: 'Igen, a projekt elszámolható összköltségének 10%-a önerőből szükséges. Egy 12 millió forintos támogatásnál körülbelül 1,3 millió forintos önerővel kell számolni. Konzultáció során segítünk ezt pontosan átlátni.',
            },
            {
                q: 'Csak hardvert lehet beszerezni?',
                a: 'Nem. A támogatás hardverre, szoftverre, szolgáltatásra és képzésre is fordítható. Az eszközök aránya maximum 30% lehet, tehát a többi résznek szoftver, szolgáltatás és képzés kell, hogy legyen. Éppen ezért érdemes komplex digitális fejlesztésben gondolkodni.',
            },
            {
                q: 'Mit jelent, hogy a pályázatírás díját átvállaljátok?',
                a: 'Ha a három előre összeállított csomag egyikét választod, a pályázatíró partnereink díját teljes egészében mi fizetjük ki. Neked csak az igényedet kell elmondanod – a szakmai tartalommal, dokumentációval és a beadással járó munkát mi intézzük.',
            },
            {
                q: 'Megkereshetem a Paksi Informatikát akkor is, ha még nincs végleges csomagom?',
                a: 'Igen, és ezt kifejezetten ajánljuk. Az első egyeztetés sokszor pont azért hasznos, mert segít eldönteni, hogy a három csomag közül melyik illik hozzád, vagy inkább egyedi megoldás szükséges.',
            },
            {
                q: 'Mennyi idő alatt kell megvalósítani a projektet?',
                a: 'A projekt fizikai befejezésére a megkezdéstől számított legfeljebb 24 hónap áll rendelkezésre. A végső határidő 2028. szeptember 30. Utána 3 éves fenntartási kötelezettség van – ebben is segítünk.',
            },
            {
                q: 'Segítetek a megvalósítás után is?',
                a: 'Igen. Nem csak a rendszer bevezetésében, hanem az üzemeltetésben, támogatásban és továbbfejlesztésben is számíthatsz ránk. A 3 éves fenntartási kötelezettséget együtt teljesítjük.',
            },
        ],
    },
    contact: {
        badge: 'Kezdjük el együtt',
        title: 'Ingyenes konzultáció – kötelezettség nélkül.',
        lead: 'Mondd el a vállalkozásod helyzetét, és megmutatjuk, hogyan lehet a legtöbbet kihozni a DIMOP Plusz pályázatból.',
        bullets: [
            'Segítünk kiválasztani a megfelelő csomagot vagy egyedi irányt',
            'Komplett csomag esetén a pályázatírás díját mi álljuk',
            'A megvalósítás után sem maradsz magadra',
        ],
        deadline: '2026. június 30.',
        formTitle: 'Kérj visszahívást vagy konzultációt',
        submitLabel: 'Jelentkezés a pályázatra →',
    },
    order: [
        'help',
        'banner',
        'areas',
        'process',
        'eligibility',
        'packages',
        'why',
        'faq',
        'contact',
    ],
};

/** /mali – alternative landing page variant */
export const dimopMaliContent: LandingContent = {
    hero: {
        badge: 'DIMOP Plusz 1.2.6/B-26 pályázat',
        before: 'Digitális fejlesztés ',
        highlight: 'akár 90%',
        after: ' támogatással',
        lead: (
            <p>
                A Paksi Informatika 20+ éves tapasztalatával segítünk, hogy a
                pályázati keretből ne csak eszközbeszerzés legyen, hanem egy
                valóban hatékony, hosszú távon működő digitális fejlesztés.
            </p>
        ),
        bullets: [
            '3–12 millió Ft támogatás',
            'Hardver + szoftver + szolgáltatás + képzés',
            'Tervezéstől a megvalósításig',
        ],
        buttons: [
            { label: 'Kérek ingyenes konzultációt', href: '#kapcsolat' },
            {
                label: 'Megnézem a csomagokat',
                href: '#csomagok',
                variant: 'outline',
            },
        ],
        stats: [
            {
                value: '3–12 M Ft',
                label: 'vissza nem térítendő támogatás – akár 4 részletben előre lehívható',
                gold: true,
            },
            { value: '90%', label: 'támogatási intenzitás', gold: true },
        ],
        note: (
            <>
                📅 <strong className="text-foreground">Benyújtás:</strong> 2026.
                március 31. – június 30.
            </>
        ),
    },
    trust: [
        {
            title: '20+ év',
            text: 'informatikai és üzleti tapasztalat vállalkozások támogatásában',
        },
        {
            title: '3–12 M Ft',
            text: 'elérhető támogatási keret digitális fejlesztésekre',
        },
        {
            title: 'Akár 90%',
            text: 'támogatási intenzitás a megfelelő feltételek mellett',
        },
        {
            title: 'Komplett segítség',
            text: 'tervezés, szakmai tartalom, bevezetés, üzemeltetés',
        },
    ],
    help: {
        badge: 'Hogyan segítünk?',
        title: 'Nem csak pályázatban gondolkodunk, hanem működő megoldásban',
        lead: 'Segítünk a szakmai tartalom összeállításában, a megfelelő digitális fejlesztési irány kiválasztásában, és abban, hogy a projekt végül tényleg használható, üzletileg is értékes eredményt hozzon a cégednek.',
        steps: [
            { icon: '🧭', title: 'Ingyenes konzultáció' },
            { icon: '🛠️', title: 'Szakmai tartalom összeállítása' },
            { icon: '🚀', title: 'Megvalósítás és támogatás' },
        ],
    },
    areas: {
        badge: 'Felhasználható területek',
        title: 'Mire fordítható a támogatás?',
        lead: 'Eszközökre, szoftverekre, szolgáltatásokra és képzésre egyaránt – nem csupán beszerzésre, hanem valódi fejlesztésre.',
        cards: [
            {
                icon: '💻',
                title: 'Eszközök',
                items: [
                    'Laptop, asztali számítógép',
                    'Okostelefon, tablet',
                    'Monitor, perifériák',
                    'Multifunkciós nyomtató',
                    'Hálózati eszközök',
                ],
            },
            {
                icon: '⚙️',
                title: 'Szoftverek',
                items: [
                    'Irodai és felhő alapú megoldások',
                    'Videókonferencia és csapatmunka rendszerek',
                    'Biztonsági szoftverek',
                    'CRM és ügyviteli rendszerek',
                    'AI asszisztensek és automatizmusok',
                ],
            },
            {
                icon: '🛠️',
                title: 'Szolgáltatások',
                items: [
                    'IT szakértői támogatás',
                    'Rendszer bevezetés és üzemeltetés',
                    'Információbiztonság',
                    'GDPR, IBSZ kidolgozás',
                    'Weboldal és webshop fejlesztés',
                ],
            },
            {
                icon: '🎓',
                title: 'Képzés',
                items: [
                    'IT alapképzések',
                    'Digitális készségfejlesztés',
                    'Kiberbiztonsági tréning',
                    'AI és hatékonysági képzés',
                    'Szoftverhasználati oktatás',
                ],
            },
        ],
    },
    packages: {
        badge: 'Ajánlataink',
        title: 'Válasszon csomagot',
        lead: 'Három előre összeállított csomag, amelyek a leggyakoribb vállalkozói igényeket fedik le. Ha ettől eltérő fejlesztésben gondolkodsz, személyre szabott megoldást is összeállítunk.',
        items: [
            smartOffice('Érdekel ez a csomag'),
            shopMaster('Érdekel ez a csomag'),
            {
                category: 'Moduláris vállalatirányítás',
                name: 'ERP CRM AI',
                sub: 'Összetettebb működésű, növekedésben lévő vállalkozásoknak',
                tags: ['ERP', 'CRM', 'Riportok és automatizálás'],
                forList: [
                    'több folyamatot szeretnél egy rendszerben átlátni',
                    'fontos a pénzügy, partnerkezelés, készlet és riportolás összekapcsolása',
                    'skálázható, moduláris rendszert keresel',
                ],
                parts: [
                    {
                        title: 'Hardver',
                        sub: 'ügyfél által választott',
                        items: [
                            'Irodai és adminisztrációs eszközök',
                            'ERP rendszer működéséhez szükséges háttér',
                        ],
                    },
                    {
                        title: 'Szoftver',
                        sub: 'moduláris ERP rendszer',
                        items: [
                            'Készlet, pénzügy, partnerkezelés',
                            'Számlázás és riportok',
                            'Moduláris bővíthetőség, csak a szükséges funkciókkal',
                        ],
                    },
                    {
                        title: 'Szolgáltatás',
                        sub: 'kialakítás, bevezetés, üzemeltetés',
                        items: [
                            'ERP rendszer testreszabása',
                            'Folyamatok digitalizálása',
                            'Integrációk és automatizmusok kialakítása',
                        ],
                    },
                    {
                        title: 'Képzés',
                        sub: 'használat, kezelés, IKT oktatás',
                        items: [
                            'ERP modulok használata',
                            'Napi működés és riportok',
                            'Vezetői döntéstámogatás a gyakorlatban',
                        ],
                    },
                ],
                prices,
                cta: 'Érdekel ez a csomag',
            },
        ],
        custom: {
            title: '💡 Valami másra gondoltál?',
            text: 'Ha a fejlesztési célod nem illik pontosan a fenti csomagokba, alakítsuk ki együtt a vállalkozásodra szabott megoldást.',
            cta: 'Kérek ingyenes konzultációt',
        },
    },
    why: {
        badge: 'Miért a Paksi Informatika?',
        title: 'Nem csak kivitelezünk – gondolkodunk és tervezünk',
        lead: '20+ éves tapasztalat, valódi tanácsadás és hosszú távú partneri szemlélet – ezért dolgoznak velünk vállalkozások országszerte.',
        cards: [
            {
                title: 'Nincs lehetetlen fejlesztési cél',
                text: 'Ha az igényed kilóg a sztenderd kategóriákból, megtaláljuk a szakmailag és pályázatilag is működő utat.',
            },
            {
                title: '20+ év tapasztalat',
                text: 'Több mint két évtizede támogatjuk a magyar kis- és középvállalkozások digitalizációját.',
            },
            {
                title: 'Tanácsadás és megvalósítás egy kézben',
                text: 'A pályázat szakmai tartalmától a rendszerbevezetésig végig melletted vagyunk.',
            },
            {
                title: 'Gyors reakció, országos lefedettség',
                text: 'Szervezett csapattal, partneri háttérrel és üzleti szemlélettel segítünk a megvalósításban.',
            },
            {
                title: 'A keret maximális kihasználása',
                text: 'Célunk, hogy a rendelkezésre álló támogatásból a lehető legtöbb üzleti érték szülessen.',
            },
            {
                title: 'Hosszú távú partner',
                text: 'A bevezetés után sem engedjük el a kezed: üzemeltetésben és továbbfejlesztésben is számíthatsz ránk.',
            },
        ],
    },
    eligibility: {
        badge: 'Jogosultság',
        title: 'Neked szól ez a pályázat?',
        lead: 'Gyorsan ellenőrizd, hogy a vállalkozásod jellemzően belefér-e a célcsoportba.',
        yes: {
            title: 'Jellemzően jogosult vagy, ha...',
            items: [
                'mikro- vagy kisvállalkozást üzemeltetsz (jellemzően max. 50 fő)',
                'van legalább 1 lezárt üzleti éved',
                'a fejlesztést magyarországi telephelyen valósítod meg',
                'kevésbé fejlett régióban működsz (például Dél-Dunántúl)',
                'a vállalkozás digitális fejlettsége jelenleg alacsonyabb szinten van',
            ],
        },
        other: {
            title: 'Nem vagy biztos benne?',
            variant: 'unsure',
            items: [
                'nem egyértelmű a vállalkozásod méretkategóriája',
                'speciális iparágban működsz',
                'egyedi fejlesztési igényed van',
                'több telephellyel vagy összetett cégstruktúrával dolgozol',
            ],
        },
        note: (
            <p>
                <strong className="text-foreground">
                    Ne zárd ki magad túl korán.
                </strong>{' '}
                Egy rövid egyeztetés során gyorsan át tudjuk nézni, mennyire
                illeszkedik a vállalkozásod a pályázat feltételeihez.
            </p>
        ),
    },
    process: {
        badge: 'Hogyan működik?',
        title: 'A pályázattól a megvalósításig',
        lead: 'Egyszerű, átlátható folyamat – végig melletted vagyunk.',
        steps: [
            {
                title: 'Konzultáció',
                text: 'Felmérjük a vállalkozás helyzetét, céljait és a jogosultságot.',
            },
            {
                title: 'Tervezés',
                text: 'Összerakjuk a szakmai tartalmat és a megfelelő digitális megoldást.',
            },
            {
                title: 'Előkészítés és beadás',
                text: 'Segítünk a projekt szakmai oldalának előkészítésében és a beadás támogatásában.',
            },
            {
                title: 'Megvalósítás és üzemeltetés',
                text: 'Leszállítjuk, bevezetjük és a későbbiekben is támogatjuk a működést.',
            },
        ],
    },
    faq: {
        badge: 'Gyakori kérdések',
        title: 'Amit a legtöbben megkérdeznek',
        lead: 'Röviden összefoglaltuk a legfontosabb tudnivalókat, hogy gyorsabban átlásd a lehetőségeket.',
        items: [
            {
                q: 'Kell önerő a projekthez?',
                a: 'Igen, jellemzően szükség lehet önerőre is, de ennek mértéke a támogatási intenzitástól és az egyedi projekttől függ. Konzultáció során segítünk ezt reálisan átlátni.',
            },
            {
                q: 'Csak hardvert lehet beszerezni?',
                a: 'Nem. A támogatás hardverre, szoftverre, szolgáltatásra és képzésre is fordítható. Ezért érdemes nem pusztán eszközben, hanem komplett digitális fejlesztésben gondolkodni.',
            },
            {
                q: 'Akkor is megkereshetlek titeket, ha még nincs végleges csomagom?',
                a: 'Igen. Sok esetben pont az első egyeztetés segít eldönteni, hogy a három előre összeállított csomag közül melyik illik hozzád, vagy inkább egyedi megoldás szükséges.',
            },
            {
                q: 'Segítetek a megvalósítás után is?',
                a: 'Igen. Nem csak a rendszer bevezetésében, hanem az üzemeltetésben, támogatásban és továbbfejlesztésben is számíthatsz ránk.',
            },
            {
                q: 'Mi történik az első konzultáción?',
                a: 'Átnézzük a vállalkozásod helyzetét, a fejlesztési célokat, a digitális érettséget és azt, hogy milyen projekt lehet reálisan jó irány számodra. Ez nem kötelez semmire, viszont sokat segít a tisztánlátásban.',
            },
        ],
    },
    contact: {
        badge: 'Ingyenes konzultáció – kötelezettség nélkül',
        title: 'Kezdjük el együtt!',
        lead: 'Mondd el a vállalkozásod helyzetét, és megmutatjuk, hogyan tudunk segíteni a DIMOP Plusz pályázat szakmai előkészítésében és a digitális fejlesztési irány kiválasztásában.',
        bullets: [
            'segítünk kiválasztani a megfelelő csomagot vagy egyedi irányt',
            'érthetően elmondjuk, milyen digitális fejlesztésben érdemes gondolkodni',
            'a megvalósítás után sem maradsz magadra',
        ],
        formTitle: 'Kérj visszahívást vagy konzultációt',
        formLead:
            'Töltsd ki az űrlapot, és rövid időn belül felvesszük veled a kapcsolatot.',
        submitLabel: 'Lépjen velünk kapcsolatba!',
        simpleForm: true,
    },
    partners: [
        { src: '/brand/dell.jpg', alt: 'Dell authorized partner' },
        { src: '/brand/microsoft.png', alt: 'Microsoft partner' },
    ],
    order: [
        'trust',
        'help',
        'areas',
        'packages',
        'why',
        'eligibility',
        'process',
        'faq',
        'contact',
        'partners',
    ],
};
