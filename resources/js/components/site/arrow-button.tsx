import { Link } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type ArrowButtonProps = {
    href: string;
    label: string;
    className?: string;
    external?: boolean;
    variant?: 'default' | 'outline';
};

/** Pill button with sliding arrow, same style as the home page hero / navbar CTA. */
export default function ArrowButton({
    href,
    label,
    className,
    external = false,
    variant = 'default',
}: ArrowButtonProps) {
    const content = (
        <>
            <span className="relative z-10 transition-all duration-500">
                {label}
            </span>
            <span
                className={cn(
                    'absolute right-1 flex h-10 w-10 items-center justify-center rounded-full transition-all duration-500 group-hover:right-[calc(100%-44px)] group-hover:rotate-45',
                    variant === 'default'
                        ? 'bg-background text-foreground'
                        : 'bg-primary text-primary-foreground',
                )}
            >
                <ArrowUpRight size={16} />
            </span>
        </>
    );

    return (
        <Button
            asChild
            variant={variant}
            className={cn(
                'group relative h-12 w-fit cursor-pointer overflow-hidden rounded-full p-1 ps-6 pe-14 text-sm font-medium transition-all duration-500 hover:ps-14 hover:pe-6',
                variant === 'default' && 'hover:bg-primary/80',
                className,
            )}
        >
            {external ? (
                <a href={href} target="_blank" rel="noopener noreferrer">
                    {content}
                </a>
            ) : (
                <Link href={href}>{content}</Link>
            )}
        </Button>
    );
}
