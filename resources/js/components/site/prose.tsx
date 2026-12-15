import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Typography wrapper for long text content (legal pages, articles). */
export default function Prose({
    children,
    className,
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <div
            className={cn(
                'text-base leading-relaxed text-muted-foreground',
                '[&_p]:my-4 [&_strong]:font-semibold [&_strong]:text-foreground',
                '[&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:text-2xl [&_h2]:font-medium [&_h2]:text-foreground',
                '[&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:text-lg [&_h3]:font-medium [&_h3]:text-foreground',
                '[&_ol]:my-4 [&_ol]:list-decimal [&_ol]:space-y-1.5 [&_ol]:pl-6 [&_ul]:my-4 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-6',
                '[&_a]:text-[#0d6efd] [&_a]:underline-offset-4 hover:[&_a]:underline',
                className,
            )}
        >
            {children}
        </div>
    );
}
