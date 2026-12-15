import {
    ArrowRight,
    Check,
    ChevronDown,
    CircleHelp,
    Gift,
    Mail,
    Phone,
    Sparkles,
    X,
} from 'lucide-react';
import type { ReactNode } from 'react';
import ContactForm from '@/components/site/contact-form';
import PageHero from '@/components/site/page-hero';
import Reveal from '@/components/site/reveal';
import Section from '@/components/site/section';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { company } from '@/data/site';
import { cn } from '@/lib/utils';

type Heading = { badge?: string; title: string; lead?: ReactNode };

export type LandingPackage = {
    category: string;
    name: string;
    sub: string;
    tags: string[];
    featured?: boolean;
    forList: string[];
    parts: { title: string; sub: string; items: string[] }[];
    prices: { label: string; value: string }[];
    note?: string;
    cta: string;
};

export type LandingContent = {
    hero: {
        badge: string;
        before?: string;
        highlight: string;
        after?: string;
        lead: ReactNode;
        bullets?: string[];
        buttons: {
            label: string;
            href: string;
            variant?: 'default' | 'outline';
        }[];
        stats: { value: string; label: string; gold?: boolean }[];
        note?: ReactNode;
    };
    trust?: { title: string; text: string }[];
    help?: Heading & {
        box?: { title: string; sub: string; text: string };
        steps: { title: string; text?: string; icon?: string }[];
    };
    banner?: { title: string; text: ReactNode; cta: string };
    areas: Heading & {
        cards: { icon: string; title: string; items: string[] }[];
        note?: ReactNode;
    };
    process: Heading & { steps: { title: string; text: string }[] };
    eligibility: Heading & {
        yes: { title: string; items: string[] };
        other: { title: string; items: string[]; variant: 'no' | 'unsure' };
        note: ReactNode;
    };
    packages: Heading & {
        items: LandingPackage[];
        custom: { title: string; text: ReactNode; cta: string };
    };
    why: Heading & { cards: { title: string; text: string }[] };
    faq: Heading & { items: { q: string; a: string }[] };
    contact: Heading & {
        bullets: string[];
        deadline?: string;
        formTitle: string;
        formLead?: string;
        submitLabel: string;
        /** Simple contact form (name, company, phone, e-mail, message) instead of the DIMOP lead form. */
        simpleForm?: boolean;
    };
    partners?: { src: string; alt: string }[];
    order: (
        | 'trust'
        | 'help'
        | 'banner'
        | 'areas'
        | 'process'
        | 'eligibility'
        | 'packages'
        | 'why'
        | 'faq'
        | 'contact'
        | 'partners'
    )[];
};

function AnchorButton({
    href,
    label,
    variant = 'default',
    className,
}: {
    href: string;
    label: string;
    variant?: 'default' | 'outline';
    className?: string;
}) {
    return (
        <Button
            asChild
            variant={variant}
            className={cn('h-12 rounded-full px-6', className)}
        >
            <a href={href}>
                {label} <ArrowRight className="size-4" />
            </a>
        </Button>
    );
}

function Hero({ hero }: { hero: LandingContent['hero'] }) {
    return (
        <>
            <PageHero
                badge={hero.badge}
                before={hero.before}
                highlight={hero.highlight}
                after={hero.after}
                description={
                    <div className="flex flex-col gap-4">
                        <div>{hero.lead}</div>
                        {hero.bullets && (
                            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
                                {hero.bullets.map((b) => (
                                    <li
                                        key={b}
                                        className="inline-flex items-center gap-1.5"
                                    >
                                        <Check className="size-4 text-emerald-500" />{' '}
                                        {b}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                }
            >
                {hero.buttons.map((b) => (
                    <AnchorButton
                        key={b.label}
                        href={b.href}
                        label={b.label}
                        variant={b.variant}
                    />
                ))}
            </PageHero>
            <section className="pb-6">
                <div className="mx-auto max-w-3xl px-4">
                    <Reveal immediate delay={0.3}>
                        <div
                            className={cn(
                                'grid grid-cols-1 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-background/60 backdrop-blur-sm sm:divide-x sm:divide-y-0',
                                hero.stats.length === 2
                                    ? 'sm:grid-cols-2'
                                    : 'sm:grid-cols-3',
                            )}
                        >
                            {hero.stats.map((s) => (
                                <div
                                    key={s.label}
                                    className="px-4 py-5 text-center"
                                >
                                    <div
                                        className={cn(
                                            'text-2xl font-semibold',
                                            s.gold && 'text-amber-500',
                                        )}
                                    >
                                        {s.value}
                                    </div>
                                    <div className="text-xs text-muted-foreground">
                                        {s.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                        {hero.note && (
                            <div className="mt-4 text-center text-sm text-muted-foreground">
                                {hero.note}
                            </div>
                        )}
                    </Reveal>
                </div>
            </section>
        </>
    );
}

function Card({
    children,
    className,
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <div
            className={cn(
                'h-full rounded-xl border border-border bg-background/60 p-6 backdrop-blur-sm md:p-8',
                className,
            )}
        >
            {children}
        </div>
    );
}

function PackageCard({ pkg }: { pkg: LandingPackage }) {
    return (
        <div
            className={cn(
                'relative flex h-full flex-col overflow-hidden rounded-2xl border bg-background/70 backdrop-blur-sm',
                pkg.featured
                    ? 'border-[#0d6efd] shadow-lg shadow-[#0d6efd]/10'
                    : 'border-border',
            )}
        >
            {pkg.featured && (
                <div className="bg-[#0d6efd] py-1.5 text-center text-xs font-semibold tracking-wide text-white uppercase">
                    Legnépszerűbb
                </div>
            )}
            <div className="flex flex-col gap-2 border-b border-border bg-muted/50 p-6">
                <div className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                    {pkg.category}
                </div>
                <h3 className="text-2xl font-semibold">{pkg.name}</h3>
                <p className="text-sm text-muted-foreground">{pkg.sub}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                    {pkg.tags.map((t) => (
                        <Badge
                            key={t}
                            variant="outline"
                            className="font-normal"
                        >
                            {t}
                        </Badge>
                    ))}
                </div>
            </div>
            <div className="flex flex-1 flex-col gap-5 p-6">
                <div>
                    <div className="mb-2 text-sm font-semibold">
                        Neked való, ha…
                    </div>
                    <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
                        {pkg.forList.map((f) => (
                            <li key={f} className="flex gap-2">
                                <Check className="mt-0.5 size-4 shrink-0 text-emerald-500" />{' '}
                                {f}
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="flex flex-col divide-y divide-border rounded-xl border border-border">
                    {pkg.parts.map((part) => (
                        <Collapsible key={part.title} className="group">
                            <CollapsibleTrigger className="flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-left">
                                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#0d6efd]/10 text-[#0d6efd]">
                                    <Check className="size-3.5" />
                                </span>
                                <span className="flex-1">
                                    <span className="block text-sm font-medium">
                                        {part.title}
                                    </span>
                                    <span className="block text-xs text-muted-foreground">
                                        {part.sub}
                                    </span>
                                </span>
                                <ChevronDown className="size-4 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" />
                            </CollapsibleTrigger>
                            <CollapsibleContent>
                                <ul className="list-disc space-y-1 pr-4 pb-3 pl-14 text-sm text-muted-foreground">
                                    {part.items.map((i) => (
                                        <li key={i}>{i}</li>
                                    ))}
                                </ul>
                            </CollapsibleContent>
                        </Collapsible>
                    ))}
                </div>
                <div className="mt-auto flex flex-col gap-1.5 rounded-xl bg-muted/60 p-4 text-sm">
                    {pkg.prices.map((p, i) => (
                        <div
                            key={p.label}
                            className={cn(
                                'flex justify-between gap-4',
                                i === pkg.prices.length - 1 &&
                                    'mt-1 border-t border-border pt-2 font-semibold',
                            )}
                        >
                            <span
                                className={
                                    i === pkg.prices.length - 1
                                        ? ''
                                        : 'text-muted-foreground'
                                }
                            >
                                {p.label}
                            </span>
                            <span className="text-right tabular-nums">
                                {p.value}
                            </span>
                        </div>
                    ))}
                </div>
                {pkg.note && (
                    <div className="flex items-center gap-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                        <Gift className="size-4" /> {pkg.note}
                    </div>
                )}
                <AnchorButton
                    href="#kapcsolat"
                    label={pkg.cta}
                    variant={pkg.featured ? 'default' : 'outline'}
                    className="w-full"
                />
            </div>
        </div>
    );
}

export default function DimopLanding({ content }: { content: LandingContent }) {
    const c = content;

    const sections: Record<LandingContent['order'][number], ReactNode> = {
        trust: c.trust && (
            <section className="py-6">
                <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 lg:grid-cols-4 lg:px-8 xl:px-16">
                    {c.trust.map((t, i) => (
                        <Reveal key={t.title} delay={i * 0.08}>
                            <div className="h-full rounded-xl border border-border bg-background/60 p-5 text-center">
                                <div className="text-xl font-semibold text-[#0d6efd]">
                                    {t.title}
                                </div>
                                <div className="mt-1 text-sm text-muted-foreground">
                                    {t.text}
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>
        ),

        help: c.help && (
            <Section
                badge={c.help.badge}
                title={c.help.title}
                description={c.help.lead}
            >
                <div
                    className={cn(
                        'grid grid-cols-1 gap-5',
                        c.help.box && 'lg:grid-cols-2',
                    )}
                >
                    {c.help.box && (
                        <Reveal className="h-full">
                            <div className="flex h-full flex-col justify-center gap-4 rounded-2xl bg-[#0d6efd] p-8 text-white md:p-10">
                                <Sparkles className="size-8" />
                                <h3 className="text-2xl font-medium">
                                    {c.help.box.title}
                                    <br />
                                    <span className="text-white/80">
                                        {c.help.box.sub}
                                    </span>
                                </h3>
                                <p className="text-white/80">
                                    {c.help.box.text}
                                </p>
                            </div>
                        </Reveal>
                    )}
                    <div
                        className={cn(
                            'grid grid-cols-1 gap-4',
                            !c.help.box && 'md:grid-cols-3',
                        )}
                    >
                        {c.help.steps.map((s, i) => (
                            <Reveal key={s.title} delay={i * 0.08}>
                                <Card className="flex gap-4 md:p-6">
                                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#0d6efd]/10 text-lg font-semibold text-[#0d6efd]">
                                        {s.icon ?? i + 1}
                                    </span>
                                    <div>
                                        {s.icon && (
                                            <div className="text-xs font-semibold text-muted-foreground uppercase">
                                                {i + 1}. lépés
                                            </div>
                                        )}
                                        <h3 className="font-medium">
                                            {s.title}
                                        </h3>
                                        {s.text && (
                                            <p className="mt-1 text-sm text-muted-foreground">
                                                {s.text}
                                            </p>
                                        )}
                                    </div>
                                </Card>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </Section>
        ),

        banner: c.banner && (
            <section className="py-6">
                <div className="mx-auto max-w-7xl px-4 lg:px-8 xl:px-16">
                    <Reveal>
                        <div className="flex flex-col items-start gap-6 rounded-2xl border border-emerald-300/60 bg-emerald-50 p-6 md:flex-row md:items-center md:p-8 dark:border-emerald-800/60 dark:bg-emerald-950/30">
                            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white">
                                <Gift className="size-6" />
                            </span>
                            <div className="flex-1">
                                <h3 className="text-xl font-medium">
                                    {c.banner.title}
                                </h3>
                                <p className="mt-1 text-muted-foreground">
                                    {c.banner.text}
                                </p>
                            </div>
                            <AnchorButton
                                href="#kapcsolat"
                                label={c.banner.cta}
                            />
                        </div>
                    </Reveal>
                </div>
            </section>
        ),

        areas: (
            <Section
                id="mire-kolthetod"
                badge={c.areas.badge}
                title={c.areas.title}
                description={c.areas.lead}
            >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {c.areas.cards.map((card, i) => (
                        <Reveal
                            key={card.title}
                            delay={i * 0.08}
                            className="h-full"
                        >
                            <Card>
                                <div className="mb-4 flex size-11 items-center justify-center rounded-lg bg-muted text-2xl">
                                    {card.icon}
                                </div>
                                <h3 className="mb-3 text-lg font-medium">
                                    {card.title}
                                </h3>
                                <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
                                    {card.items.map((item) => (
                                        <li key={item} className="flex gap-2">
                                            <Check className="mt-0.5 size-4 shrink-0 text-[#0d6efd]" />{' '}
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </Card>
                        </Reveal>
                    ))}
                </div>
                {c.areas.note && (
                    <Reveal>
                        <div className="flex gap-4 rounded-2xl bg-muted p-6 text-muted-foreground">
                            <CircleHelp className="mt-0.5 size-6 shrink-0 text-[#0d6efd]" />
                            <div>{c.areas.note}</div>
                        </div>
                    </Reveal>
                )}
            </Section>
        ),

        process: (
            <Section
                id="folyamat"
                badge={c.process.badge}
                title={c.process.title}
                description={c.process.lead}
            >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {c.process.steps.map((s, i) => (
                        <Reveal
                            key={s.title}
                            delay={i * 0.08}
                            className="h-full"
                        >
                            <Card>
                                <div className="text-4xl font-semibold text-[#0d6efd]/30">
                                    {String(i + 1).padStart(2, '0')}
                                </div>
                                <h3 className="mt-3 text-lg font-medium">
                                    {s.title}
                                </h3>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    {s.text}
                                </p>
                            </Card>
                        </Reveal>
                    ))}
                </div>
            </Section>
        ),

        eligibility: (
            <Section
                id="jogosultsag"
                badge={c.eligibility.badge}
                title={c.eligibility.title}
                description={c.eligibility.lead}
            >
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <Reveal className="h-full">
                        <Card className="border-emerald-300/60 dark:border-emerald-800/60">
                            <h3 className="mb-4 text-lg font-medium text-emerald-700 dark:text-emerald-400">
                                {c.eligibility.yes.title}
                            </h3>
                            <ul className="flex flex-col gap-2.5 text-muted-foreground">
                                {c.eligibility.yes.items.map((item) => (
                                    <li key={item} className="flex gap-3">
                                        <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950">
                                            <Check className="size-3" />
                                        </span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </Card>
                    </Reveal>
                    <Reveal delay={0.1} className="h-full">
                        <Card
                            className={
                                c.eligibility.other.variant === 'no'
                                    ? 'border-red-300/60 dark:border-red-900/60'
                                    : 'border-amber-300/60 dark:border-amber-800/60'
                            }
                        >
                            <h3
                                className={cn(
                                    'mb-4 text-lg font-medium',
                                    c.eligibility.other.variant === 'no'
                                        ? 'text-red-700 dark:text-red-400'
                                        : 'text-amber-700 dark:text-amber-400',
                                )}
                            >
                                {c.eligibility.other.title}
                            </h3>
                            <ul className="flex flex-col gap-2.5 text-muted-foreground">
                                {c.eligibility.other.items.map((item) => (
                                    <li key={item} className="flex gap-3">
                                        <span
                                            className={cn(
                                                'flex size-5 shrink-0 items-center justify-center rounded-full',
                                                c.eligibility.other.variant ===
                                                    'no'
                                                    ? 'bg-red-100 text-red-600 dark:bg-red-950'
                                                    : 'bg-amber-100 text-amber-600 dark:bg-amber-950',
                                            )}
                                        >
                                            {c.eligibility.other.variant ===
                                            'no' ? (
                                                <X className="size-3" />
                                            ) : (
                                                <ArrowRight className="size-3" />
                                            )}
                                        </span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </Card>
                    </Reveal>
                </div>
                <Reveal>
                    <div className="rounded-2xl bg-muted p-6 text-muted-foreground">
                        {c.eligibility.note}
                    </div>
                </Reveal>
            </Section>
        ),

        packages: (
            <Section
                id="csomagok"
                badge={c.packages.badge}
                title={c.packages.title}
                description={c.packages.lead}
                narrow={false}
            >
                <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-3">
                    {c.packages.items.map((pkg, i) => (
                        <Reveal
                            key={pkg.name}
                            delay={i * 0.1}
                            className="h-full"
                        >
                            <PackageCard pkg={pkg} />
                        </Reveal>
                    ))}
                </div>
                <Reveal>
                    <div className="flex flex-col items-start gap-6 rounded-2xl border border-border bg-muted p-6 md:flex-row md:items-center md:p-8">
                        <div className="flex-1">
                            <h3 className="text-xl font-medium">
                                {c.packages.custom.title}
                            </h3>
                            <p className="mt-1 text-muted-foreground">
                                {c.packages.custom.text}
                            </p>
                        </div>
                        <AnchorButton
                            href="#kapcsolat"
                            label={c.packages.custom.cta}
                        />
                    </div>
                </Reveal>
            </Section>
        ),

        why: (
            <Section
                id="miert-mi"
                badge={c.why.badge}
                title={c.why.title}
                description={c.why.lead}
            >
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {c.why.cards.map((card, i) => (
                        <Reveal
                            key={card.title}
                            delay={(i % 3) * 0.08}
                            className="h-full"
                        >
                            <Card>
                                <div className="text-sm font-semibold text-[#0d6efd]">
                                    {String(i + 1).padStart(2, '0')}
                                </div>
                                <h3 className="mt-2 text-lg font-medium">
                                    {card.title}
                                </h3>
                                <p className="mt-1 text-muted-foreground">
                                    {card.text}
                                </p>
                            </Card>
                        </Reveal>
                    ))}
                </div>
            </Section>
        ),

        faq: (
            <Section
                id="gyik"
                badge={c.faq.badge}
                title={c.faq.title}
                description={c.faq.lead}
            >
                <div className="mx-auto flex w-full max-w-3xl flex-col gap-3">
                    {c.faq.items.map((item) => (
                        <Collapsible
                            key={item.q}
                            className="group rounded-xl border border-border bg-background/60 backdrop-blur-sm"
                        >
                            <CollapsibleTrigger className="flex w-full cursor-pointer items-center gap-4 p-5 text-left font-medium">
                                <span className="flex-1">{item.q}</span>
                                <ChevronDown className="size-5 shrink-0 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" />
                            </CollapsibleTrigger>
                            <CollapsibleContent className="px-5 pb-5 leading-relaxed text-muted-foreground">
                                {item.a}
                            </CollapsibleContent>
                        </Collapsible>
                    ))}
                </div>
            </Section>
        ),

        contact: (
            <section id="kapcsolat" className="scroll-mt-24 py-10 md:py-16">
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 lg:grid-cols-5 lg:px-8 xl:px-16">
                    <Reveal className="lg:col-span-2">
                        <div className="flex flex-col gap-5">
                            {c.contact.badge && (
                                <Badge
                                    variant="outline"
                                    className="h-auto w-fit px-3 py-1 text-sm font-normal"
                                >
                                    {c.contact.badge}
                                </Badge>
                            )}
                            <h2 className="text-3xl font-medium md:text-4xl">
                                {c.contact.title}
                            </h2>
                            {c.contact.lead && (
                                <div className="text-muted-foreground">
                                    {c.contact.lead}
                                </div>
                            )}
                            <ul className="flex flex-col gap-2">
                                {c.contact.bullets.map((b) => (
                                    <li key={b} className="flex gap-2">
                                        <Check className="mt-0.5 size-5 shrink-0 text-emerald-500" />{' '}
                                        {b}
                                    </li>
                                ))}
                            </ul>
                            <div className="flex flex-col gap-3 pt-2">
                                <a
                                    href={company.phoneHref}
                                    className="inline-flex items-center gap-3 hover:text-[#0d6efd]"
                                >
                                    <span className="flex size-10 items-center justify-center rounded-lg bg-[#0d6efd]/10 text-[#0d6efd]">
                                        <Phone className="size-5" />
                                    </span>
                                    {company.phone}
                                </a>
                                <a
                                    href={`mailto:${company.email}`}
                                    className="inline-flex items-center gap-3 hover:text-[#0d6efd]"
                                >
                                    <span className="flex size-10 items-center justify-center rounded-lg bg-[#0d6efd]/10 text-[#0d6efd]">
                                        <Mail className="size-5" />
                                    </span>
                                    {company.email}
                                </a>
                                {c.contact.deadline && (
                                    <p className="text-sm text-muted-foreground">
                                        Beadási határidő:{' '}
                                        <strong className="text-foreground">
                                            {c.contact.deadline}
                                        </strong>
                                    </p>
                                )}
                            </div>
                        </div>
                    </Reveal>
                    <Reveal delay={0.1} className="lg:col-span-3">
                        <div className="rounded-2xl border border-border bg-background/70 p-6 backdrop-blur-sm md:p-8">
                            <h3 className="text-xl font-medium">
                                {c.contact.formTitle}
                            </h3>
                            {c.contact.formLead && (
                                <p className="mt-1 text-sm text-muted-foreground">
                                    {c.contact.formLead}
                                </p>
                            )}
                            <div className="mt-6">
                                {c.contact.simpleForm ? (
                                    <ContactForm
                                        service="DIMOP Plusz pályázat"
                                        companyLabel="Cég neve"
                                        submitLabel={c.contact.submitLabel}
                                    />
                                ) : (
                                    <ContactForm
                                        dimop
                                        service="DIMOP Plusz pályázat"
                                        companyLabel="Adószám"
                                        companyPlaceholder="12345678-1-12"
                                        messageLabel="Mire van szükséged? (röviden)"
                                        messagePlaceholder="Pl.: Webshopot szeretnék indítani, ERP rendszert bevezetnénk, vagy csak nem tudom pontosan – segítséget kérek…"
                                        submitLabel={c.contact.submitLabel}
                                    />
                                )}
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>
        ),

        partners: c.partners && (
            <section className="py-10">
                <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-12 px-4">
                    {c.partners.map((p) => (
                        <img
                            key={p.src}
                            src={p.src}
                            alt={p.alt}
                            className="h-16 w-auto object-contain opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0"
                        />
                    ))}
                </div>
            </section>
        ),
    };

    return (
        <>
            <Hero hero={c.hero} />
            {c.order.map((key) => (
                <div key={key}>{sections[key]}</div>
            ))}
        </>
    );
}
