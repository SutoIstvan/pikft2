import {
    AppWindow,
    Bell,
    Bug,
    ChartColumn,
    ClipboardCheck,
    Cloud,
    CloudDownload,
    CloudUpload,
    Code,
    Cog,
    Cpu,
    Database,
    EthernetPort,
    Expand,
    Eye,
    FileCode,
    FileSignature,
    Fingerprint,
    Headset,
    History,
    IdCard,
    KeyRound,
    Laptop,
    LayoutTemplate,
    LockOpen,
    Maximize,
    MonitorCheck,
    Network,
    Palette,
    Play,
    Puzzle,
    RadioTower,
    Ruler,
    ScrollText,
    Shield,
    ShieldCheck,
    ShieldHalf,
    Smartphone,
    SquarePen,
    SquarePlus,
    Terminal,
    Video,
    Workflow,
    Wrench,
} from 'lucide-react';
import type { ComponentType } from 'react';

export type ServiceFeature = {
    icon: ComponentType<{ className?: string }>;
    title: string;
    description: string;
};

export type ServiceSection = {
    title: string;
    description: string;
    features: ServiceFeature[];
};

export type ServicePage = {
    slug: string;
    metaTitle: string;
    metaDescription: string;
    hero: {
        highlight: string;
        title: string;
        description: string;
        image: string;
        imageAlt: string;
    };
    cta?: { label: string; href: string; description?: string };
    sections: ServiceSection[];
    whyUs?: { title: string; description: string };
};

export const services: Record<string, ServicePage> = {
    'server-maintenance': {
        slug: 'server-maintenance',
        metaTitle: 'Szerver üzemeltetés',
        metaDescription:
            'Szerverek és munkaállomások tervezése, üzemeltetése, karbantartása, távfelügyelet, adatmentés és open source megoldások.',
        hero: {
            highlight: 'Szerver üzemeltetés',
            title: ' - Megbízhatóság és stabilitás.',
            description:
                'Célunk, hogy ügyfeleink számára megbízható, hatékony IT infrastruktúrát biztosítsunk, amely támogatja mindennapi működésüket. Szolgáltatásaink között szerepel a szerverek és IT rendszerek tervezése, üzemeltetése, karbantartása, valamint nyílt forráskódú megoldások, automatizálás és webfejlesztés.',
            image: '/images/services/server.png',
            imageAlt: 'Szerver üzemeltetés - Paksi Informatika',
        },
        sections: [
            {
                title: 'Szerverek és munkaállomások tervezése, beszerzése és beüzemelése',
                description:
                    'Egy jól megtervezett és megbízható IT infrastruktúra alapvető a stabil üzleti működéshez. Innovatív megoldásainkkal biztosítjuk, hogy rendszereid mindig hatékonyan és biztonságosan működjenek. Az alábbi szolgáltatásokat kínáljuk:',
                features: [
                    {
                        icon: Cog,
                        title: 'Infrastruktúra tervezése',
                        description:
                            'Megtervezzük a vállalkozásod igényeinek legjobban megfelelő szerverarchitektúrát és klienshálózatot, legyen szó fizikai vagy virtuális környezetekről.',
                    },
                    {
                        icon: Cpu,
                        title: 'Hardver beszerzés és telepítés',
                        description:
                            'Gondoskodunk a megfelelő szerverek, munkaállomások, tárolók, hálózati eszközök és egyéb IT komponensek beszerzéséről és beüzemeléséről.',
                    },
                    {
                        icon: Code,
                        title: 'Szoftverek telepítése és konfigurálása',
                        description:
                            'A szerverek és munkaállomások szoftveres konfigurációja biztosítja az optimális teljesítményt és a biztonságos működést.',
                    },
                ],
            },
            {
                title: 'Üzemeltetés, karbantartás és távfelügyelet',
                description:
                    'A rendszeres üzemeltetés és karbantartás elengedhetetlen az IT rendszerek zavartalan működéséhez, legyen szó szerverekről vagy kliensekről. Szolgáltatásaink közé tartozik:',
                features: [
                    {
                        icon: History,
                        title: 'Rendszeres felügyelet',
                        description:
                            'Folyamatosan monitorozzuk a szerverek és munkaállomások állapotát, azonnal reagálva az esetleges hibákra és problémákra.',
                    },
                    {
                        icon: SquarePen,
                        title: 'Szoftverfrissítések és javítások',
                        description:
                            'Biztosítjuk a legfrissebb szoftverfrissítéseket és biztonsági javításokat a rendszerek védelme érdekében.',
                    },
                    {
                        icon: Headset,
                        title: 'Hibajavítás és támogatás',
                        description:
                            'Ha bármi probléma merül fel, gyors és hatékony megoldásokat kínálunk.',
                    },
                    {
                        icon: Laptop,
                        title: 'Távfelügyelet',
                        description:
                            'Munkaállomások és szerverek távoli monitorozása és felügyelete biztosítja a gyors hibajavítást és minimalizálja a leállásokat.',
                    },
                ],
            },
            {
                title: 'Open Source megoldások',
                description:
                    'Az open source rendszerek egyre nagyobb teret hódítanak a vállalati IT környezetben, mivel költséghatékonyak és nagy rugalmasságot biztosítanak. Cégünk számos nyílt forráskódú platformot és szoftvert integrál, mint például:',
                features: [
                    {
                        icon: Terminal,
                        title: 'Linux szerverek',
                        description:
                            'Biztonságos és költséghatékony megoldások mind fizikai, mind virtuális környezetekben.',
                    },
                    {
                        icon: CloudDownload,
                        title: 'Nyílt forráskódú alkalmazások',
                        description:
                            'Olyan szoftverek telepítése és üzemeltetése, mint pl. a Nextcloud, az OpenVPN vagy a pfSense tűzfal, amelyek segítenek költséghatékonyan fenntartani az IT rendszereket.',
                    },
                ],
            },
            {
                title: 'Automatizálás és hatékonyság növelés',
                description:
                    'Az IT rendszerek automatizálása jelentős mértékben hozzájárulhat az erőforrások hatékonyabb felhasználásához és a költségek csökkentéséhez. Az alábbiakat kínáljuk:',
                features: [
                    {
                        icon: Wrench,
                        title: 'Automatizált frissítések és karbantartási feladatok',
                        description:
                            'Rendszerek automatikus frissítése és rendszeres karbantartási feladatok végrehajtása minimális leállással.',
                    },
                    {
                        icon: ScrollText,
                        title: 'Skriptalapú automatizálás',
                        description:
                            'Egyedi szkriptek fejlesztése és telepítése a napi rutinfolyamatok, mint például adatmentések és jelentéskészítés automatizálására.',
                    },
                ],
            },
            {
                title: 'Adatmentés és helyreállítás',
                description:
                    'Az adatok védelme és a rendszeres adatmentés elengedhetetlen része a biztonságos üzemeltetésnek. Az alábbi megoldásokat kínáljuk:',
                features: [
                    {
                        icon: ShieldHalf,
                        title: 'Biztonságos adatmentési stratégiák kialakítása',
                        description:
                            'A legjobb gyakorlatokon alapuló adatmentési megoldások kidolgozása, amelyek védenek a hardverhibák és emberi hibák ellen is.',
                    },
                    {
                        icon: Cloud,
                        title: 'Helyi és felhőalapú mentési megoldások',
                        description:
                            'Az ügyfél igényeinek megfelelően helyi és/vagy felhőalapú adatmentési megoldásokat biztosítunk.',
                    },
                    {
                        icon: Database,
                        title: 'Adat-helyreállítási megoldások',
                        description:
                            'Hiba esetén gyors és megbízható helyreállítási szolgáltatásokat kínálunk.',
                    },
                ],
            },
        ],
        whyUs: {
            title: 'Miért válasszon minket?',
            description:
                'A Paksi Informatika elkötelezett a professzionális, megbízható és költséghatékony IT üzemeltetési megoldások iránt. Csapatunk szaktudása és tapasztalata biztosítja, hogy a vállalkozásod IT infrastruktúrája – legyen szó szerverekről, munkaállomásokról, vagy webalkalmazásokról – mindig optimálisan működjön, így te az üzletre koncentrálhatsz.',
        },
    },

    'network-infrastructure': {
        slug: 'network-infrastructure',
        metaTitle: 'Gyengeáramú hálózatok',
        metaDescription:
            'Gyengeáramú hálózatok tervezése, kivitelezése, karbantartása, IP kamerarendszerek és beléptető rendszerek integrációja.',
        hero: {
            highlight: 'Gyengeáramú hálózatok',
            title: ' - Precíz tervezés és kivitelezés',
            description:
                'Széleskörű tapasztalatunkkal és szakértelmünkkel biztosítjuk, hogy a vállalkozások számára kiépített rendszerek stabilak, biztonságosak és könnyen bővíthetők legyenek. Legyen szó irodai hálózatról, biztonsági rendszerről vagy beléptető rendszerekről, mi garantáljuk, hogy a megoldásaink hosszú távon fenntarthatóak és megbízhatóak.',
            image: '/images/services/gyengearam.png',
            imageAlt: 'Gyengeáramú hálózatok - Paksi Informatika',
        },
        sections: [
            {
                title: 'Gyengeáramú hálózatok tervezése',
                description:
                    'A jól megtervezett gyengeáramú hálózat kritikus fontosságú a modern vállalati infrastruktúrában. Minden projektünk az alábbiakra összpontosít:',
                features: [
                    {
                        icon: Network,
                        title: 'Hálózati igények felmérése',
                        description:
                            'Minden egyes ügyfél esetében pontosan meghatározzuk a vállalkozás specifikus hálózati igényeit, figyelembe véve a biztonsági és adatátviteli követelményeket.',
                    },
                    {
                        icon: Workflow,
                        title: 'Egyedi hálózati tervek készítése',
                        description:
                            'Az ügyfél környezetéhez igazítva, egyedi megoldásokat dolgozunk ki, amelyek biztosítják a gyors és stabil kapcsolatot, legyen szó LAN, WLAN vagy egyéb hálózati megoldásokról.',
                    },
                    {
                        icon: ChartColumn,
                        title: 'Skálázhatóság',
                        description:
                            'A tervezett hálózatok bővíthetőek, hogy hosszú távon is megfeleljenek a növekedés követelményeinek.',
                    },
                ],
            },
            {
                title: 'Hálózatépítés és kivitelezés',
                description:
                    'A tervezés után következik a kivitelezés, ahol tapasztalt szakembereink gondoskodnak a hálózati eszközök szakszerű telepítéséről és beüzemeléséről:',
                features: [
                    {
                        icon: EthernetPort,
                        title: 'Kábelezés és telepítés',
                        description:
                            'Magas minőségű kábeleket és hálózati eszközöket használunk, hogy biztosítsuk a tartós és megbízható kapcsolatot.',
                    },
                    {
                        icon: Cog,
                        title: 'Eszközök konfigurálása',
                        description:
                            'A hálózati eszközök, például switchek, routerek és tűzfalak telepítése és konfigurálása során maximális figyelmet fordítunk a biztonságra és az optimalizált teljesítményre.',
                    },
                    {
                        icon: FileSignature,
                        title: 'Tesztelés és átadás',
                        description:
                            'A hálózat kiépítése után teljes körű tesztelést végzünk, hogy megbizonyosodjunk a hibátlan működésről.',
                    },
                ],
            },
            {
                title: 'Hálózatok karbantartása és felügyelete',
                description:
                    'A telepített hálózatok folyamatos karbantartása és felügyelete elengedhetetlen a megbízható működés érdekében. Szolgáltatásaink közé tartozik:',
                features: [
                    {
                        icon: ClipboardCheck,
                        title: 'Rendszeres ellenőrzések és hibamegelőzés',
                        description:
                            'Proaktív karbantartás, amely minimalizálja az esetleges meghibásodások esélyét.',
                    },
                    {
                        icon: Bug,
                        title: 'Hibaelhárítás',
                        description:
                            'Gyorsan és hatékonyan orvosoljuk a hálózati hibákat, biztosítva a zökkenőmentes működést.',
                    },
                    {
                        icon: MonitorCheck,
                        title: 'Távfelügyelet',
                        description:
                            'Modern távfelügyeleti megoldásainkkal folyamatosan monitorozzuk a hálózat teljesítményét és azonnal reagálunk, ha problémát észlelünk.',
                    },
                ],
            },
            {
                title: 'IP Kamerarendszerek és Beléptető rendszerek integrációja',
                description:
                    'A gyengeáramú hálózatok részeként kiemelt figyelmet fordítunk az IP kamerarendszerek és beléptető rendszerek integrálására is:',
                features: [
                    {
                        icon: Video,
                        title: 'IP Kamerarendszerek telepítése',
                        description:
                            'Komplett IP alapú kamerarendszerek kiépítése és integrálása a vállalati hálózattal, távfelügyeleti lehetőségekkel.',
                    },
                    {
                        icon: Fingerprint,
                        title: 'Beléptető rendszerek telepítése',
                        description:
                            'Elektronikus beléptető rendszerek (pl. RFID, biometrikus rendszerek) tervezése és telepítése, amelyek teljes mértékben integrálódnak a hálózati infrastruktúrába.',
                    },
                ],
            },
        ],
    },

    'access-control-systems': {
        slug: 'access-control-systems',
        metaTitle: 'Beléptető rendszerek',
        metaDescription:
            'Beléptető rendszerek tervezése, telepítése és karbantartása: RFID, biometrikus, PIN kódos és többfaktoros megoldások.',
        hero: {
            highlight: 'Biztonságos',
            title: ' hozzáférés és intelligens megoldások.',
            description:
                'A Paksi Informatika a legmodernebb beléptető rendszerek telepítésében és karbantartásában nyújt teljes körű megoldásokat. Beléptető rendszereink nemcsak növelik a biztonságot, hanem segítenek az adatok gyűjtésében és a hatékonyabb üzleti folyamatok kialakításában is.',
            image: '/images/services/beleptetorendszerek.png',
            imageAlt: 'Beléptető rendszerek - Paksi Informatika',
        },
        sections: [
            {
                title: 'Beléptető rendszerek tervezése',
                description:
                    'Cégünk átfogó beléptető rendszer tervezési szolgáltatásokat kínál, amelyek az ügyfél specifikus igényeire szabott megoldásokat nyújtanak. Minden rendszerünket az alábbi alapelvek szerint tervezzük:',
                features: [
                    {
                        icon: Shield,
                        title: 'Biztonsági követelmények felmérése',
                        description:
                            'Az ügyfél igényeinek pontos megértése, amely alapján kidolgozzuk a megfelelő beléptetési megoldásokat.',
                    },
                    {
                        icon: Cog,
                        title: 'Integráció meglévő rendszerekkel',
                        description:
                            'Beléptető rendszereink zökkenőmentesen integrálhatók a már meglévő IT infrastruktúrával, hálózatokkal és biztonsági rendszerekkel, például kamerarendszerekkel.',
                    },
                    {
                        icon: Maximize,
                        title: 'Rugalmasság és skálázhatóság',
                        description:
                            'Olyan megoldásokat kínálunk, amelyek a vállalkozás növekedésével bővíthetők és átalakíthatók.',
                    },
                ],
            },
            {
                title: 'Technológiai megoldásaink',
                description:
                    'Széles körű technológiai megoldásokat kínálunk, amelyek megfelelnek a legkülönbözőbb biztonsági kihívásoknak:',
                features: [
                    {
                        icon: IdCard,
                        title: 'RFID kártyás rendszerek',
                        description:
                            'Érintésmentes, gyors és kényelmes beléptetési megoldások, amelyek könnyen kezelhetők és felügyelhetők.',
                    },
                    {
                        icon: Fingerprint,
                        title: 'Biometrikus rendszerek',
                        description:
                            'Ujjlenyomat, arcfelismerés vagy retinaalapú beléptetés, amely maximális biztonságot nyújt, és kizárja a kártyák elvesztéséből vagy másolásából adódó kockázatokat.',
                    },
                    {
                        icon: KeyRound,
                        title: 'PIN kódos rendszerek',
                        description:
                            'Egyszerű és hatékony megoldások olyan helyszíneken, ahol többféle beléptetési módszer integrálása szükséges.',
                    },
                    {
                        icon: LockOpen,
                        title: 'Többfaktoros hitelesítés',
                        description:
                            'Magas biztonságot igénylő helyszíneken kombinált beléptetési megoldásokat is biztosítunk (például biometrikus azonosítás + PIN kód).',
                    },
                ],
            },
            {
                title: 'Rendszerek telepítése és üzembe helyezése',
                description:
                    'A beléptető rendszerek telepítése során maximális figyelmet fordítunk a gyors és zökkenőmentes kivitelezésre:',
                features: [
                    {
                        icon: Cpu,
                        title: 'Hardver telepítés',
                        description:
                            'Kártyaolvasók, biometrikus érzékelők, ajtózárak, és egyéb beléptető eszközök professzionális telepítése és konfigurálása.',
                    },
                    {
                        icon: AppWindow,
                        title: 'Szoftver integráció',
                        description:
                            'A beléptető rendszerek felügyeleti szoftvereinek telepítése és beállítása, amelyek lehetővé teszik a belépési naplók és hozzáférési jogosultságok könnyű kezelését.',
                    },
                    {
                        icon: ClipboardCheck,
                        title: 'Rendszeres tesztelés',
                        description:
                            'A telepítés után alapos tesztelést végzünk, hogy biztosítsuk a rendszer hibátlan működését, és megfeleljen az összes biztonsági követelménynek.',
                    },
                ],
            },
            {
                title: 'Távfelügyelet és karbantartás',
                description:
                    'A rendszer folyamatos felügyelete és karbantartása kulcsfontosságú a beléptető rendszer hosszú távú megbízhatósága érdekében:',
                features: [
                    {
                        icon: Laptop,
                        title: 'Távoli hozzáférés és felügyelet',
                        description:
                            'Olyan rendszereket telepítünk, amelyek lehetővé teszik a beléptető rendszer távfelügyeletét és menedzselését, biztosítva a rugalmas felhasználást és a gyors beavatkozást.',
                    },
                    {
                        icon: Cog,
                        title: 'Rendszeres karbantartás',
                        description:
                            'Preventív karbantartási szolgáltatásainkkal biztosítjuk, hogy a beléptető rendszer mindig kifogástalanul működjön.',
                    },
                    {
                        icon: Headset,
                        title: 'Gyors hibaelhárítás',
                        description:
                            'Ha bármi probléma merül fel, csapatunk azonnali hibaelhárítást biztosít, minimális leállási idővel.',
                    },
                ],
            },
            {
                title: 'Integrált megoldások a biztonság növelése érdekében',
                description:
                    'Beléptető rendszereinket könnyedén integráljuk más biztonsági megoldásokkal, mint például:',
                features: [
                    {
                        icon: Video,
                        title: 'IP kamerarendszerek',
                        description:
                            'A belépési pontokat megfigyelő kamerarendszerek telepítése és összekapcsolása a beléptető rendszerrel, amely további biztonságot nyújt.',
                    },
                    {
                        icon: Bell,
                        title: 'Riasztórendszerek',
                        description:
                            'A beléptető rendszer és a riasztórendszer együttes működtetése, amely értesítést küld minden jogosulatlan hozzáférési kísérletről.',
                    },
                ],
            },
        ],
        whyUs: {
            title: 'Miért válasszon minket?',
            description:
                'A Paksi Informatika professzionális beléptető rendszerei minden biztonsági igényre megoldást kínálnak, legyen szó kis irodákról, gyárakról vagy nagyvállalatokról. Innovatív technológiai megoldásaink és rugalmasan testre szabható rendszereink garantálják a vállalkozásod biztonságát és hatékonyságát.',
        },
    },

    'surveillance-systems': {
        slug: 'surveillance-systems',
        metaTitle: 'Videómegfigyelő rendszerek',
        metaDescription:
            'IP alapú videómegfigyelő rendszerek tervezése, telepítése, távfelügyelete és karbantartása.',
        hero: {
            highlight: 'Videómegfigyelő',
            title: ' rendszerek – Teljeskörű biztonsági megoldások',
            description:
                'A Paksi Informatika megbízható és korszerű videómegfigyelő rendszereket kínál, amelyek biztosítják vállalkozása és ingatlanja teljes körű védelmét. A modern IP alapú kamerarendszerek lehetővé teszik a távfelügyeletet, a biztonságos adatmentést, valamint a valós idejű megfigyelést. Szolgáltatásaink lefedik a rendszer tervezésétől kezdve a telepítésen át a karbantartásig minden szükséges lépést.',
            image: '/images/services/video.png',
            imageAlt: 'Videómegfigyelő rendszerek - Paksi Informatika',
        },
        sections: [
            {
                title: 'Videómegfigyelő rendszerek tervezése',
                description:
                    'A hatékony videómegfigyelés alapja a precízen megtervezett rendszer. Minden projektünket az ügyfél igényeihez szabjuk, figyelembe véve a következőket:',
                features: [
                    {
                        icon: Ruler,
                        title: 'Helyszíni felmérés és igények meghatározása',
                        description:
                            'Részletes felmérést végzünk a területről, hogy az optimális kamerapozíciókat és megfigyelési területeket meghatározhassuk.',
                    },
                    {
                        icon: Video,
                        title: 'Kamera típusok kiválasztása',
                        description:
                            'Az ügyfél specifikus igényei alapján segítünk kiválasztani a legmegfelelőbb kameratípusokat (pl. dome, bullet, PTZ kamerák).',
                    },
                    {
                        icon: ChartColumn,
                        title: 'Skálázhatóság',
                        description:
                            'A rendszereink tervezésénél figyelembe vesszük a későbbi bővítés lehetőségét, így hosszú távon is jól szolgálják a növekvő igényeket.',
                    },
                ],
            },
            {
                title: 'Telepítés és üzembe helyezés',
                description:
                    'A videómegfigyelő rendszerek telepítését magasan képzett szakembereink végzik, akik garantálják a rendszer megfelelő működését:',
                features: [
                    {
                        icon: Video,
                        title: 'Kamera telepítés',
                        description:
                            'Professzionálisan telepítjük az IP kamerákat, figyelembe véve a legjobb látószöget és pozíciót a maximális lefedettség érdekében.',
                    },
                    {
                        icon: RadioTower,
                        title: 'Hálózati integráció',
                        description:
                            'A kamerarendszert teljes mértékben integráljuk a meglévő IT infrastruktúrába, biztosítva a gyors és stabil adatátvitelt.',
                    },
                    {
                        icon: Cog,
                        title: 'Rögzítőeszközök konfigurálása',
                        description:
                            'Az adatmentést és a folyamatos felvételt biztosító NVR/DVR rögzítők beállítása, hogy az adatok biztonságban legyenek, és könnyen visszakereshetőek legyenek.',
                    },
                ],
            },
            {
                title: 'Távfelügyelet és mobil hozzáférés',
                description:
                    'A modern videómegfigyelő rendszerek lehetővé teszik a távfelügyeletet, amely bármikor és bárhonnan hozzáférést biztosít a kameraképekhez:',
                features: [
                    {
                        icon: Eye,
                        title: 'Valós idejű megfigyelés',
                        description:
                            'Lehetőség van a kamerák valós idejű képeinek megtekintésére akár okostelefonon, táblagépen vagy számítógépen keresztül, így mindig szemmel tarthatja a létesítményét.',
                    },
                    {
                        icon: Play,
                        title: 'Felvétel visszanézés',
                        description:
                            'Az IP alapú rendszerek lehetővé teszik, hogy a felvett anyagokat könnyen visszakereshessük, rugalmas szűrési lehetőségekkel, mint például időpont vagy események alapján.',
                    },
                    {
                        icon: Bell,
                        title: 'Riasztási értesítések',
                        description:
                            'A rendszer automatikusan értesítést küld, ha rendellenes mozgást érzékel, így azonnal beavatkozhat szükség esetén.',
                    },
                ],
            },
            {
                title: 'Rendszerkarbantartás és üzemeltetés',
                description:
                    'A videómegfigyelő rendszerek hatékony és hosszú távú működéséhez rendszeres karbantartás szükséges:',
                features: [
                    {
                        icon: ClipboardCheck,
                        title: 'Rendszeres ellenőrzések',
                        description:
                            'Proaktívan ellenőrizzük a rendszer állapotát, hogy megelőzzük az esetleges meghibásodásokat.',
                    },
                    {
                        icon: CloudUpload,
                        title: 'Szoftverfrissítések',
                        description:
                            'Gondoskodunk a kamerarendszer szoftvereinek és rögzítő eszközeinek naprakészen tartásáról, ezzel biztosítva a rendszer biztonságát és stabil működését.',
                    },
                    {
                        icon: Headset,
                        title: 'Gyors hibaelhárítás',
                        description:
                            'Amennyiben probléma merül fel, gyorsan és hatékonyan elhárítjuk a hibákat, hogy minimális leállással biztosítsuk a rendszer működését.',
                    },
                ],
            },
            {
                title: 'IP Kamerarendszerek előnyei',
                description:
                    'Az IP alapú videómegfigyelő rendszerek számos előnnyel rendelkeznek, amelyek javítják a biztonságot és a hatékonyságot:',
                features: [
                    {
                        icon: Expand,
                        title: 'Magas felbontású képek',
                        description:
                            'A HD és akár 4K felbontású kamerák éles, részletgazdag képeket biztosítanak, így könnyen azonosíthatók a részletek.',
                    },
                    {
                        icon: Smartphone,
                        title: 'Távfelügyelet és rugalmas hozzáférés',
                        description:
                            'Bárhonnan hozzáférhet a kamerarendszerhez, így az üzleti folyamatok folyamatosan ellenőrizhetők.',
                    },
                    {
                        icon: SquarePlus,
                        title: 'Könnyű bővíthetőség',
                        description:
                            'Az IP kamerarendszerek könnyen bővíthetők további kamerákkal vagy rögzítési kapacitással, így mindig igazodnak a vállalkozásod igényeihez.',
                    },
                    {
                        icon: Puzzle,
                        title: 'Integráció más biztonsági rendszerekkel',
                        description:
                            'A videómegfigyelő rendszerek könnyedén összekapcsolhatók más biztonsági megoldásokkal, mint például beléptető vagy riasztórendszerekkel.',
                    },
                ],
            },
        ],
        whyUs: {
            title: 'Miért válasszon minket?',
            description:
                'A Paksi Informatika teljes körű megoldásokat kínál a videómegfigyelő rendszerek terén. Tapasztalt szakembereink a tervezéstől a telepítésig biztosítják, hogy vállalkozásod a lehető legnagyobb biztonságban legyen. Rendszereink skálázhatók, megbízhatóak, és az igények szerint testreszabhatók.',
        },
    },

    'computer-services': {
        slug: 'computer-services',
        metaTitle: 'Rendszergazdai megoldások',
        metaDescription:
            'Teljes körű rendszergazdai szolgáltatások: rendszertervezés, üzemeltetés, távfelügyelet, biztonság, adatmentés.',
        hero: {
            highlight: 'Rendszergazdai',
            title: ' megoldások a zökkenőmentes működésért.',
            description:
                'Cégünk, a Paksi Informatika, teljes körű rendszergazdai szolgáltatásokat kínál, amelyek segítik a vállalkozásodat a zavartalan működés fenntartásában. Szakképzett csapatunk biztosítja a rendszered hatékony üzemeltetését, karbantartását és biztonságát, lehetővé téve a folyamatos fejlődést.',
            image: '/images/services/rendszergazda.png',
            imageAlt: 'Rendszergazdai megoldások - Paksi Informatika',
        },
        sections: [
            {
                title: 'Rendszertervezés és telepítés',
                description:
                    'Ez a folyamat magában foglalja a rendszer kialakításának minden aspektusát, figyelembe véve az üzleti igényeket és követelményeket. A rendszertervezés során részletesen megvizsgáljuk az üzleti folyamatokat, hogy a legoptimálisabb hardver- és szoftvermegoldásokat kínáljuk.',
                features: [
                    {
                        icon: Cpu,
                        title: 'Hardverbeszerzés',
                        description:
                            'A szükséges hardverek kiválasztása az ügyfél specifikációi alapján, beleértve a szerverkonfigurációkat és tárolási megoldásokat.',
                    },
                    {
                        icon: AppWindow,
                        title: 'Szoftverbeszerzés',
                        description:
                            'Az üzleti igényekhez és a kiválasztott hardverekhez illeszkedő szoftverek megvásárlása.',
                    },
                    {
                        icon: Cog,
                        title: 'Telepítés és konfigurálás',
                        description:
                            'A rendszerek fizikai telepítése és konfigurálása a zökkenőmentes működés érdekében.',
                    },
                ],
            },
            {
                title: 'Folyamatos üzemeltetés és karbantartás',
                description:
                    'A rendszerek folyamatos működésének fenntartása kiemelkedő fontosságú. A rendszeres ellenőrzésekkel biztosítjuk, hogy az IT-rendszerek zavartalanul működjenek.',
                features: [
                    {
                        icon: ClipboardCheck,
                        title: 'Rendszeres ellenőrzések',
                        description:
                            'Folyamatosan ellenőrizzük az infrastruktúrát automatikus és manuális felügyeleti folyamatokkal, lehetővé téve a hardverhibák és szoftverproblémák gyors észlelését.',
                    },
                    {
                        icon: CloudUpload,
                        title: 'Szoftverfrissítések',
                        description:
                            'Rendszeresen frissítjük az operációs rendszereket, alkalmazásokat és biztonsági megoldásokat, hogy a rendszer naprakész maradjon a legújabb hibajavításokkal.',
                    },
                    {
                        icon: Headset,
                        title: 'Hibajavítás és technikai támogatás',
                        description:
                            'Probléma esetén gyors hibajavítást és technikai támogatást nyújtunk, biztosítva a rendszer gyors helyreállítását.',
                    },
                ],
            },
            {
                title: 'Távfelügyelet',
                description:
                    'A távfelügyelet lehetővé teszi a rendszerek folyamatos monitorozását anélkül, hogy személyesen jelen kellene lenni a helyszínen.',
                features: [
                    {
                        icon: MonitorCheck,
                        title: 'Távoli monitorozás',
                        description:
                            'Az informatikai rendszerek folyamatos figyelése távolról, amely lehetővé teszi a hibák azonnali észlelését és megoldását.',
                    },
                    {
                        icon: Bell,
                        title: 'Azonnali hibakezelés',
                        description:
                            'Probléma esetén a távfelügyeleti eszközök azonnal értesítik a rendszergazdát, aki távolról beavatkozik.',
                    },
                    {
                        icon: ShieldCheck,
                        title: 'Kockázatminimalizálás',
                        description:
                            'A távfelügyelet révén a kockázatok és leállások minimalizálhatók, mivel az azonnali reakcióidő segít megelőzni a jelentős kieséseket.',
                    },
                ],
            },
            {
                title: 'Biztonsági megoldások',
                description:
                    'A biztonság minden informatikai rendszer alapköve. A különféle veszélyek és támadások ellen hatékony védelmi mechanizmusokat kell alkalmazni.',
                features: [
                    {
                        icon: Shield,
                        title: 'Tűzfalak és vírusvédelem',
                        description:
                            'A tűzfalak megakadályozzák az illetéktelen hozzáférést, míg a vírusvédelem folyamatosan blokkolja a kártékony szoftvereket.',
                    },
                    {
                        icon: KeyRound,
                        title: 'Adatvédelmi intézkedések',
                        description:
                            'Titkosítás és egyéb technikák biztosítják az érzékeny felhasználói és ügyféladatok védelmét.',
                    },
                    {
                        icon: ClipboardCheck,
                        title: 'Biztonsági auditok',
                        description:
                            'Rendszeres ellenőrzések a rendszer sebezhetőségeinek feltárására és javítására, a biztonság fenntartása érdekében.',
                    },
                ],
            },
            {
                title: 'Adatmentés és helyreállítás',
                description:
                    'Az adatvesztés komoly problémát okozhat, ezért létfontosságú, hogy hatékony adatmentési és helyreállítási megoldásokkal rendelkezzünk.',
                features: [
                    {
                        icon: Database,
                        title: 'Adatmentési megoldások kidolgozása',
                        description:
                            'A rendszeres mentések lehetővé teszik az adatok gyors visszaállítását hardverhiba vagy adatvesztés esetén.',
                    },
                    {
                        icon: History,
                        title: 'Gyors helyreállítás',
                        description:
                            'Az adatvesztés utáni helyreállítás révén az adatok rövid időn belül visszaállíthatók, biztosítva a zavartalan üzletmenetet.',
                    },
                ],
            },
        ],
        whyUs: {
            title: 'Miért válasszon minket?',
            description:
                'A Paksi Informatika garantálja, hogy informatikai rendszerei mindig hatékonyan és biztonságosan működjenek, kihasználva a legújabb technológiák és bevált módszerek előnyeit. Folyamatos támogatásunkkal és felügyeletünkkel ügyfeleink mindig számíthatnak ránk, gyors reagálásunk pedig minimalizálja a rendszerek leállásának idejét. Szolgáltatásainkat teljes mértékben az Ön vállalkozásának igényeihez igazítjuk, legyen szó kis- vagy nagyvállalatról. Ha megbízható és szakértő partnerre van szüksége, válassza a Paksi Informatikát!',
        },
    },

    'web-development': {
        slug: 'web-development',
        metaTitle: 'Webfejlesztés',
        metaDescription:
            'Modern, reszponzív, keresőoptimalizált weboldalak és egyedi webalkalmazások fejlesztése.',
        hero: {
            highlight: 'Webfejlesztés',
            title: ' - Modern megoldások minden platformra',
            description:
                'A Paksi Informatika webfejlesztési szolgáltatásokat kínál. Modern, felhasználóbarát és keresőoptimalizált weboldalakat készítünk, amelyek minden eszközön jól működnek. Fejlesztői csapatunk a legújabb technológiákat alkalmazza, hogy egyedi igényeknek megfelelő, hatékony megoldásokat nyújtson, garantálva ezzel a sikeres online jelenlétet.',
            image: '/images/services/webfejlesztes.png',
            imageAlt: 'Webfejlesztés - Paksi Informatika',
        },
        cta: {
            label: 'Kérdőív kitöltése',
            href: '/services/weboldal_keszitesi_kerdoiv',
            description:
                'Weboldalt szeretne? Töltse ki weboldal készítési kérdőívünket!',
        },
        sections: [
            {
                title: 'Webfejlesztés',
                description:
                    'Cégünk szakértői webfejlesztési szolgáltatásokat nyújtanak, amelyek a vállalkozásod üzleti és felhasználói igényeihez igazodnak. Fő profilunk:',
                features: [
                    {
                        icon: Code,
                        title: 'Weboldalak fejlesztése és karbantartása',
                        description:
                            'Modern, reszponzív és felhasználóbarát weboldalakat készítünk, amelyek minden eszközön jól működnek.',
                    },
                    {
                        icon: AppWindow,
                        title: 'Webalkalmazások',
                        description:
                            'Üzleti folyamatokra szabott egyedi webalkalmazásokat fejlesztünk, amelyek javítják a hatékonyságot és a felhasználói élményt.',
                    },
                ],
            },
            {
                title: 'Weboldal tervezése',
                description:
                    'A jól megtervezett weboldal alapvető fontosságú a modern vállalkozások online jelenlétéhez. Minden webfejlesztési projektünk az alábbi szempontokra összpontosít:',
                features: [
                    {
                        icon: Network,
                        title: 'Üzleti igények felmérése',
                        description:
                            'Minden ügyfél esetében részletesen felmérjük a vállalkozás egyedi igényeit, hogy az online megjelenés hatékonyan támogassa a célokat és az üzleti stratégiát.',
                    },
                    {
                        icon: Workflow,
                        title: 'Egyedi webfejlesztési megoldások',
                        description:
                            'A legújabb technológiák és a reszponzív design alkalmazásával olyan weboldalakat fejlesztünk, amelyek felhasználóbarátak, gyorsak, és minden eszközön jól működnek.',
                    },
                    {
                        icon: ChartColumn,
                        title: 'Skálázhatóság és bővíthetőség',
                        description:
                            'A fejlesztett weboldalak könnyen bővíthetők, hogy a későbbi igényeknek és növekedési lehetőségeknek is megfeleljenek.',
                    },
                ],
            },
            {
                title: 'Használt technológiák',
                description:
                    'Webfejlesztési projektjeink során olyan bevált technológiákat alkalmazunk, mint a PHP, MySQL, HTML és CSS, amelyek lehetővé teszik modern, dinamikus és felhasználóbarát weboldalak készítését.',
                features: [
                    {
                        icon: FileCode,
                        title: 'PHP - Dinamikus webfejlesztés alapja',
                        description:
                            'Szerveroldali nyelv, amely lehetővé teszi a dinamikus weboldalak létrehozását és a tartalmak valós idejű kezelését.',
                    },
                    {
                        icon: Database,
                        title: 'MySQL - Adatbáziskezelés',
                        description:
                            'Hatékony és biztonságos megoldás a dinamikus tartalom és adatok kezelésére, nagy sebességű adattárolást biztosít.',
                    },
                    {
                        icon: LayoutTemplate,
                        title: 'HTML 5 - Weboldal vázának kialakítása',
                        description:
                            'A weboldal szerkezete és tartalma HTML 5 segítségével készül, ez biztosítja a weboldal alapjait.',
                    },
                    {
                        icon: Palette,
                        title: 'CSS - Stílus és megjelenés',
                        description:
                            'A weboldal esztétikai megjelenéséért felelős, és biztosítja, hogy az oldal reszponzív és felhasználóbarát legyen.',
                    },
                ],
            },
        ],
        whyUs: {
            title: 'Miért válasszon minket?',
            description:
                'A Paksi Informatika szakértői csapata professzionális, felhasználóbarát weboldalakat készít. Az egyedi igények figyelembevételével, valamint a legújabb technológiák alkalmazásával biztosítjuk a gyors, reszponzív és megbízható működést. Válasszon minket weboldala fejlesztéséhez, és emelje vállalkozása online jelenlétét a következő szintre!',
        },
    },
};
