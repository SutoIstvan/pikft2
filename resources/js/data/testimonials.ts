// Real customer reviews: Márkus László, Humanregen, Dari Zoltán (placed at scattered positions).
// TODO: the remaining ones are PLACEHOLDERS – replace them with real customer reviews before going live.
// The section displays them as Google reviews with a 5.0 rating.

export type Testimonial = {
    quote: string;
    name: string;
    company?: string;
    rating: number;
    date?: string;
};

/** Link of the "Vélemény írása a Google-on" button – replace with the company's own Google review link. */
export const googleReviewsUrl =
    'https://www.google.com/maps/search/Paksi+Informatika+Kft+Paks';

export const testimonials: Testimonial[] = [
    {
        quote: 'Az új weboldalunk modern, gyors és mobilon is tökéletesen működik. Minden kérésünket rugalmasan kezelték.',
        name: 'Szabó Balázs',
        rating: 5,
        date: '1 hete',
    },
    {
        quote: 'Kamerarendszert építettek ki nálunk, telefonról is bármikor elérjük a képet. Profi szakemberek!',
        name: 'Varga Péter',
        rating: 5,
        date: '2 hónapja',
    },
    {
        quote: 'A szerverünk üzemeltetését bízzuk rájuk évek óta. Megbízható mentések, folyamatos felügyelet, gyors reakcióidő.',
        name: 'Molnár Tamás',
        rating: 5,
        date: '3 hete',
    },
    {
        quote: 'A humanregen.hu egy egyedi és innovatív szolgáltatást nyújt, ezért különösen fontos volt számunkra, hogy a weboldal funkcionalitása és megjelenése tökéletesen tükrözze ezt a különlegességet. Az egyedi foglalási rendszer és a könnyen kezelhető adminisztrációs felület biztosítja a hatékony működést mind az ügyfelek, mind az üzemeltetők számára. Örömmel ajánljuk szolgáltatásainkat mindazoknak, akik professzionális, modern és megbízható webes megoldásokat keresnek!',
        name: 'Humanregen',
        company: 'Humanregen.hu',
        rating: 5,
    },
    {
        quote: 'A DIMOP Plusz pályázatban is végig segítettek, a dokumentációtól az eszközök beüzemeléséig.',
        name: 'Farkas Dávid',
        rating: 5,
        date: '4 napja',
    },
    {
        quote: 'Én nagyon meg voltam elégedve a honlap fejlesztése gyors és rugalmas volt. Szakmailag magas színvonalon, baráti hangulatban zajlott a közös munka. Sok ötlettel segített a korszerű végeredményt elérni. Én mindenkinek bátran ajánlanám',
        name: 'Márkus László',
        company: 'Márkamotor',
        rating: 5,
    },
    {
        quote: 'Laptopok beszerzése és beállítása az egész csapatnak – gördülékenyen, egy nap alatt átállhattunk.',
        name: 'Horváth Attila',
        rating: 5,
        date: '1 hónapja',
    },
    {
        quote: 'Barátságos, közérthető kommunikáció. Mindent elmagyaráztak, nem éreztük magunkat elveszettnek az informatikában.',
        name: 'Kiss László',
        rating: 5,
        date: '2 hete',
    },
    {
        quote: 'Cégünk számára kiemelten fontos a stabil és hatékony online jelenlét, ezért örömmel választottuk a mala.hu csapatát webfejlesztési és integrációs feladatainkhoz. A velük való együttműködés során egyértelművé vált, hogy valódi szakértőkkel dolgozunk, akik nemcsak gyorsan és precízen végzik a munkájukat, hanem valódi üzleti értéket teremtenek.',
        name: 'Dari Zoltán',
        company: 'Paksi Informatika',
        rating: 5,
    },
    {
        quote: 'Az OKM Business bevezetése óta sokkal átláthatóbb az iktatás és a dokumentumkezelés a cégünknél.',
        name: 'Simon Gergely',
        rating: 5,
        date: '1 hónapja',
    },
    {
        quote: 'Korrekt árak, tiszta tájékoztatás és rejtett költségek nélküli ajánlat. Csak ajánlani tudom őket.',
        name: 'Balogh Zsolt',
        rating: 5,
        date: '5 napja',
    },
    {
        quote: 'Hétvégén is elérhetők voltak, amikor leállt a rendszerünk. Pár órán belül újra működött minden.',
        name: 'Takács Ferenc',
        rating: 5,
        date: '2 hete',
    },
];
