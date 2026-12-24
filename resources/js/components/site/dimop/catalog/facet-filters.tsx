import { ChevronDown, SlidersHorizontal } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';

export type FacetGroup = {
    key: string;
    title: string;
    values: { value: string; count: number; checked: boolean }[];
};

type FacetFiltersProps = {
    groups: FacetGroup[];
    hasSelection: boolean;
    onToggle: (key: string, value: string, checked: boolean) => void;
    onClear: () => void;
    className?: string;
};

/** Distance from the viewport top when stuck (below the fixed navbar), in px. */
const STICKY_TOP = 96;
/** Space kept below a sidebar that is taller than the viewport, in px. */
const STICKY_BOTTOM = 16;

/**
 * Full-height sticky sidebar (desktop only). A short panel sticks below the navbar;
 * a panel taller than the viewport scrolls with the page until its bottom is visible,
 * and its top comes back as soon as the page is scrolled up.
 */
function useStickySidebar(ref: RefObject<HTMLElement | null>) {
    useEffect(() => {
        const el = ref.current;

        if (!el) return;

        const desktop = window.matchMedia('(min-width: 1024px)');
        let top = STICKY_TOP;
        let lastY = window.scrollY;

        const update = () => {
            const y = window.scrollY;

            if (!desktop.matches) {
                el.style.top = '';
                lastY = y;

                return;
            }

            const min = Math.min(
                STICKY_TOP,
                window.innerHeight - el.offsetHeight - STICKY_BOTTOM,
            );
            top = Math.max(min, Math.min(STICKY_TOP, top - (y - lastY)));
            lastY = y;
            el.style.top = `${top}px`;
        };

        update();
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);
        desktop.addEventListener('change', update);
        const resize = new ResizeObserver(update);
        resize.observe(el);

        return () => {
            window.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
            desktop.removeEventListener('change', update);
            resize.disconnect();
        };
    }, [ref]);
}

export default function FacetFilters({
    groups,
    hasSelection,
    onToggle,
    onClear,
    className,
}: FacetFiltersProps) {
    const [open, setOpen] = useState(true);
    const ref = useRef<HTMLDivElement>(null);

    // Collapsed by default on small screens (rendered open on the server).
    useEffect(() => {
        if (window.matchMedia('(max-width: 767px)').matches) setOpen(false);
    }, []);

    useStickySidebar(ref);

    return (
        <Collapsible
            ref={ref}
            open={open}
            onOpenChange={setOpen}
            className={cn(
                'group overflow-hidden rounded-2xl border border-border bg-background/60 backdrop-blur-sm',
                className,
            )}
        >
            <CollapsibleTrigger className="flex w-full cursor-pointer items-center justify-between gap-2 p-4 text-left font-medium">
                <span className="inline-flex items-center gap-2">
                    <SlidersHorizontal className="size-4 text-[#0d6efd]" />
                    Részletes szűrők
                </span>
                <ChevronDown className="size-5 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" />
            </CollapsibleTrigger>
            <CollapsibleContent>
                {hasSelection && (
                    <div className="px-4 pb-3">
                        <Button
                            variant="outline"
                            size="sm"
                            className="rounded-full"
                            onClick={onClear}
                        >
                            Kijelölések törlése
                        </Button>
                    </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1">
                    {groups.map((group) => (
                        <fieldset
                            key={group.key}
                            className="min-w-0 border-t border-border px-4 py-3"
                        >
                            <legend className="float-left mb-2 w-full text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                                {group.title}
                            </legend>
                            {group.values.map((v, i) => {
                                const id = `${group.key}-${i}`;
                                const disabled = !v.count && !v.checked;

                                return (
                                    <label
                                        key={v.value}
                                        htmlFor={id}
                                        className={cn(
                                            'clear-both grid cursor-pointer grid-cols-[16px_1fr_auto] items-center gap-2 py-1 text-sm',
                                            disabled && 'opacity-50',
                                            v.checked &&
                                                'font-medium text-[#0d6efd]',
                                        )}
                                    >
                                        <Checkbox
                                            id={id}
                                            checked={v.checked}
                                            disabled={disabled}
                                            onCheckedChange={(checked) =>
                                                onToggle(
                                                    group.key,
                                                    v.value,
                                                    checked === true,
                                                )
                                            }
                                        />
                                        <span className="min-w-0">
                                            {v.value}
                                        </span>
                                        <small className="text-xs text-muted-foreground tabular-nums">
                                            {v.count}
                                        </small>
                                    </label>
                                );
                            })}
                        </fieldset>
                    ))}
                </div>
            </CollapsibleContent>
        </Collapsible>
    );
}
