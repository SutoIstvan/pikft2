import type { ReactNode } from 'react';
import Footer from '@/components/shadcn-space/radix/blocks/footer-01';
import Navbar from '@/components/shadcn-space/radix/blocks/navbar-01';

/**
 * Shared layout for public pages: same navbar, background glow and footer as the home page.
 */
export default function SiteLayout({ children }: { children: ReactNode }) {
    return (
        <div className="relative isolate min-h-screen overflow-x-clip bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
            <Navbar />

            <div
                className="pointer-events-none absolute top-10 left-1/2 -z-10 h-[600px] w-full -translate-x-1/2 rounded-[100%] bg-gradient-to-r from-sky-200/70 via-white via-50% to-amber-200/40 opacity-60 blur-3xl md:top-20 md:h-[700px] dark:from-slate-800/80 dark:via-black dark:to-stone-800/80 dark:opacity-40"
                aria-hidden="true"
            />

            <main>{children}</main>

            <Footer />
        </div>
    );
}
