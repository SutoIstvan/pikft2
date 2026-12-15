import type { ReactNode } from 'react';
import ArrowButton from './arrow-button';
import Reveal from './reveal';

type CtaSectionProps = {
    title: ReactNode;
    description?: ReactNode;
    buttonLabel?: string;
    buttonHref?: string;
    children?: ReactNode;
};

/** Closing call-to-action block. */
export default function CtaSection({
    title,
    description,
    buttonLabel = 'Kérjen árajánlatot',
    buttonHref = '/contacts',
    children,
}: CtaSectionProps) {
    return (
        <section className="py-10 md:py-16">
            <div className="mx-auto max-w-7xl px-4 lg:px-8 xl:px-16">
                <Reveal>
                    <div className="relative overflow-hidden rounded-3xl border border-border bg-muted px-6 py-12 text-center md:px-16 md:py-16">
                        <div
                            className="pointer-events-none absolute inset-0 -z-0 bg-gradient-to-r from-sky-200/40 via-transparent to-amber-200/30 dark:from-slate-800/40 dark:to-stone-800/40"
                            aria-hidden="true"
                        />
                        <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-5">
                            <h2 className="text-2xl font-medium md:text-3xl lg:text-4xl">
                                {title}
                            </h2>
                            {description && (
                                <div className="text-base leading-relaxed text-muted-foreground md:text-lg">
                                    {description}
                                </div>
                            )}
                            {children ??
                                (buttonHref && (
                                    <ArrowButton
                                        href={buttonHref}
                                        label={buttonLabel}
                                        className="mt-2"
                                    />
                                ))}
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
