import { Head } from '@inertiajs/react';
import { ChevronDown, ListTree } from 'lucide-react';
import ArrowButton from '@/components/site/arrow-button';
import CtaSection from '@/components/site/cta-section';
import PageHero from '@/components/site/page-hero';
import Prose from '@/components/site/prose';
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { okmHtml, okmToc } from '@/data/okm-content';

function Toc() {
    return (
        <nav className="flex flex-col gap-1 text-sm">
            {okmToc.map((chapter) => (
                <Collapsible key={chapter.id} className="group">
                    <div className="flex items-center gap-1">
                        <a
                            href={`#${chapter.id}`}
                            className="flex-1 rounded-md px-2 py-1.5 font-medium text-foreground hover:bg-muted"
                        >
                            {chapter.title}
                        </a>
                        {chapter.children.length > 0 && (
                            <CollapsibleTrigger
                                className="rounded-md p-1.5 text-muted-foreground hover:bg-muted"
                                aria-label="Alfejezetek"
                            >
                                <ChevronDown className="size-4 transition-transform group-data-[state=open]:rotate-180" />
                            </CollapsibleTrigger>
                        )}
                    </div>
                    <CollapsibleContent className="ml-3 flex flex-col border-l border-border pl-2">
                        {chapter.children.map((sub) => (
                            <a
                                key={sub.id}
                                href={`#${sub.id}`}
                                className="rounded-md px-2 py-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                            >
                                {sub.title}
                            </a>
                        ))}
                    </CollapsibleContent>
                </Collapsible>
            ))}
        </nav>
    );
}

export default function OkmBusiness() {
    return (
        <>
            <Head title="OKM Business – dokumentumkezelő rendszer">
                <meta
                    name="description"
                    content="OKM Business – papírmentes iroda és munkaszám-alapú automatizált iktató- és dokumentumkezelő rendszer vállalkozásoknak."
                />
            </Head>

            <PageHero
                badge="Dokumentumkezelés"
                highlight="OKM Business"
                description={
                    <p>
                        Papírmentes iroda és munkaszám-alapú automatizált
                        iktató- és dokumentumkezelő rendszer.
                    </p>
                }
                image="/images/okm/okm.jpg"
                imageAlt="OKM Business dokumentumkezelő rendszer"
            >
                <ArrowButton href="/contacts" label="Kérjen bemutatót" />
            </PageHero>

            <section className="py-10 md:py-16">
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 lg:grid-cols-[280px_1fr] lg:px-8 xl:px-16">
                    {/* Table of contents */}
                    <aside className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto">
                        <div className="rounded-xl border border-border bg-background/60 p-4 backdrop-blur-sm">
                            <div className="mb-3 flex items-center gap-2 px-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                                <ListTree className="size-4" /> Tartalomjegyzék
                            </div>
                            <Toc />
                        </div>
                    </aside>

                    {/* Document */}
                    <div className="min-w-0 rounded-2xl border border-border bg-background/60 p-6 backdrop-blur-sm md:p-12">
                        <Prose
                            className={[
                                '[&_h2]:scroll-mt-28 [&_h2]:border-b [&_h2]:border-border [&_h2]:pb-3 [&_h2]:text-[#0d6efd] [&>div>h2:first-child]:mt-0',
                                '[&_h3]:scroll-mt-28',
                                '[&_ul_ul]:my-1 [&_ul_ul]:list-[circle]',
                                '[&_.gallery]:my-6 [&_.gallery]:grid [&_.gallery]:grid-cols-1 [&_.gallery]:gap-4 sm:[&_.gallery]:grid-cols-2',
                                '[&_.gallery_img]:w-full [&_.gallery_img]:rounded-xl [&_.gallery_img]:border [&_.gallery_img]:border-border [&_.gallery_img]:shadow-sm',
                                'sm:[&_.gallery_img:only-child]:col-span-2',
                            ].join(' ')}
                        >
                            {/* Static, trusted content migrated from the old site. */}
                            <div
                                dangerouslySetInnerHTML={{ __html: okmHtml }}
                            />
                        </Prose>
                    </div>
                </div>
            </section>

            <CtaSection
                title="Érdekli az OKM Business?"
                description="Kérjen személyes bemutatót, és megmutatjuk, hogyan teheti rendbe vállalkozása dokumentumkezelését és folyamatait."
                buttonLabel="Kapcsolatfelvétel"
                buttonHref="/contacts"
            />
        </>
    );
}
