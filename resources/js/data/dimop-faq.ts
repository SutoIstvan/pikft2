/** DIMOP Plusz 1.2.6 – gyakran ismételt kérdések (migrated from the old site). */

export type FaqItem = { cat: string; q: string; a: string };

export const faqItems: FaqItem[] = [
    {
        cat: 'Általános információk',
        q: 'Mely régiók támogathatók?',
        a: 'A pályázat keretében Budapest kivételével Magyarország teljes területe, azaz a kevésbé fejlett régiók támogathatóak.',
    },
    {
        cat: 'Általános információk',
        q: 'Mit jelent az egységköltség alapú elszámolás?',
        a: 'A támogatás összege előre meghatározott egységköltségek alapján kerül elszámolásra, nem a tényleges beszerzési ár szerint. Az egységköltségek felmerülését nem kell alátámasztania pénzügyi háttérdokumentumokkal (például számlával, bankszámlakivonattal, összesítővel, illetve egyéb számviteli bizonylattal, piaci árnak való megfelelést alátámasztó dokumentumokkal), és a piaci árnak való megfelelés sem vizsgálandó, ugyanakkor a fejlesztések megvalósítását és a feltételek teljesítését igazolni szükséges. A tervezés és az elszámolás során is a Felhívásban egységköltségként megadott összegeket szükséges figyelembe venni, azoktól eltérni nem lehetséges. Az egységköltségek meghatározásakor az egységköltségekbe a közvetett tevékenységekre jutó összegek is beépítésre kerültek, így azokkal nem kell tételesen elszámolni.',
    },
    {
        cat: 'Általános információk',
        q: 'Lesz a kitöltő felületen „Gazdálkodási adatok" fül?',
        a: 'Az EPTK felületen jelen konstrukcióban nem került ilyen menüpont paraméterezésre. A gazdálkodásra vonatkozó adatokat a KKV minősítéshez szükséges nyilatkozatban kell feltüntetni, mely a Felhívás 5a és 5b melléklete.',
    },
    {
        cat: 'Általános információk',
        q: 'Az EPTK Felületen a Költségeknél szükséges kitölteni a 2000 karakteres szöveges részletezés mezőt?',
        a: 'A támogatási kérelem kitöltéséhez az EPTK felületen elérhető lesz egy kitöltési útmutató, melyben rögzítésre került a „Részletezés" mezők kitöltésének szükségessége. A 2000 karakter felhasználása nem szükséges. Az „Informatikai fejlesztés" tevékenységhez kapcsolódó költségvetési sor esetében a részletezés mező kitöltése nem kötelező, azonban a kitöltési útmutatóban feltüntetésre került egy megjeleníteni javasolt szöveg. A támogatást igénylőnek lehetősége van úgy dönteni, hogy alkalmazza a javasolt sablonmondatot, vagy nem ír semmit, vagy saját szavaival írja le, hogy mely támogatott fejlesztési célok és eszközök vonatkozásában kíván költséget elszámolni.\n\nA „Nem finanszírozott tevékenységhez" kapcsolódó költségvetési soron azonban kötelező a Részletezés mező töltése. Amennyiben könyvelő kerül alkalmazásra, akkor annak költségéről kell nyilatkozni a „Részletezés" mezőben, ha pedig nem támogatott fejlesztési cél szerepel a támogatási kérelemben, akkor annak nevét és költségeit kell feltüntetni a „Részletezés"-ben.',
    },
    {
        cat: 'Általános információk',
        q: 'Digitális Fejlesztési Koncepció készítésének vállalása esetén mikor szükséges jelentkezni a Kamaránál?',
        a: 'Amennyiben a Digitális Fejlesztési Koncepció készítése várhatóan szükséges vagy a pályázó önkéntesen vállalja annak elkészítését, akkor az MKIK-val a kapcsolatot már most is felvehetik. A támogatási kérelem benyújtása során a pályázónak majd nyilatkoznia szükséges arról, hogy amennyiben a támogatási kérelem benyújtásakor nem rendelkezik Digitális Fejlesztési Koncepcióval, akkor a projekt fizikai befejezés napjáig vállalja-e annak elkészítését. A koncepciónak legkésőbb ebben az esetben a projekt fizikai befejezésének napjáig szükséges elkészülnie.\n\nSzükséges még figyelembe venni a felhívás 2.3.2 pont C. alpontjában foglalt a Támogatói Okirat hatálybalépését követő 90 napon belüli felkeresésre vonatkozó előírást.',
    },
    {
        cat: 'Általános információk',
        q: 'A Digitális Fejlesztési Koncepció, illetve Stratégia készítése ingyenes a pályázóknak?',
        a: 'Igen, ezek a szolgáltatások térítésmentesen igénybe vehetőek a vállalkozások számára.',
    },
    {
        cat: 'Általános információk',
        q: 'Mikor várható a pályázati adatlap megjelenése?',
        a: 'A pályázati adatlap/kitöltő felület a beadási időpont kezdetekor lesz elérhető, előtöltésre nem lesz lehetőség.',
    },
    {
        cat: 'Általános információk',
        q: 'A bemeneti mérésen megadott adatokat kell-e igazolni? Ha nem, akkor hogyan lesz annak hitelessége ellenőrizve?',
        a: 'Igen, kell igazolni, de csak a záró beszámolóban kerül vizsgálatra a kimeneti mérés eredményével együtt.',
    },
    {
        cat: 'Jogosultság',
        q: 'Pályázhat egyéni vállalkozó?',
        a: 'Igen, amennyiben megfelel a Felhívás 1.1 pontjában foglalt pályázati feltételeknek (pl. rendelkezik lezárt teljes (365 napot jelentő) üzleti évvel) és 1.2. pontban foglalt kizáró okok sem állnak fenn vele szemben.',
    },
    {
        cat: 'Jogosultság',
        q: 'Pályázhat 0 fős vállalkozás?',
        a: 'Igen, a 0 fős statisztikai létszám nem kizáró ok, azonban a projekt szakmai megvalósíthatóságát létszámtól függetlenül biztosítani kell.',
    },
    {
        cat: 'Jogosultság',
        q: 'Kapcsolódó vagy partnervállalkozások pályázhatnak?',
        a: 'Igen, nem kizáró ok, de a jogosultságot egyedileg és külön szükséges vizsgálni. KKV minősítés szempontjából fontos, hogy a vállalkozás rendelkezik kapcsolódó és partnervállalkozásokkal. A de minimis keret szempontjából pedig az egy és ugyanazon vállalkozásokat szükséges még figyelembe venni.',
    },
    {
        cat: 'Jogosultság',
        q: 'Ugyanaz a tulajdonos több cégben pályázhat?',
        a: 'Igen, ugyanaz a tulajdonos több cégben is pályázhat. Az érintett vállalkozásoknak, mint támogatást igénylők, külön-külön kell megfelelniük a Felhívás 1.1. pontjában említett támogatást igénylői körnek és nem állhatnak fenn a Felhívás 1.2. pontjában nevezett kizáró okok. A KKV besorolás és de minimis keret összevonás szempontjából vizsgálni szükséges az azonos tulajdonos által felmerülhető kapcsolt/kapcsolódó vagy partnervállalkozási helyzetet. Amennyiben a vállalkozások, melyek tulajdonosa közös, egy helyen találhatóak és így egy helyen valósulnak meg a projektben vállalt fejlesztések, abban az esetben gondoskodni kell az egyes vállalkozások fejlesztéseinek egymástól történő lehatárolásáról.',
    },
    {
        cat: 'Jogosultság',
        q: 'Jelen támogatás mellett megvalósítható más pályázatok támogatásából fejlesztés (pl. GINOP, honlap program)?',
        a: 'Igen, jelen támogatás mellett megvalósítható más pályázatok támogatásából is fejlesztés, amennyiben az egyes fejlesztések szakmai tartalma nem azonos és a felhívások nem zárják ki egymást. Jelen felhívás keretében csak azon fejlesztési célokra igényelhető támogatás, melyek a DKF Kft. által üzemeltetett felmérő rendszerből származó – a támogatási kérelem benyújtásakor beadott – igazoláson is „fejlesztendő" eredménnyel szereplő szempontok.',
    },
    {
        cat: 'Jogosultság',
        q: 'GINOP_PLUSZ-1.2.4 pályázat mindenképp kizáró vagy van valamilyen együttindulási lehetőség?',
        a: 'A Felhívás alapján, amennyiben a támogatási kérelem benyújtását megelőző 3 évben a támogatási kérelemben bemutatott szakmai tartalommal azonos fejlesztésre részben vagy egészben támogatásban részesült, akkor ebben az esetben nem nyújtható támogatás. Tehát ha a GINOP_PLUSZ-1.2.4 pályázat keretében azonos szakmai tartalom vonatkozásában történik fejlesztés, akkor az kizáró oknak számít.',
    },
    {
        cat: 'Jogosultság',
        q: 'KATA-s vállalkozó is pályázhat?',
        a: 'Igen, amennyiben megfelel a Felhívás 1.1. pontjában foglalt pályázati feltételeknek és 1.2. pontban foglalt kizáró okok sem állnak fenn vele szemben.',
    },
    {
        cat: 'Jogosultság',
        q: 'Két cég azonos székhellyel pályázhat?',
        a: 'Igen, két cég azonos székhellyel adhat be támogatási kérelmet. A két cég külön-külön tud benyújtani támogatási kérelmet, de nyilatkozniuk szükséges arról, hogy működésük és a támogatási kérelemben vállalt fejlesztésük egymástól elkülönül.',
    },
    {
        cat: 'Jogosultság',
        q: 'Indulhat-e olyan vállalkozás, ahol az utolsó év saját tőkéje a törzstőke mértéke alá csökkent?',
        a: 'Igen, indulhat, mivel a Felhívás és az ÁUF (Általános Útmutató a Felhívásokhoz) nem tartalmaz a törzstőkére vonatkozó előírást.',
    },
    {
        cat: 'Jogosultság',
        q: 'Indulhat-e olyan vállalkozás, ahol az előző évi saját tőke negatív?',
        a: 'A Felhívás nem fogalmaz meg saját tőkére vonatkozó elvárásokat, így pályázhat.',
    },
    {
        cat: 'Jogosultság',
        q: 'Egyéni vállalkozó, aki 2025-ben is több hónapot szünetelt, adhat be támogatási kérelmet?',
        a: 'A Felhívás értelmében támogatási kérelmet azon vállalkozások nyújthatnak be, amelyek rendelkeznek legalább egy lezárt teljes (365 napot jelentő) üzleti évvel/bevallási időszakkal, amely 2024. évnél nem régebbi. Egyéni vállalkozók esetében az üzleti év a naptári évvel azonos (január 1-jétől december 31-éig), így a bevallási időszak is ehhez igazodik.\n\nAmennyiben a legalább egy lezárt teljes (365 napot jelentő) üzleti év valóban teljesül és az 2024-nél nem régebbi, abban az esetben van lehetőség a kérelem benyújtására. A projekt megvalósítás és fenntartási időszakában aktív státuszúnak kell maradnia a támogatást igénylőnek, tevékenységét nem szüneteltetheti.',
    },
    {
        cat: 'Jogosultság',
        q: 'Ha egy házastárs pár külön-külön egyéni vállalkozóként működik nem azonos piacon, mindketten pályázhatnak?',
        a: 'Mindkét egyéni vállalkozó tud benyújtani támogatási kérelmet, amennyiben külön-külön megfelelnek a Felhívás előírásainak.',
    },
    {
        cat: 'Jogosultság',
        q: 'Ha 2 természetes személy tulajdonos nem házastársak, de van közös gyermekük, közeli hozzátartozónak számítanak?',
        a: 'A Ptk. 8:1 § (1) bekezdése határozza meg, hogy kiket értünk közeli hozzátartozók alatt. Alapvetően nem a közös gyermek határozza meg, hogy két természetes személy közeli hozzátartozó-e.',
    },
    {
        cat: 'Jogosultság',
        q: 'Olyan egyéni vállalkozó, aki minden nyáron 2 hónapot szünetelteti, részt vehet a pályázaton?',
        a: 'A Felhívás szerint szükséges rendelkezni legalább egy lezárt teljes (365 napot jelentő) üzleti évvel, így ha a bevallás időszaka nem teljes 365 napot ölel fel, akkor nem tud támogatási kérelmet benyújtani. Továbbá a Felhívás 1.2 pontja alapján a támogatást igénylő a támogatási kérelem benyújtása után és a fenntartási időszak vége előtt sem szüneteltetheti működését.',
    },
    {
        cat: 'Megvalósítási helyszín',
        q: 'Lehet bérelt ingatlan a megvalósítási helyszín?',
        a: 'Igen, a projekt megvalósítási helyszíne lehet bérelt ingatlan is, amennyiben a bérlemény a támogatást igénylő bejegyzett székhelye, telephelye, fióktelepe, irodája (ide értve az alirodát és fiókirodát ügyvédi iroda / egyéni ügyvéd esetén).',
    },
    {
        cat: 'Megvalósítási helyszín',
        q: 'Megadható több megvalósítási helyszín?',
        a: 'Nem, a pályázatban kizárólag csak egy megvalósítási helyszín jelölhető meg.',
    },
    {
        cat: 'Megvalósítási helyszín',
        q: 'Budapesti székhelyű cég pályázhat?',
        a: 'Igen, ha a projekt megvalósítási helyszíne Budapest közigazgatási határán kívül található és a megadott helyszín a támogatást igénylő bejegyzett telephelye, fióktelepe, irodája.',
    },
    {
        cat: 'Megvalósítási helyszín',
        q: 'Mikortól kell rendelkezni a megvalósítási helyszínnel?',
        a: 'Legkésőbb a pályázat benyújtásakor igazolhatóan (Céginfo, Magyar Ügyvédi Kamara – Kamarai nyilvántartás, NAV Egyéni vállalkozói nyilvántartás) rendelkezni szükséges vele.',
    },
    {
        cat: 'Megvalósítási helyszín',
        q: 'Megvalósítás során módosítható lesz a megvalósítási helyszín?',
        a: 'A projekt megvalósítási időszakában a megvalósítási helyszín módosítását a kedvezményezett köteles bejelenteni az Irányító Hatóságnak a 256/2021. (V. 18.) Kormányrendelet 43. alcíme alapján. A módosított helyszínnek is meg kell felelnie a Felhívásban a megvalósítási helyszínre vonatkozó elvárásoknak: 1 db helyszín lehet, és magyarországi kevésbé fejlett régióban kell lennie.',
    },
    {
        cat: 'Fejlesztési célok',
        q: 'A projektek keretében kötelező képzés megvalósítása?',
        a: 'Nem kötelező, attól függ, hogy milyen fejlesztési célt vállal. Amennyiben olyat, amelyben van képzés, akkor azt kötelező megvalósítani. A képzés megvalósítójára különösebb korlátozás nincs, a vállalkozással nem lehet összeférhetetlen, illetve saját teljesítésben nem végezhető (pl. saját munkavállaló nem tarthat képzést).',
    },
    {
        cat: 'Fejlesztési célok',
        q: 'Mit takar a felhő alapú szoftver egyszeri költsége?',
        a: 'A felhívás 2. mellékletében találhatóak az egyes egységköltségekhez kapcsolódó műszaki követelmények. A felhő alapú szoftver egyszeri díja a bevezetéshez, testreszabáshoz és induló szolgáltatásokhoz kapcsolódó költségeket tartalmazza.',
    },
    {
        cat: 'Fejlesztési célok',
        q: 'Helyben (lokálisan) telepített szoftver támogatott?',
        a: 'A konstrukció alapvetően felhő alapú, havidíjas megoldásokat támogat, így helyben telepített szoftver beszerzése nem támogatott jelen konstrukcióban. A támogathatóságot minden esetben a Felhívásban szereplő fejlesztési célok határozzák meg.',
    },
    {
        cat: 'Fejlesztési célok',
        q: 'Gyártás-előkészítő szoftverre is használható ez a pályázat?',
        a: 'Csak azok a szoftverek támogathatók, amelyek illeszkednek a Felhívásban meghatározott fejlesztési célokhoz és szerepelnek a támogatható megoldások között.',
    },
    {
        cat: 'Fejlesztési célok',
        q: 'Ha a pályázó rendelkezik egy elavult weboldallal/webshoppal, igényelhet-e támogatást annak fejlesztésére?',
        a: 'A vállalkozás tekintetében támogatás kizárólag azon fejlesztési célokra igényelhető, amelyek a digitális intenzitási szintfelmérő rendszerben „Fejlesztendő"-nek minősülnek. Ha a vállalkozás már rendelkezik weboldallal és webshoppal, annak továbbfejlesztésére nem igényelhető támogatás.',
    },
    {
        cat: 'Fejlesztési célok',
        q: 'Az ERP/CRM esetében kötelező az előírt minimum felhasználószámra előfizetni?',
        a: 'Nem. Az elvárás az, hogy a rendszer legyen képes kezelni a minimumot (ERP: 5–10 fő, CRM: 3–10 fő), de ha a vállalkozásnak például csak 2 CRM felhasználóra van szüksége, akkor elegendő csak 2 felhasználóra előfizetni.',
    },
    {
        cat: 'Beszerzések és szállítók',
        q: 'A projekt során lehet több szállítót is igénybe venni?',
        a: 'Igen, több szállítót is igénybe lehet venni.',
    },
    {
        cat: 'Beszerzések és szállítók',
        q: 'Eszközök és szoftverek szállítóját a beadásnál már meg kell adni?',
        a: 'A szállítót nem szükséges megadni a támogatási kérelem benyújtása során.',
    },
    {
        cat: 'Beszerzések és szállítók',
        q: 'Az eszközök is csak a vallalkozzdigitalisan.mkik.hu oldalról szerezhetők be? Ha nincs fent az eszköz, van-e lehetőség máshonnan beszerezni?',
        a: 'Alapesetben a választott komplex fejlesztés összetevőinek (fejlesztési célok és eszközök együttesen) beszerzése a <a href="https://vallalkozzdigitalisan.mkik.hu/palyazati_arajanlatok.html" target="_blank">vallalkozzdigitalisan.mkik.hu</a> akkreditált IKT szállítói és minősített termékkatalógusból történik. Amennyiben az eszköz nem elérhető ott, más piaci szállítótól is beszerezhető. Az egységköltségek alapján az árnak való megfelelést sem szükséges igazolni pénzügyi dokumentumokkal.',
    },
    {
        cat: 'Beszerzések és szállítók',
        q: 'Kérdés van a vallalkozzdigitalisan.mkik.hu oldallal kapcsolatban – kivel lehet felvenni a kapcsolatot?',
        a: 'Az érintett honlapon feltüntetett <a href="mailto:vallalkozzdigitalisan@mkik.hu">vallalkozzdigitalisan@mkik.hu</a> email címre küldje meg kérdését.',
    },
    {
        cat: 'Beszerzések és szállítók',
        q: 'Ha a katalógusban nem találunk alkalmas szállítót, hogyan változik a pályázati folyamat?',
        a: 'Amennyiben az összetevők nem elérhetők a katalógusból, azok más piaci szállítótól is beszerezhetők. A teljesítésre alkalmas szállítót a kedvezményezettnek kell kiválasztania. Egyéb elvárást a Felhívás nem fogalmaz meg a szállítókkal szemben, azonban az összeférhetetlenségi szabályokat szükséges betartani. Az egységköltségek alapján pénzügyi háttérdokumentumok benyújtása nem szükséges.',
    },
    {
        cat: 'Beszerzések és szállítók',
        q: 'Hogyan szerezhető be egy speciális szoftver, ami nem szerepel a szállítói listán?',
        a: 'Csak a Felhívásban szereplő szoftverek és eszközök szerezhetők be, melyek testreszabhatók. Amennyiben a Felhívásban foglaltaknak megfelelő szoftver vagy eszköz a szállítói adatbázisból nem szerezhető be, akkor bárhonnan a piacról megvásárolható.',
    },
    {
        cat: 'Beszerzések és szállítók',
        q: 'Ha olyan eszközt szeretnék, aminek kisebb a műszaki paramétere, mint az előírt minimum, kaphatok-e támogatást?',
        a: 'A Felhívásban szereplő minimum paramétereket teljesítenie kell a beszerzett eszköznek. Kisebb műszaki paraméterekkel rendelkező eszköz esetén az egységköltség nem kerül kifizetésre.',
    },
    {
        cat: 'Költségek és elszámolás',
        q: 'Milyen dokumentum kell az eszközbeszerzés elszámolásához?',
        a: 'A tárgyi eszközök elszámolásához eszköznyilvántartást szükséges benyújtani (Felhívás 3. sz. melléklete), melynek minden sorához csatolni kell üzembe helyezési okmányt / szállítólevelet / átadás-átvételi jegyzőkönyvet / állományba vételi bizonylatot / üzembe helyezési jegyzőkönyvet a Felhívás 7.3.1. pontjában foglaltaknak megfelelően.',
    },
    {
        cat: 'Költségek és elszámolás',
        q: 'Mi történik, ha olcsóbban szerzem be az eszközt/szoftvert a meghatározott egységárnál?',
        a: 'Az elszámolás ebben az esetben is az egységköltség alapján történik. Ha olcsóbban került beszerzésre az eszköz/szoftver, akkor is a Felhívásban szereplő egységköltség kifizetése történik meg.',
    },
    {
        cat: 'Költségek és elszámolás',
        q: 'Szükséges a Jelentés az időközi kifizetéshez?',
        a: 'Nem, a Jelentést a záró elszámoláshoz kell benyújtani.',
    },
    {
        cat: 'Költségek és elszámolás',
        q: 'Milyen költségeket lehet elszámolni időközi kifizetésben?',
        a: 'Az időközi kifizetés keretében a Felhívásban meghatározott feltételek szerint az eszközbeszerzésekhez kapcsolódó költségek számolhatók el.',
    },
    {
        cat: 'Költségek és elszámolás',
        q: 'Történhet-e magasabb áron a beszerzés, mint a megadott maximum egységár?',
        a: 'Történhet magasabb áron a beszerzés, azonban a tervezés és az elszámolás során is a Felhívásban szereplő egységköltségként megadott összegeket szükséges figyelembe venni. Ha drágábban került beszerzésre eszköz/szoftver, akkor is a Felhívásban szereplő egységköltség kifizetése történik meg.',
    },
    {
        cat: 'Költségek és elszámolás',
        q: 'Az előleggel 12 hónapon belül kell elszámolni 60%-ban. Időközi elszámolást kell beadni? Milyen dokumentummal?',
        a: 'Igen, időközi elszámolás benyújtása előlegigénylés esetében mindenképp szükséges, és kizárólag az eszközökkel lehet elszámolni. Az eszköznyilvántartást (Felhívás 3. sz. melléklete) kell majd benyújtani, valamint a Felhívás 7.3.1. pontjában foglalt dokumentumot.',
    },
    {
        cat: 'Fenntartási kötelezettség',
        q: 'Mit kell fenntartani a projekt után?',
        a: 'A projekt keretében megvalósított, támogatással létrehozott fejlesztést, információs technológiai fejlesztéseket fenntartani és üzemeltetni kell a fenntartási időszak végéig. A fenntartás költségeit saját forrásból szükséges finanszírozni.',
    },
    {
        cat: 'Fenntartási kötelezettség',
        q: 'A 3 éves fenntartási időszak során változhat-e a havidíjas szolgáltatások ára?',
        a: 'A fenntartási időszakot saját forrásból kell finanszírozni, ennek költsége a szállítóval kötött szerződéstől függ majd.',
    },
    {
        cat: 'Csatolandó dokumentumok',
        q: 'Árkalkulációt kell-e csatolni a támogatási kérelemhez?',
        a: 'Árkalkuláció nem szerepel a támogatási kérelem csatolandó mellékleteinek listájában és nem vizsgáljuk a megvalósítás alatt sem, tehát nem szükséges benyújtani.',
    },
];
