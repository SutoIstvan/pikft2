import { Head, Link } from '@inertiajs/react';
import { ArrowUpRight, Mail, Phone, TriangleAlert } from 'lucide-react';
import DimopApplicationForm from '@/components/site/dimop/dimop-application-form';
import PageHero from '@/components/site/page-hero';
import Reveal from '@/components/site/reveal';
import { Button } from '@/components/ui/button';
import { company } from '@/data/site';

const stats = [
    { value: '3–12 M Ft', label: 'Vissza nem térítendő', gold: true },
    { value: '90%', label: 'Támogatási intenzitás', gold: true },
    { value: '10%', label: 'Csak ennyi az önerő', gold: false },
];

function Step({
    n,
    title,
    children,
}: {
    n: number;
    title: string;
    children: React.ReactNode;
}) {
    return (
        <div className="flex flex-col gap-4 rounded-2xl border border-border bg-background/60 p-6 backdrop-blur-sm md:p-8">
            <div className="flex items-center gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#0d6efd] text-sm font-semibold text-white">
                    {n}
                </span>
                <h3 className="text-xl font-medium">{title}</h3>
            </div>
            <div className="text-muted-foreground">{children}</div>
        </div>
    );
}

export default function DimopJelentkezes() {
    return (
        <>
            <Head title="DIMOP Plusz 1.2.6/C pályázat – jelentkezés">
                <meta
                    name="description"
                    content="DIMOP Plusz 1.2.6 akár 12M Ft, 90% támogatás. Weboldal, webshop UNAS, ERP, CRM, AI és felhő megoldások eszközbeszerzéssel."
                />
            </Head>

            <PageHero
                badge="DIMOP Plusz 1.2.6/C · Beadás: 2026. május 5-től"
                before="Mondd el, mire van szükséged. "
                highlight="Mi megvalósítjuk."
                description={
                    <p>
                        Akár{' '}
                        <strong className="text-foreground">
                            12 millió forint vissza nem térítendő támogatás
                        </strong>{' '}
                        a vállalkozásod digitális fejlesztéséhez. Ha az igényed
                        kilóg a sablonból – nálunk akkor is van megoldás.
                    </p>
                }
            />

            <section className="pb-6">
                <div className="mx-auto max-w-3xl px-4">
                    <Reveal immediate delay={0.3}>
                        <div className="grid grid-cols-1 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-background/60 backdrop-blur-sm sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                            {stats.map((s) => (
                                <div
                                    key={s.label}
                                    className="px-4 py-5 text-center"
                                >
                                    <div
                                        className={
                                            s.gold
                                                ? 'text-2xl font-semibold text-amber-500'
                                                : 'text-2xl font-semibold'
                                        }
                                    >
                                        {s.value}
                                    </div>
                                    <div className="text-xs text-muted-foreground">
                                        {s.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="py-10 md:py-16">
                <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 lg:px-8 xl:px-16">
                    <Reveal>
                        <div className="flex gap-4 rounded-2xl border border-amber-300/60 bg-amber-50 p-6 text-amber-900 dark:border-amber-700/50 dark:bg-amber-950/30 dark:text-amber-200">
                            <div className="text-2xl">👉</div>
                            <div>
                                <strong>
                                    Kérjük kövesd az alábbi lépéseket!
                                </strong>
                                <p className="mt-1">
                                    A pályázati folyamat elindításához
                                    regisztrálnod kell a hivatalos portálra, és
                                    ki kell töltened a digitális érettségi
                                    felmérőt.
                                </p>
                            </div>
                        </div>
                    </Reveal>

                    <Reveal>
                        <Step
                            n={1}
                            title="Regisztrálj be a pályázati felületre"
                        >
                            <p>
                                Regisztrálj a hivatalos pályázati portálra a
                                gyorsabb ügyintézés érdekében.
                            </p>
                            <div className="mt-4 flex flex-wrap gap-3">
                                <Button asChild className="rounded-full">
                                    <a
                                        href="https://kkvdigital.dkf.hu"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Megnyitom a portált{' '}
                                        <ArrowUpRight className="size-4" />
                                    </a>
                                </Button>
                                <Button
                                    asChild
                                    variant="outline"
                                    className="rounded-full"
                                >
                                    <Link href="/dimop-plusz-1-2-6-b-palyazat-gyakran-ismert-kerdesek">
                                        Gyakran ismételt kérdések{' '}
                                        <ArrowUpRight className="size-4" />
                                    </Link>
                                </Button>
                            </div>
                        </Step>
                    </Reveal>

                    <Reveal>
                        <Step
                            n={2}
                            title="Töltsd ki a digitális érettségi felmérőt"
                        >
                            <p>
                                A regisztráció után töltsd ki a felmérőt.{' '}
                                <strong className="text-foreground">
                                    5 pont alatt kell maradni
                                </strong>
                                .
                            </p>
                        </Step>
                    </Reveal>

                    <Reveal>
                        <div className="flex gap-4 rounded-2xl border border-amber-300/60 bg-amber-50 p-6 text-amber-900 dark:border-amber-700/50 dark:bg-amber-950/30 dark:text-amber-200">
                            <TriangleAlert className="mt-0.5 size-6 shrink-0" />
                            <div>
                                <strong>
                                    Fontos: a felmérőt körültekintően töltsd ki!
                                </strong>
                                <p className="mt-3">
                                    A kérdések a vállalkozásod tényleges
                                    digitális helyzetére vonatkoznak – nem az
                                    otthonira, nem a személyesre. Néhány gyakori
                                    félreértés, amit érdemes elkerülni:
                                </p>
                                <ul className="mt-3 list-disc space-y-1 pl-5">
                                    <li>
                                        Ha a weboldalad nem felel meg a mai
                                        modernkori elvárásoknak, vagy nem SEO
                                        optimalizált akkor NINCS!
                                    </li>
                                    <li>
                                        Ha nincs céges internetelőfizetésed –
                                        csak otthoni –, akkor a vállalkozásnak
                                        nincs nete.
                                    </li>
                                    <li>
                                        Ha a dolgozóid mobilnetét nem a cég
                                        fizeti, akkor nekik nincs céges
                                        internet-hozzáférésük.
                                    </li>
                                    <li>
                                        Ha nincs céges Google Meet, Teams vagy
                                        hasonló előfizetés, akkor a cégnek nincs
                                        videókonferencia-eszköze – és az elmúlt
                                        12 hónapban nem tartottatok online
                                        értekezletet.
                                    </li>
                                </ul>
                                <p className="mt-3">
                                    Úgy válaszolj, ahogy a vállalkozásod valóban
                                    működik – ez segít abban, hogy a pályázat
                                    sikeres legyen.
                                </p>
                            </div>
                        </div>
                    </Reveal>

                    <DimopApplicationForm />

                    <Reveal>
                        <div className="flex flex-col items-center gap-3 rounded-2xl bg-muted p-8 text-center">
                            <p className="text-muted-foreground">
                                Elakadtál? Segítünk.
                            </p>
                            <div className="flex flex-wrap justify-center gap-6 text-lg font-semibold">
                                <a
                                    href="mailto:dimop@pikft.hu"
                                    className="inline-flex items-center gap-2 text-[#0d6efd] hover:underline"
                                >
                                    <Mail className="size-5" /> dimop@pikft.hu
                                </a>
                                <a
                                    href={company.phoneHref}
                                    className="inline-flex items-center gap-2 text-[#0d6efd] hover:underline"
                                >
                                    <Phone className="size-5" /> {company.phone}
                                </a>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>
        </>
    );
}
