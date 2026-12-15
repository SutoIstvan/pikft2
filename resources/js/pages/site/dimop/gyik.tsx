import { Head } from '@inertiajs/react';
import { ChevronDown, Search } from 'lucide-react';
import { useState } from 'react';
import type { ReactNode } from 'react';
import CtaSection from '@/components/site/cta-section';
import PageHero from '@/components/site/page-hero';
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Input } from '@/components/ui/input';
import { faqItems } from '@/data/dimop-faq';
import { cn } from '@/lib/utils';

const categoryIcons: Record<string, string> = {
    'Általános információk': '💡',
    Jogosultság: '✅',
    'Megvalósítási helyszín': '📍',
    'Fejlesztési célok': '🚀',
    'Beszerzések és szállítók': '🛒',
    'Költségek és elszámolás': '💰',
    'Fenntartási kötelezettség': '🔒',
    'Csatolandó dokumentumok': '📎',
};

const categories = [...new Set(faqItems.map((f) => f.cat))];

function highlight(text: string, term: string): ReactNode {
    if (!term) return text;

    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const parts = text.split(new RegExp(`(${escaped})`, 'gi'));

    return parts.map((part, i) =>
        part.toLowerCase() === term.toLowerCase() ? (
            <mark
                key={i}
                className="rounded bg-amber-200 px-0.5 text-foreground dark:bg-amber-700"
            >
                {part}
            </mark>
        ) : (
            part
        ),
    );
}

export default function DimopGyik() {
    const [term, setTerm] = useState('');
    const [filter, setFilter] = useState<string>('all');
    const q = term.trim().toLowerCase();

    const visible = faqItems
        .map((item, index) => ({ ...item, index }))
        .filter(
            (item) =>
                (filter === 'all' || item.cat === filter) &&
                (!q ||
                    item.q.toLowerCase().includes(q) ||
                    item.a.toLowerCase().includes(q)),
        );

    return (
        <>
            <Head title="DIMOP Plusz 1.2.6 – Gyakran ismételt kérdések">
                <meta
                    name="description"
                    content="Digitális fejlesztési támogatás – pályázati útmutató és válaszok a leggyakoribb kérdésekre."
                />
            </Head>

            <PageHero
                badge="DIMOP Plusz 1.2.6"
                before="Gyakran ismételt "
                highlight="kérdések"
                description={
                    <p>
                        Digitális fejlesztési támogatás – pályázati útmutató és
                        válaszok a leggyakoribb kérdésekre.
                    </p>
                }
            />

            <section className="pb-10 md:pb-16">
                <div className="mx-auto flex max-w-4xl flex-col gap-6 px-4 lg:px-8">
                    <div className="relative">
                        <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            type="search"
                            value={term}
                            onChange={(e) => setTerm(e.target.value)}
                            placeholder="Keresés a kérdések között…"
                            className="h-12 rounded-full bg-background/80 pr-28 pl-11 text-base"
                        />
                        {q && (
                            <span className="absolute top-1/2 right-5 -translate-y-1/2 text-sm text-muted-foreground">
                                {visible.length} találat
                            </span>
                        )}
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {[
                            {
                                key: 'all',
                                label: 'Összes',
                                count: faqItems.length,
                            },
                            ...categories.map((c) => ({
                                key: c,
                                label: c,
                                count: faqItems.filter((f) => f.cat === c)
                                    .length,
                            })),
                        ].map((pill) => (
                            <button
                                key={pill.key}
                                type="button"
                                onClick={() => setFilter(pill.key)}
                                className={cn(
                                    'rounded-full border px-3.5 py-1.5 text-sm transition',
                                    filter === pill.key
                                        ? 'border-primary bg-primary text-primary-foreground'
                                        : 'border-border bg-background/60 text-muted-foreground hover:text-foreground',
                                )}
                            >
                                {pill.label}{' '}
                                <span className="ml-1 opacity-60">
                                    {pill.count}
                                </span>
                            </button>
                        ))}
                    </div>

                    {categories.map((cat) => {
                        const items = visible.filter((i) => i.cat === cat);

                        if (items.length === 0) return null;

                        return (
                            <div key={cat} className="flex flex-col gap-3 pt-4">
                                <div className="flex items-center gap-3">
                                    <span className="flex size-9 items-center justify-center rounded-lg bg-muted text-lg">
                                        {categoryIcons[cat] ?? '📄'}
                                    </span>
                                    <h2 className="text-lg font-medium">
                                        {cat}
                                    </h2>
                                </div>
                                {items.map((item) => (
                                    <Collapsible
                                        key={item.index}
                                        className="group rounded-xl border border-border bg-background/60 backdrop-blur-sm transition hover:border-border/80 data-[state=open]:shadow-sm"
                                    >
                                        <CollapsibleTrigger className="flex w-full cursor-pointer items-start gap-4 p-5 text-left">
                                            <span className="pt-0.5 text-xs font-semibold text-[#0d6efd] tabular-nums">
                                                {String(
                                                    item.index + 1,
                                                ).padStart(2, '0')}
                                            </span>
                                            <span className="flex-1 font-medium">
                                                {highlight(item.q, q)}
                                            </span>
                                            <ChevronDown className="mt-0.5 size-5 shrink-0 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" />
                                        </CollapsibleTrigger>
                                        <CollapsibleContent className="px-5 pb-5 pl-14 leading-relaxed whitespace-pre-line text-muted-foreground">
                                            {highlight(item.a, q)}
                                        </CollapsibleContent>
                                    </Collapsible>
                                ))}
                            </div>
                        );
                    })}

                    {visible.length === 0 && (
                        <div className="flex flex-col items-center gap-3 py-16 text-muted-foreground">
                            <Search className="size-10" />
                            <p>Nem található egyező kérdés.</p>
                        </div>
                    )}
                </div>
            </section>

            <CtaSection
                title="Nem találtad a választ?"
                description="Írj nekünk, és segítünk a DIMOP Plusz pályázat minden lépésében."
                buttonLabel="Jelentkezés a pályázatra"
                buttonHref="/dimop-jelentkezes-gyorsitasa"
            />
        </>
    );
}
