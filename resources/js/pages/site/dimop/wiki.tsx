import { Head } from '@inertiajs/react';
import { Check } from 'lucide-react';
import type { ReactNode } from 'react';
import CtaSection from '@/components/site/cta-section';
import PageHero from '@/components/site/page-hero';
import Reveal from '@/components/site/reveal';

type WikiItem = { title?: string; text: ReactNode };

const areas: { title: string; items: WikiItem[] }[] = [
    {
        title: 'Alapszintű felhőalapú szolgáltatások',
        items: [
            {
                title: 'Vállalati email szolgáltatások',
                text: 'A vállalati e-mail szolgáltatás azt jelenti, hogy a cég saját domain név alatt (pl. info@cegem.hu) hoz létre e-mail fiókokat a munkatársak számára. Ez sokkal professzionálisabb benyomást kelt, mint az ingyenes Gmail vagy Freemail címek, és lehetővé teszi az egységes céges kommunikációt. Emellett általában együtt jár naptármegosztással, kontaktlistákkal, biztonságos hozzáféréssel és levelezési archívummal.',
            },
            {
                title: 'Produktivitási és irodai alkalmazások',
                text: 'Ezek olyan digitális eszközök, amelyeket a mindennapi irodai munkában használunk. Ide tartozik a szövegszerkesztés (pl. szerződések, levelek írása), táblázatkezelés (pl. árlisták, kimutatások), prezentációkészítés (pl. ügyfélbemutatók), jegyzetelés és közös dokumentumszerkesztés. Felhőalapú működés esetén ezek az eszközök több felhasználó által egyszerre is használhatók, akár távolról is.',
            },
            {
                title: 'Adattárolási szolgáltatások',
                text: 'Biztonságos fájlmentés és megosztás.',
            },
            {
                title: 'Infrastruktúra és kapacitásszolgáltatások',
                text: 'Webtárhely, adatbázisok bérbeadása.',
            },
        ],
    },
    {
        title: 'Táv- és csoportmunka támogatása',
        items: [
            {
                title: 'Online videómegbeszélések',
                text: 'HD videó, hang, naptár integráció.',
            },
            {
                title: 'Projektmenedzsment és kollaboráció',
                text: 'Feladatkezelés, idővonal, fájlmegosztás.',
            },
            {
                title: 'Valós idejű üzenetküldés',
                text: 'Chat, értesítések, csatornák kezelése.',
            },
        ],
    },
    {
        title: 'IKT biztonsági intézkedések',
        items: [
            { text: 'Tűzfal' },
            { text: 'Antivírus szoftver' },
            { text: 'Behatolásérzékelő rendszer (IDS)' },
            { text: 'Titkosítás' },
        ],
    },
    {
        title: 'Honlapkészítés',
        items: [
            { text: 'Reszponzív dizájn' },
            { text: 'SEO beállítások' },
            { text: 'SSL, GDPR megfelelés' },
            { text: 'Kapcsolatfelvételi űrlap' },
            { text: 'Tartalomkezelés (CMS)' },
        ],
    },
    {
        title: 'CRM (Ügyfélkapcsolat-kezelés)',
        items: [
            { text: 'Kampánymenedzsment' },
            { text: 'Értékesítési folyamatok' },
            { text: 'Ügyfélnapló' },
            { text: 'Elemzések, riportok' },
            { text: 'GDPR kompatibilitás' },
        ],
    },
    {
        title: 'ERP (Vállalati erőforrás-tervezés)',
        items: [
            { text: 'Pénzügy és számvitel' },
            { text: 'Gyártás, szolgáltatás' },
            { text: 'Készletgazdálkodás' },
            { text: 'HR' },
            { text: 'Munkafolyamat-automatizálás' },
        ],
    },
    {
        title: 'E-számlázás',
        items: [
            { text: 'Elektronikus számlák kiállítása' },
            { text: 'Automatikus e-mail küldés' },
            { text: 'Bankkártyás fizetés támogatása' },
        ],
    },
    {
        title: 'E-kereskedelem',
        items: [
            { text: 'Webáruház platform' },
            { text: 'Készlet- és rendeléskezelés' },
            { text: 'Skálázhatóság és API integráció' },
            { text: 'Marketing funkciók' },
            { text: 'Fizetés és tranzakciók kezelése' },
            { text: 'Nemzetközi támogatás' },
        ],
    },
];

export default function DimopWiki() {
    return (
        <>
            <Head title="DIMOP Plusz pályázati kisokos" />

            <PageHero
                badge="DIMOP Plusz Wiki"
                before="DIMOP Plusz pályázati kisokos – "
                highlight="érthetően"
                description={
                    <p>
                        Ez a dokumentum segítséget nyújt abban, hogy laikusok
                        számára is átlátható legyen a DIMOP Plusz-pályázat egyes
                        célterületeinek tartalma. Funkcionális célterületenként
                        érthető összefoglalót adunk.
                    </p>
                }
            />

            <section className="pb-10 md:pb-16">
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 md:grid-cols-2 lg:px-8 xl:px-16">
                    {areas.map((area, i) => (
                        <Reveal
                            key={area.title}
                            delay={(i % 2) * 0.1}
                            className={
                                i === 0 ? 'h-full md:col-span-2' : 'h-full'
                            }
                        >
                            <div className="h-full rounded-xl border border-border bg-background/60 p-6 backdrop-blur-sm md:p-8">
                                <div className="mb-4 flex items-center gap-3">
                                    <span className="flex size-9 items-center justify-center rounded-lg bg-[#0d6efd]/10 font-semibold text-[#0d6efd]">
                                        {i + 1}
                                    </span>
                                    <h2 className="text-xl font-medium">
                                        {area.title}
                                    </h2>
                                </div>
                                <ul
                                    className={
                                        i === 0
                                            ? 'grid grid-cols-1 gap-4 md:grid-cols-2'
                                            : 'flex flex-col gap-2.5'
                                    }
                                >
                                    {area.items.map((item, j) => (
                                        <li
                                            key={j}
                                            className="flex gap-3 text-muted-foreground"
                                        >
                                            <Check className="mt-0.5 size-4 shrink-0 text-[#0d6efd]" />
                                            <span>
                                                {item.title && (
                                                    <strong className="font-medium text-foreground">
                                                        {item.title}:{' '}
                                                    </strong>
                                                )}
                                                {item.text}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>

            <CtaSection
                title="Kérdése van a pályázattal kapcsolatban?"
                description="Segítünk kiválasztani a vállalkozása számára legmegfelelőbb fejlesztési célokat."
                buttonLabel="Jelentkezés a pályázatra"
                buttonHref="/dimop-jelentkezes-gyorsitasa"
            />
        </>
    );
}
