import AgencyHeroSection from '@/components/shadcn-space/radix/blocks/hero-01';
import Bentogrid from '@/components/shadcn-space/radix/blocks/bento-grid-01';
import TestimonialsSection from '@/components/site/testimonials-section';
import { Head } from '@inertiajs/react';

// Navbar, background glow and footer come from the persistent SiteLayout (see app.tsx),
// so navigating between the home page and other site pages is seamless.
export default function Welcome() {
    return (
        <>
            <Head title="Welcome" />
            <AgencyHeroSection />
            <Bentogrid />
            <TestimonialsSection />
        </>
    );
}
