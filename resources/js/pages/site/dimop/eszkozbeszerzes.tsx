import { Head, Link } from '@inertiajs/react';
import {
    ChevronDown,
    ClipboardList,
    FileCheck,
    Mail,
    Phone,
    Search,
    ShoppingCart,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import {
    accepts,
    CART_KEY,
    cartTotals,
    clampQty,
    compareFacetValues,
    diff,
    facetLabels,
    feature,
    ft,
    MAX_QTY,
    PREFS_KEY,
    tabLabel,
    track,
} from '@/components/site/dimop/catalog/catalog';
import type {
    BudgetFilter,
    CartState,
    CatalogTab,
    DimopProduct,
    FacetSelection,
    PriceMode,
    Program,
    SortOrder,
} from '@/components/site/dimop/catalog/catalog';
import FacetFilters from '@/components/site/dimop/catalog/facet-filters';
import type { FacetGroup } from '@/components/site/dimop/catalog/facet-filters';
import ProcurementPlan from '@/components/site/dimop/catalog/procurement-plan';
import ProductCard from '@/components/site/dimop/catalog/product-card';
import QuoteDialog from '@/components/site/dimop/catalog/quote-dialog';
import CatalogHero from '@/components/site/dimop/catalog/catalog-hero';
import Reveal from '@/components/site/reveal';
import Section from '@/components/site/section';
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Input } from '@/components/ui/input';
import { company } from '@/data/site';
import { cn } from '@/lib/utils';

type PageProps = {
    products: DimopProduct[];
    tabs: CatalogTab[];
    category: string;
    slug: string;
    base: string;
    title: string;
    heading: string;
    description: string;
    canonical: string;
    live: boolean;
};

const selectClass =
    'border-input flex h-9 w-full rounded-md border bg-background px-3 py-1 text-base shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 md:text-sm dark:bg-input/30';

/** Below the fixed navbar; matches the list's scroll-mt-24. */
const LIST_OFFSET = 96;

const faq = [
    {
        q: 'Hogyan kérhetek árajánlatot?',
        a: 'Állítsd be a darabszámokat, tedd kosárba az eszközöket, majd nyisd meg az ajánlatkérést. Munkatársunk ellenőrzi a tételeket. A PDF-ajánlatot jóváhagyás után küldjük.',
    },
    {
        q: 'Mit jelent a mintakeret a C konstrukciónál?',
        a: 'Összehasonlításként a B konstrukció nettó egységkereteit használjuk. A fennmaradó összeget és a ráfizetést bruttó értéken mutatjuk. A tényleges keretet a támogatói okirat alapján egyeztetjük.',
    },
    {
        q: 'Mit mutat a kereten felüli összeg?',
        a: 'A termékenkénti egységkeret feletti összegeket adjuk össze. Egy olcsóbb eszköz nem csökkenti egy másik túllépését.',
    },
];

const prefOptions = {
    program: ['B-26', 'C-26'],
    mode: ['Nettó', 'Bruttó'],
    budget: ['all', 'within', 'over'],
    sort: ['asc', 'desc'],
} as const;

/** Reads a saved select value, if it is still a valid option. */
function readPref<K extends keyof typeof prefOptions>(
    key: K,
): (typeof prefOptions)[K][number] | null {
    try {
        const value = sessionStorage.getItem(PREFS_KEY + key);

        return (prefOptions[key] as readonly string[]).includes(value ?? '')
            ? (value as (typeof prefOptions)[K][number])
            : null;
    } catch {
        return null;
    }
}

function readCart(): CartState {
    try {
        const saved: unknown = JSON.parse(
            localStorage.getItem(CART_KEY) ?? 'null',
        );

        if (!saved || typeof saved !== 'object') return {};

        return Object.fromEntries(
            Object.entries(saved)
                .map(([sku, q]) => [sku, clampQty(q)] as const)
                .filter(([, q]) => q > 0),
        );
    } catch {
        return {};
    }
}

export default function DimopEszkozbeszerzes({
    products,
    tabs,
    category,
    slug,
    base,
    title,
    heading,
    description,
    canonical,
    live,
}: PageProps) {
    const [program, setProgram] = useState<Program>('B-26');
    const [mode, setMode] = useState<PriceMode>('Nettó');
    const [budget, setBudget] = useState<BudgetFilter>('all');
    const [sort, setSort] = useState<SortOrder>('asc');
    const [query, setQuery] = useState('');
    const [cart, setCart] = useState<CartState>({});
    const [restored, setRestored] = useState(false);
    const [quoteOpen, setQuoteOpen] = useState(false);
    // Facet selections belong to one category and reset when switching tabs.
    const [selection, setSelection] = useState<{
        category: string;
        values: FacetSelection;
    }>({ category, values: {} });
    const selected = selection.category === category ? selection.values : {};

    // After a filter change, bring the start of the (shorter) list back into view
    // when the user has already scrolled past it, e.g. at the end of the list.
    const listRef = useRef<HTMLDivElement>(null);
    const revealPending = useRef(false);
    const revealList = () => {
        revealPending.current = true;
    };

    useEffect(() => {
        if (!revealPending.current) return;

        revealPending.current = false;
        const el = listRef.current;

        if (!el || el.getBoundingClientRect().top >= LIST_OFFSET) return;

        el.scrollIntoView({
            block: 'start',
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)')
                .matches
                ? 'auto'
                : 'smooth',
        });
    });

    // Browser storage is only read after hydration (the page is server-rendered).
    useEffect(() => {
        setProgram((v) => readPref('program') ?? v);
        setMode((v) => readPref('mode') ?? v);
        setBudget((v) => readPref('budget') ?? v);
        setSort((v) => readPref('sort') ?? v);
        setCart(readCart());
        setRestored(true);
    }, []);

    useEffect(() => {
        if (!restored) return;

        try {
            sessionStorage.setItem(PREFS_KEY + 'program', program);
            sessionStorage.setItem(PREFS_KEY + 'mode', mode);
            sessionStorage.setItem(PREFS_KEY + 'budget', budget);
            sessionStorage.setItem(PREFS_KEY + 'sort', sort);
        } catch {
            // Storage can be unavailable (private mode); preferences are optional.
        }
    }, [restored, program, mode, budget, sort]);

    useEffect(() => {
        if (!restored) return;

        try {
            localStorage.setItem(CART_KEY, JSON.stringify(cart));
        } catch {
            // The cart then only lives until the page is closed.
        }
    }, [restored, cart]);

    // Filtering, in the same order as the original catalog.
    const term = query.toLowerCase().trim();
    const matches = products.filter(
        (p) =>
            (budget === 'all' ||
                (budget === 'within' ? diff(p) <= 0 : diff(p) > 0)) &&
            [p.name, p.sku, p.spec].join(' ').toLowerCase().includes(term),
    );
    const scope = products.filter((p) => p.type === category);
    const rows = matches.filter((p) => p.type === category);

    const facetGroups: FacetGroup[] = Object.entries(facetLabels).flatMap(
        ([key, groupTitle]) => {
            const values = [
                ...new Set(
                    scope
                        .map((p) => feature(p, key))
                        .filter((v): v is string => !!v),
                ),
            ].sort(compareFacetValues);

            if (!values.length) return [];

            const pool = rows.filter((p) => accepts(p, selected, key));

            return [
                {
                    key,
                    title: groupTitle,
                    values: values.map((value) => ({
                        value,
                        count: pool.filter((p) => feature(p, key) === value)
                            .length,
                        checked: selected[key]?.includes(value) ?? false,
                    })),
                },
            ];
        },
    );

    const direction = sort === 'desc' ? -1 : 1;
    const list = rows
        .filter((p) => accepts(p, selected))
        .sort((a, b) => direction * (a.net - b.net));

    const totals = cartTotals(products, cart);

    const toggleFacet = (key: string, value: string, checked: boolean) => {
        const current = new Set(selected[key] ?? []);

        if (checked) current.add(value);
        else current.delete(value);

        const values = { ...selected };

        if (current.size) values[key] = [...current];
        else delete values[key];

        setSelection({ category, values });
        revealList();
    };

    const clearFacets = () => {
        setSelection({ category, values: {} });
        revealList();
    };

    const resetFilters = () => {
        setSelection({ category, values: {} });
        setQuery('');
        setBudget('all');
        revealList();
    };

    const addToCart = (p: DimopProduct, qty: number) => {
        const current = cart[p.sku] ?? 0;

        if (current + qty > MAX_QTY) {
            toast.error(
                `Egy tételből legfeljebb ${MAX_QTY} darab választható.`,
            );

            return;
        }

        setCart({ ...cart, [p.sku]: current + qty });
        toast.success(`${p.name} · ${qty} db a beszerzési tervbe került.`);
        track('add_to_cart', category, program);
    };

    const changeQty = (sku: string, delta: number) => {
        const next = clampQty((cart[sku] ?? 0) + delta);
        const updated = { ...cart };

        if (next) updated[sku] = next;
        else delete updated[sku];

        setCart(updated);
    };

    const openQuote = () => {
        setQuoteOpen(true);
        track('begin_checkout', category, program);
    };

    // SEO, as on the original page.
    const categoryItems = [...scope].sort((a, b) => a.net - b.net);
    const crumbs: [string, string][] = [
        ['Kezdőlap', 'https://pikft.hu/'],
        ['DIMOP Plusz eszközbeszerzés', 'https://pikft.hu' + base],
        ...(slug ? [[category, canonical] as [string, string]] : []),
    ];
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        url: canonical,
        name: heading,
        description,
        inLanguage: 'hu-HU',
        publisher: {
            '@type': 'Organization',
            name: 'Paksi Informatika',
            url: 'https://pikft.hu/',
            email: 'dimop@pikft.hu',
            telephone: '+36707021252',
        },
        breadcrumb: {
            '@type': 'BreadcrumbList',
            itemListElement: crumbs.map(([name, item], i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name,
                item,
            })),
        },
        mainEntity: {
            '@type': 'ItemList',
            name: category,
            numberOfItems: categoryItems.length,
            itemListElement: categoryItems.map((p, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: `${p.name} · ${p.sku}`,
                image: `https://pikft.hu/dimop-images/${p.image}.webp`,
            })),
        },
    };
    const ogImage = categoryItems[0];

    return (
        <>
            <Head title={title}>
                <meta name="description" content={description} />
                <meta
                    name="robots"
                    content={
                        live
                            ? 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1'
                            : 'noindex,nofollow'
                    }
                />
                <link rel="canonical" href={canonical} />
                <meta property="og:url" content={canonical} />
                <meta property="og:type" content="website" />
                <meta property="og:locale" content="hu_HU" />
                <meta property="og:site_name" content="Paksi Informatika" />
                <meta
                    property="og:title"
                    content={`${title} | Paksi Informatika`}
                />
                <meta property="og:description" content={description} />
                <meta name="twitter:card" content="summary_large_image" />
                {ogImage && (
                    <meta
                        property="og:image"
                        content={`https://pikft.hu/dimop-images/${ogImage.image}.webp`}
                    />
                )}
                {ogImage && (
                    <meta property="og:image:alt" content={ogImage.name} />
                )}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
                    }}
                />
            </Head>

            <div className="mx-auto max-w-7xl px-4 pt-4 lg:px-8 xl:px-16">
                <Breadcrumb>
                    <BreadcrumbList>
                        <BreadcrumbItem>
                            <BreadcrumbLink asChild>
                                <Link href="/">Kezdőlap</Link>
                            </BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator />
                        {slug ? (
                            <>
                                <BreadcrumbItem>
                                    <BreadcrumbLink asChild>
                                        <Link href={base}>
                                            DIMOP Plusz eszközbeszerzés
                                        </Link>
                                    </BreadcrumbLink>
                                </BreadcrumbItem>
                                <BreadcrumbSeparator />
                                <BreadcrumbItem>
                                    <BreadcrumbPage>{category}</BreadcrumbPage>
                                </BreadcrumbItem>
                            </>
                        ) : (
                            <BreadcrumbItem>
                                <BreadcrumbPage>
                                    DIMOP Plusz eszközbeszerzés
                                </BreadcrumbPage>
                            </BreadcrumbItem>
                        )}
                    </BreadcrumbList>
                </Breadcrumb>
            </div>

            <CatalogHero heading={heading} description={description} />

            {/* Program, price view and paperwork */}
            <section className="pb-6">
                <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 lg:px-8 xl:px-16">
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
                        <div className="grid grid-cols-2 content-center gap-4 rounded-2xl border border-border bg-background/60 p-5 backdrop-blur-sm lg:grid-cols-1">
                            <label className="flex flex-col gap-2 text-sm font-medium">
                                Konstrukció
                                <select
                                    className={selectClass}
                                    value={program}
                                    onChange={(e) =>
                                        setProgram(e.target.value as Program)
                                    }
                                >
                                    <option>B-26</option>
                                    <option>C-26</option>
                                </select>
                            </label>
                            <label className="flex flex-col gap-2 text-sm font-medium">
                                Árnézet
                                <select
                                    className={selectClass}
                                    value={mode}
                                    onChange={(e) =>
                                        setMode(e.target.value as PriceMode)
                                    }
                                >
                                    <option>Nettó</option>
                                    <option>Bruttó</option>
                                </select>
                            </label>
                        </div>

                        <div className="grid grid-cols-1 gap-4 rounded-2xl border border-sky-200 bg-sky-50 p-5 text-sky-950 md:grid-cols-2 dark:border-sky-800/50 dark:bg-sky-950/30 dark:text-sky-100">
                            <h2 className="text-lg leading-snug font-medium md:col-span-2">
                                Minden géphez kitöltve adjuk át az elszámolási
                                dokumentumokat
                            </h2>
                            <div className="flex gap-3">
                                <ClipboardList className="mt-0.5 size-5 shrink-0 text-[#0d6efd]" />
                                <div>
                                    <h3 className="font-medium text-[#0d6efd]">
                                        Eszköznyilvántartás
                                    </h3>
                                    <p className="text-sm">
                                        A felhívás 3. mellékletének mintáját
                                        követjük. Rögzítjük a gép nevét, típusát
                                        és gyári számát, a beszerzés dátumát, a
                                        szállító nevét és a megrendelés számát.
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <FileCheck className="mt-0.5 size-5 shrink-0 text-[#0d6efd]" />
                                <div>
                                    <h3 className="font-medium text-[#0d6efd]">
                                        Üzembe helyezési jegyzőkönyv
                                    </h3>
                                    <p className="text-sm">
                                        Gépenként külön jegyzőkönyvet készítünk,
                                        és mindegyiket a nyilvántartás megfelelő
                                        sorához rendeljük. Így minden tételhez
                                        meglesz a hozzá tartozó igazolás.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <p className="rounded-2xl border border-amber-300/60 bg-amber-50 px-5 py-3 text-sm text-amber-900 dark:border-amber-700/50 dark:bg-amber-950/30 dark:text-amber-200">
                        {!live && (
                            <strong>
                                TESZTOLDAL · Kizárólag kitalált adatokat
                                használj.{' '}
                            </strong>
                        )}
                        Az árak tájékoztató jellegűek. A készletet, az árat és a
                        pályázati feltételeket ajánlatadás előtt ellenőrizzük.{' '}
                        {program === 'C-26'
                            ? 'A C konstrukciónál is a B nettó kereteivel számolunk összehasonlításként. A tényleges keretedet a támogatói okirat alapján egyeztetjük.'
                            : 'A számítás a B konstrukció nettó egységkeretein alapul.'}{' '}
                        A keretkülönbség nem kifizetendő támogatás.
                    </p>
                </div>
            </section>

            {/* Catalog */}
            <section className="pb-10 md:pb-16">
                <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 lg:px-8 xl:px-16">
                    <div
                        className="flex flex-col gap-4 rounded-2xl border border-border bg-background/60 p-4 backdrop-blur-sm"
                        aria-label="Termékszűrők"
                    >
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                            <div className="relative flex-1">
                                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                    type="search"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder="Keresés név vagy cikkszám alapján"
                                    aria-label="Keresés"
                                    className="pl-9"
                                />
                            </div>
                            <label className="flex items-center gap-2 text-sm font-medium">
                                Keret
                                <select
                                    className={cn(selectClass, 'sm:w-44')}
                                    value={budget}
                                    onChange={(e) => {
                                        setBudget(
                                            e.target.value as BudgetFilter,
                                        );
                                        revealList();
                                    }}
                                >
                                    <option value="all">Minden termék</option>
                                    <option value="within">
                                        Kereten belül
                                    </option>
                                    <option value="over">Keret felett</option>
                                </select>
                            </label>
                            <Button
                                variant="outline"
                                className="rounded-full"
                                onClick={resetFilters}
                            >
                                Szűrők törlése
                            </Button>
                        </div>

                        <nav
                            className="grid grid-cols-2 gap-2 sm:grid-cols-4 xl:grid-cols-8"
                            aria-label="Kategóriák"
                        >
                            {tabs.map((tab) => {
                                const active = tab.type === category;

                                return (
                                    <Link
                                        key={tab.slug}
                                        href={`${base}/${tab.slug}`}
                                        preserveState
                                        preserveScroll
                                        aria-current={
                                            active
                                                ? slug
                                                    ? 'page'
                                                    : 'true'
                                                : undefined
                                        }
                                        className={cn(
                                            'flex items-center justify-between gap-2 rounded-full border px-3.5 py-2 text-sm font-medium transition',
                                            active
                                                ? 'border-primary bg-primary text-primary-foreground'
                                                : 'border-border bg-background/60 text-muted-foreground hover:text-foreground',
                                        )}
                                    >
                                        {tabLabel(tab.type)}
                                        <span className="text-xs tabular-nums opacity-70">
                                            {
                                                matches.filter(
                                                    (p) => p.type === tab.type,
                                                ).length
                                            }
                                        </span>
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>

                    <div className="relative grid grid-cols-1 items-start gap-5 lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[220px_minmax(0,1fr)_270px] 3xl:grid-cols-[220px_minmax(0,1fr)]">
                        <FacetFilters
                            groups={facetGroups}
                            hasSelection={Object.keys(selected).length > 0}
                            onToggle={toggleFacet}
                            onClear={clearFacets}
                            className="lg:sticky lg:top-24 lg:row-span-2 xl:row-span-1"
                        />

                        <div
                            ref={listRef}
                            className="flex min-w-0 scroll-mt-24 flex-col gap-4"
                        >
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <h2 className="text-2xl font-medium">
                                    {category}{' '}
                                    <small
                                        className="text-base text-muted-foreground"
                                        aria-live="polite"
                                    >
                                        ({list.length})
                                    </small>
                                </h2>
                                <select
                                    className={cn(selectClass, 'w-auto')}
                                    value={sort}
                                    aria-label="Rendezés"
                                    onChange={(e) => {
                                        setSort(e.target.value as SortOrder);
                                        revealList();
                                    }}
                                >
                                    <option value="asc">
                                        Ár szerint növekvő
                                    </option>
                                    <option value="desc">
                                        Ár szerint csökkenő
                                    </option>
                                </select>
                            </div>

                            {list.length ? (
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 3xl:grid-cols-3">
                                    {list.map((p, i) => (
                                        <ProductCard
                                            key={p.sku}
                                            product={p}
                                            mode={mode}
                                            eager={i < 3}
                                            onAdd={(qty) => addToCart(p, qty)}
                                        />
                                    ))}
                                </div>
                            ) : (
                                <p className="rounded-2xl border border-dashed border-border p-8 text-center text-muted-foreground">
                                    Nincs találat. Próbálj másik szűrőt.
                                </p>
                            )}
                        </div>

                        {/* From 1800px the cart sits outside the page width, in the right margin. */}
                        <div className="xl:self-stretch 3xl:absolute 3xl:inset-y-0 3xl:left-full 3xl:ml-5 3xl:w-[270px]">
                            <ProcurementPlan
                                totals={totals}
                                program={program}
                                mode={mode}
                                onChange={changeQty}
                                onRequestQuote={openQuote}
                                className="[scrollbar-width:thin] xl:sticky xl:top-24 xl:max-h-[calc(100vh-7rem)] xl:overflow-y-auto"
                            />
                        </div>
                    </div>
                </div>
            </section>

            <Section
                badge="Minősített beszállító"
                title="DIMOP Plusz ajánlatkérés minősített beszállítótól"
                description="A Paksi Informatika a B és a C konstrukcióhoz is ad ajánlatot. A beszerzési tervben több kategória termékeit is összeválogathatod."
            >
                <div className="flex w-full flex-col gap-3">
                    {faq.map((item) => (
                        <Reveal key={item.q}>
                            <Collapsible className="group rounded-xl border border-border bg-background/60 backdrop-blur-sm data-[state=open]:shadow-sm">
                                <CollapsibleTrigger className="flex w-full cursor-pointer items-start gap-4 p-5 text-left">
                                    <span className="flex-1 font-medium">
                                        {item.q}
                                    </span>
                                    <ChevronDown className="mt-0.5 size-5 shrink-0 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" />
                                </CollapsibleTrigger>
                                <CollapsibleContent className="px-5 pb-5 leading-relaxed text-muted-foreground">
                                    {item.a}
                                </CollapsibleContent>
                            </Collapsible>
                        </Reveal>
                    ))}
                    <p className="pt-2 text-center text-sm text-muted-foreground">
                        A gyártói képek illusztrációk. A pontos konfigurációt a
                        cikkszám alapján egyeztetjük.
                    </p>
                    <Reveal>
                        <div className="mt-4 flex flex-col items-center gap-3 rounded-2xl bg-muted p-8 text-center">
                            <p className="text-muted-foreground">
                                Kérdésed van az eszközbeszerzéssel kapcsolatban?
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
            </Section>

            {totals.count > 0 && (
                <a
                    href="#cart"
                    className="fixed inset-x-4 bottom-4 z-40 flex items-center justify-center gap-2 rounded-full bg-[#0d6efd] px-5 py-3 font-medium text-white shadow-lg xl:hidden"
                >
                    <ShoppingCart className="size-4" />
                    Kosár ({totals.count}) ·{' '}
                    {ft(mode === 'Bruttó' ? totals.gross : totals.net)}
                </a>
            )}

            <QuoteDialog
                open={quoteOpen}
                onOpenChange={setQuoteOpen}
                program={program}
                onProgramChange={setProgram}
                totals={totals}
                onSubmitted={() => {
                    setCart({});
                    track('generate_lead', category, program);
                }}
            />
        </>
    );
}
