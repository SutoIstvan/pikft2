import type { ComponentType, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import Reveal from './reveal';

export type Feature = {
    icon?: ComponentType<{ className?: string }>;
    title: ReactNode;
    description?: ReactNode;
};

type FeatureGridProps = {
    features: Feature[];
    /** Number of columns on large screens. Defaults to 3 (or 2/4 depending on item count). */
    columns?: 2 | 3 | 4;
};

const columnClass: Record<2 | 3 | 4, string> = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-2 lg:grid-cols-3',
    4: 'md:grid-cols-2 lg:grid-cols-4',
};

export function FeatureCard({
    icon: Icon,
    title,
    description,
    className,
}: Feature & { className?: string }) {
    return (
        <div
            className={cn(
                'flex h-full flex-col gap-4 rounded-xl border border-border bg-background/60 p-6 backdrop-blur-sm transition-all duration-300 hover:border-border/80 hover:shadow-md md:p-8',
                className,
            )}
        >
            {Icon && (
                <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-[#0d6efd]">
                    <Icon className="size-5" />
                </div>
            )}
            <div className="flex flex-col gap-1.5">
                <h3 className="text-lg font-medium text-foreground">{title}</h3>
                {description && (
                    <div className="text-base text-muted-foreground">
                        {description}
                    </div>
                )}
            </div>
        </div>
    );
}

export default function FeatureGrid({ features, columns }: FeatureGridProps) {
    const cols =
        columns ?? (features.length === 2 || features.length === 4 ? 2 : 3);

    return (
        <div className={cn('grid grid-cols-1 gap-5', columnClass[cols])}>
            {features.map((feature, index) => (
                <Reveal
                    key={index}
                    delay={0.05 + (index % 3) * 0.1}
                    className="h-full"
                >
                    <FeatureCard {...feature} />
                </Reveal>
            ))}
        </div>
    );
}
