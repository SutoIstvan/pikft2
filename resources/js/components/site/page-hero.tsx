import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

type PageHeroProps = {
    /** Part of the title rendered in the brand blue colour. */
    highlight?: string;
    /** Text before the highlighted part. */
    before?: string;
    /** Text after the highlighted part. */
    after?: string;
    badge?: string;
    description?: ReactNode;
    image?: string;
    imageAlt?: string;
    children?: ReactNode;
};

/**
 * Page header in the style of the home page hero. Two columns when an image is given,
 * centered otherwise.
 */
export default function PageHero({
    highlight,
    before,
    after,
    badge,
    description,
    image,
    imageAlt,
    children,
}: PageHeroProps) {
    const centered = !image;

    return (
        <section className="relative">
            <div className="relative w-full pt-0 pb-6 md:pt-16 md:pb-10">
                <div className="relative z-10 mx-auto w-full max-w-7xl px-4 lg:px-8 xl:px-16">
                    <div
                        className={cn(
                            'grid grid-cols-1 items-center gap-8 lg:gap-12',
                            !centered && 'lg:grid-cols-2',
                        )}
                    >
                        <div
                            className={cn(
                                'flex flex-col gap-6',
                                centered
                                    ? 'mx-auto max-w-3xl items-center text-center'
                                    : 'items-start text-left',
                            )}
                        >
                            {badge && (
                                <motion.div
                                    initial={{ opacity: 0, y: 24 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                        duration: 0.8,
                                        ease: 'easeInOut',
                                    }}
                                >
                                    <Badge
                                        variant="outline"
                                        className="h-auto px-3 py-1 text-sm font-normal"
                                    >
                                        {badge}
                                    </Badge>
                                </motion.div>
                            )}
                            <motion.h1
                                initial={{ opacity: 0, y: 32 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 1, ease: 'easeInOut' }}
                                className="text-3xl leading-tight font-medium md:text-4xl lg:text-5xl"
                            >
                                {before}
                                {highlight && (
                                    <span className="text-[#0d6efd]">
                                        {highlight}
                                    </span>
                                )}
                                {after}
                            </motion.h1>
                            {description && (
                                <motion.div
                                    initial={{ opacity: 0, y: 32 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                        duration: 1,
                                        delay: 0.1,
                                        ease: 'easeInOut',
                                    }}
                                    className="text-base leading-relaxed font-normal text-muted-foreground md:text-lg"
                                >
                                    {description}
                                </motion.div>
                            )}
                            {children && (
                                <motion.div
                                    initial={{ opacity: 0, y: 32 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                        duration: 1,
                                        delay: 0.2,
                                        ease: 'easeInOut',
                                    }}
                                    className={cn(
                                        'flex w-full flex-col items-start gap-4 pt-2 sm:flex-row sm:items-center',
                                        centered &&
                                            'justify-center sm:items-center',
                                    )}
                                >
                                    {children}
                                </motion.div>
                            )}
                        </div>

                        {image && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{
                                    duration: 1,
                                    delay: 0.15,
                                    ease: 'easeInOut',
                                }}
                                className="relative flex w-full items-center justify-center"
                            >
                                <img
                                    src={image}
                                    alt={imageAlt ?? ''}
                                    className="h-auto max-h-[500px] w-full object-contain opacity-85"
                                />
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
