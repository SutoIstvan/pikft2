import { Head } from '@inertiajs/react';
import ArrowButton from '@/components/site/arrow-button';
import CtaSection from '@/components/site/cta-section';
import FeatureGrid from '@/components/site/feature-grid';
import PageHero from '@/components/site/page-hero';
import Section from '@/components/site/section';
import { services } from '@/data/services';

export default function ServiceShow({ slug }: { slug: string }) {
    const service = services[slug];

    return (
        <>
            <Head title={service.metaTitle}>
                <meta name="description" content={service.metaDescription} />
            </Head>

            <PageHero
                badge="Szolgáltatások"
                highlight={service.hero.highlight}
                after={service.hero.title}
                description={<p>{service.hero.description}</p>}
                image={service.hero.image}
                imageAlt={service.hero.imageAlt}
            >
                <ArrowButton href="/contacts" label="Kérjen árajánlatot" />
                {service.cta && (
                    <ArrowButton
                        href={service.cta.href}
                        label={service.cta.label}
                        variant="outline"
                    />
                )}
            </PageHero>

            {service.sections.map((section, index) => (
                <Section
                    key={section.title}
                    badge={String(index + 1).padStart(2, '0')}
                    title={section.title}
                    description={section.description}
                >
                    <FeatureGrid features={section.features} />
                </Section>
            ))}

            {service.whyUs ? (
                <CtaSection
                    title={service.whyUs.title}
                    description={service.whyUs.description}
                />
            ) : (
                <CtaSection
                    title="Kérjen árajánlatot!"
                    description="Vegye fel velünk a kapcsolatot, és szakértőnk mihamarabb felveszi Önnel a kapcsolatot."
                />
            )}
        </>
    );
}
