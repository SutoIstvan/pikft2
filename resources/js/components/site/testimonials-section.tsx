import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { InfiniteSlider } from '@/components/ui/infinite-slider';
import { testimonials, googleReviewsUrl } from '@/data/testimonials';
import type { Testimonial } from '@/data/testimonials';
import { cn } from '@/lib/utils';
import { ExternalLink, Star } from 'lucide-react';
import { motion } from 'motion/react';

function GoogleIcon({ className }: { className?: string }) {
    return (
        <svg
            className={className}
            viewBox="0 0 24 24"
            width="18"
            height="18"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
            />
            <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
            />
            <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                fill="#FBBC05"
            />
            <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                fill="#EA4335"
            />
        </svg>
    );
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
    const { quote, name, company, rating, date } = testimonial;
    const initials = name
        .split(' ')
        .map((n) => n[0])
        .slice(0, 2)
        .join('');

    return (
        <figure className="relative w-full rounded-xl border border-border bg-background/60 p-6 shadow-xs backdrop-blur-sm transition-all duration-300 hover:border-[#0d6efd]/30 hover:shadow-md">
            <blockquote className="text-base leading-relaxed text-foreground/90">
                „{quote}”
            </blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
                <Avatar className="size-10 shrink-0 rounded-full border border-border/60">
                    <AvatarFallback className="bg-[#0d6efd]/10 text-xs font-semibold text-[#0d6efd]">
                        {initials}
                    </AvatarFallback>
                </Avatar>
                <div className="flex flex-col text-left">
                    <div className="flex items-center gap-1.5">
                        <cite className="text-sm font-semibold tracking-tight text-foreground not-italic">
                            {name}
                        </cite>
                        <GoogleIcon className="size-3.5 shrink-0 opacity-85" />
                    </div>
                    {company && (
                        <span className="text-xs text-muted-foreground">
                            {company}
                        </span>
                    )}
                    <div className="mt-0.5 flex items-center gap-1.5">
                        <div className="flex text-amber-400">
                            {Array.from({ length: rating }, (_, i) => (
                                <Star key={i} className="size-3 fill-current" />
                            ))}
                        </div>
                        {date && (
                            <span className="text-[11px] leading-none text-muted-foreground">
                                • {date}
                            </span>
                        )}
                    </div>
                </div>
            </figcaption>
        </figure>
    );
}

const columns = [
    { className: 'w-full', speed: 22 },
    { className: 'hidden w-full md:block', speed: 36 },
    { className: 'hidden w-full lg:block', speed: 26 },
    { className: 'hidden w-full lg:block', speed: 30 },
];

export default function TestimonialsSection() {
    // Enough items per column for a seamless infinite loop.
    const list =
        testimonials.length < 8
            ? [...testimonials, ...testimonials]
            : testimonials;

    return (
        <section
            id="testimonials"
            className="relative overflow-hidden py-11 md:py-20"
        >
            <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 lg:px-8 xl:px-16">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.8, ease: 'easeInOut' }}
                    className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center"
                >
                    <Badge
                        variant="outline"
                        className="h-auto px-3 py-1 text-sm font-normal"
                    >
                        Vélemények
                    </Badge>
                    <h2 className="text-3xl font-medium md:text-4xl">
                        Ügyfeleink{' '}
                        <span className="text-[#0d6efd]">mondták</span>
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        Nézze meg, mit mondanak ügyfeleink a tapasztalataikról.
                    </p>

                    <div className="mt-4 flex flex-col items-center justify-center gap-4 sm:flex-row">
                        <Button
                            asChild
                            size="lg"
                            variant="outline"
                            className="group rounded-full px-6 shadow-md transition-all hover:shadow-lg"
                        >
                            <a
                                href={googleReviewsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <GoogleIcon className="size-4 shrink-0" />
                                <span>Vélemény írása a Google-on</span>
                                <ExternalLink className="size-4 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </a>
                        </Button>
                        <div className="flex items-center gap-1.5 rounded-full border border-border/50 bg-muted/50 px-3.5 py-2">
                            <div className="flex text-amber-400">
                                {Array.from({ length: 5 }, (_, i) => (
                                    <Star
                                        key={i}
                                        className="size-3.5 fill-current"
                                    />
                                ))}
                            </div>
                            <span className="text-xs font-semibold text-foreground">
                                5.0
                            </span>
                            <span className="text-xs text-muted-foreground">
                                • Google Vélemények
                            </span>
                        </div>
                    </div>
                </motion.div>

                <div
                    className={cn(
                        'grid h-[420px] w-full grid-cols-1 gap-6 overflow-hidden md:grid-cols-2 lg:h-[480px] lg:grid-cols-4',
                        '[mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)]',
                    )}
                >
                    {columns.map((col, c) => (
                        <InfiniteSlider
                            key={c}
                            className={col.className}
                            direction="vertical"
                            speed={col.speed}
                            speedOnHover={col.speed / 2}
                        >
                            {list
                                .filter((_, i) => i % columns.length === c)
                                .map((t, i) => (
                                    <TestimonialCard
                                        key={`${t.name}-${i}`}
                                        testimonial={t}
                                    />
                                ))}
                        </InfiniteSlider>
                    ))}
                </div>
            </div>
        </section>
    );
}
