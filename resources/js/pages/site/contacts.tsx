import { Head } from '@inertiajs/react';
import { Mail, MapPin, Phone } from 'lucide-react';
import ContactForm from '@/components/site/contact-form';
import { FeatureCard } from '@/components/site/feature-grid';
import PageHero from '@/components/site/page-hero';
import Reveal from '@/components/site/reveal';
import Section from '@/components/site/section';
import { company } from '@/data/site';

export default function Contacts() {
    const cards = [
        {
            icon: Mail,
            title: 'E-mail cím',
            description: (
                <a
                    href={`mailto:${company.email}`}
                    className="hover:text-foreground"
                >
                    {company.email}
                </a>
            ),
        },
        {
            icon: Phone,
            title: 'Telefon',
            description: (
                <div className="flex flex-col gap-1">
                    <a
                        href={company.phoneHref}
                        className="hover:text-foreground"
                    >
                        Ügyvezető: {company.phone}
                    </a>
                    <a
                        href={company.phoneHref}
                        className="hover:text-foreground"
                    >
                        Titkárság: {company.phone}
                    </a>
                </div>
            ),
        },
        {
            icon: MapPin,
            title: 'Cím',
            description: company.address,
        },
    ];

    return (
        <>
            <Head title="Kapcsolat">
                <meta
                    name="description"
                    content="Paksi Informatika – weboldal, webfejlesztés, webáruház, rendszerüzemeltetés, távmunka, felhős megoldások, pályázati és DIMOP támogatás cégeknek"
                />
            </Head>

            <PageHero
                badge="Kapcsolat"
                before="Vegye fel velünk a "
                highlight="kapcsolatot!"
                description={
                    <p>Szívesen beszélnénk arról, hogyan segíthetünk Önnek.</p>
                }
            />

            <section className="pb-6 md:pb-10">
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 md:grid-cols-3 lg:px-8 xl:px-16">
                    {cards.map((card, index) => (
                        <Reveal
                            key={card.title}
                            delay={0.05 + index * 0.1}
                            className="h-full"
                        >
                            <FeatureCard {...card} />
                        </Reveal>
                    ))}
                </div>
            </section>

            <Section
                badge="Ajánlatkérés"
                title="Írjon nekünk!"
                description="Az alábbi mezők kitöltésével gyorsan és egyszerűen kérhet árat tőlünk. Amennyiben kérdése lenne az árkéréssel kapcsolatban, keressen bizalommal elérhetőségeink bármelyikén."
            >
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                    <Reveal className="h-full">
                        <div className="h-full rounded-2xl border border-border bg-background/60 p-6 backdrop-blur-sm md:p-8">
                            <ContactForm />
                        </div>
                    </Reveal>
                    <Reveal delay={0.1} className="h-full">
                        <div className="h-full min-h-[400px] overflow-hidden rounded-2xl border border-border">
                            <iframe
                                title="Térkép"
                                src={company.mapEmbed}
                                className="h-full min-h-[400px] w-full border-0"
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </div>
                    </Reveal>
                </div>
            </Section>
        </>
    );
}
