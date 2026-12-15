import type { ReactNode } from 'react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import Reveal from './reveal';

type SectionProps = {
    id?: string;
    badge?: string;
    title?: ReactNode;
    description?: ReactNode;
    children?: ReactNode;
    className?: string;
    /** Max width of the heading block. */
    narrow?: boolean;
};

/** Content section with a centered heading, in the style of the home page bento grid. */
export default function Section({
    id,
    badge,
    title,
    description,
    children,
    className,
    narrow = true,
}: SectionProps) {
    return (
        <section
            id={id}
            className={cn('relative scroll-mt-24 py-10 md:py-16', className)}
        >
            <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 lg:px-8 xl:px-16">
                {(badge || title || description) && (
                    <div
                        className={cn(
                            'mx-auto flex flex-col items-center justify-center gap-4 text-center',
                            narrow ? 'max-w-3xl' : 'max-w-5xl',
                        )}
                    >
                        {badge && (
                            <Reveal>
                                <Badge
                                    variant="outline"
                                    className="h-auto px-3 py-1 text-sm font-normal"
                                >
                                    {badge}
                                </Badge>
                            </Reveal>
                        )}
                        {title && (
                            <Reveal delay={0.1}>
                                <h2 className="text-2xl font-medium md:text-3xl lg:text-4xl">
                                    {title}
                                </h2>
                            </Reveal>
                        )}
                        {description && (
                            <Reveal delay={0.15}>
                                <div className="text-base leading-relaxed text-muted-foreground">
                                    {description}
                                </div>
                            </Reveal>
                        )}
                    </div>
                )}
                {children}
            </div>
        </section>
    );
}
