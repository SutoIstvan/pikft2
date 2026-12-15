import { Head } from '@inertiajs/react';
import CtaSection from '@/components/site/cta-section';
import PageHero from '@/components/site/page-hero';
import Reveal from '@/components/site/reveal';

const clients = [
    { name: 'MVM', logo: '/images/references/logo-mvm.png' },
    { name: 'Paks II.', logo: '/images/references/paks_ll_logo.png' },
    { name: 'Rosatom', logo: '/images/references/rosatom_logo.png' },
    { name: 'Arkance', logo: '/images/references/arkance_logo.png' },
    { name: 'Kopis', logo: '/images/references/kopis_logo.png' },
    {
        name: 'Orgenergostroy',
        logo: '/images/references/orgenergostroy_logo.png',
    },
];

export default function References() {
    return (
        <>
            <Head title="Ügyfeleink">
                <meta
                    name="description"
                    content="Paksi Informatika ügyfelei és referenciái – szerver üzemeltetés, beléptető rendszerek."
                />
            </Head>

            <PageHero
                badge="Ügyfeleink"
                before="Itt tekintheti meg "
                highlight="ügyfeleinket"
                description={
                    <p>
                        Büszkék vagyunk az eddig elvégzett munkáinkra, és
                        örömmel mutatjuk be Önnek.
                    </p>
                }
            />

            <section className="py-6 md:py-10">
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 sm:grid-cols-2 lg:grid-cols-3 lg:px-8 xl:px-16">
                    {clients.map((client, index) => (
                        <Reveal
                            key={client.name}
                            delay={0.05 + (index % 3) * 0.1}
                            className="h-full"
                        >
                            <div className="flex h-full flex-col overflow-hidden rounded-xl border border-border transition-all duration-300 hover:border-border/80 hover:shadow-md">
                                <div className="flex flex-1 items-center justify-center bg-muted p-10">
                                    <img
                                        src={client.logo}
                                        alt={client.name}
                                        className="h-32 w-auto object-contain"
                                    />
                                </div>
                                <div className="flex flex-col gap-0.5 border-t border-border p-6">
                                    <h3 className="text-lg font-medium text-foreground">
                                        {client.name}
                                    </h3>
                                    <p className="text-base text-muted-foreground">
                                        Szerver üzemeltetés, Beléptető
                                        rendszerek.
                                    </p>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>

            <CtaSection
                title="Legyen Ön is ügyfelünk!"
                description="Több mint 20 év tapasztalattal segítünk vállalkozása IT rendszereinek tervezésében, üzemeltetésében és fejlesztésében."
            />
        </>
    );
}
