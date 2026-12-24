import { Minus, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { amount, ft, MAX_QTY } from './catalog';
import type { CartTotals, PriceMode, Program } from './catalog';

type ProcurementPlanProps = {
    totals: CartTotals;
    program: Program;
    mode: PriceMode;
    onChange: (sku: string, delta: number) => void;
    onRequestQuote: () => void;
    className?: string;
};

export default function ProcurementPlan({
    totals,
    program,
    mode,
    onChange,
    onRequestQuote,
    className,
}: ProcurementPlanProps) {
    return (
        <aside
            id="cart"
            className={cn(
                'flex scroll-mt-24 flex-col gap-4 rounded-2xl border border-border bg-background/60 p-5 backdrop-blur-sm',
                className,
            )}
        >
            <div>
                <h2 className="text-xl font-medium">Beszerzési terv</h2>
                <small className="text-sm text-muted-foreground">
                    DIMOP Plusz 1.2.6/{program} · {mode}
                </small>
            </div>

            <Separator />

            {totals.lines.length ? (
                <div className="flex flex-col gap-4">
                    {totals.lines.map(({ product: p, qty }) => (
                        <div key={p.sku} className="flex flex-col gap-1.5">
                            <div className="text-sm">
                                <span className="font-medium">{p.name}</span>{' '}
                                <small className="text-xs text-muted-foreground">
                                    {p.sku}
                                </small>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2 text-sm tabular-nums">
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        className="size-7 rounded-full"
                                        aria-label={`Kevesebb ${p.name}`}
                                        onClick={() => onChange(p.sku, -1)}
                                    >
                                        <Minus className="size-3.5" />
                                    </Button>
                                    {qty} db
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        className="size-7 rounded-full"
                                        aria-label={`Több ${p.name}`}
                                        disabled={qty >= MAX_QTY}
                                        onClick={() => onChange(p.sku, 1)}
                                    >
                                        <Plus className="size-3.5" />
                                    </Button>
                                </div>
                                <span className="text-sm font-semibold tabular-nums">
                                    {ft(qty * amount(p.net, mode))}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <p className="text-sm text-muted-foreground">
                    Válassz eszközöket a katalógusból. Itt látod majd a
                    költségeket.
                </p>
            )}

            <Separator />

            <div
                className="flex flex-col gap-2 text-sm tabular-nums"
                aria-live="polite"
            >
                <div className="flex justify-between">
                    <span>Nettó</span>
                    <b>{ft(totals.net)}</b>
                </div>
                <div className="flex justify-between">
                    <span>Bruttó</span>
                    <b>{ft(totals.gross)}</b>
                </div>
                <div className="mt-2 rounded-xl bg-sky-50 px-3 py-2 text-sky-800 dark:bg-sky-950/30 dark:text-sky-200">
                    <small className="text-xs">Önnél marad (bruttó)</small>
                    <div className="text-xl font-semibold">
                        {ft(totals.left)}
                    </div>
                </div>
                <div className="rounded-xl bg-rose-50 px-3 py-2 text-rose-800 dark:bg-rose-950/30 dark:text-rose-200">
                    <small className="text-xs">Ráfizetés (bruttó)</small>
                    <div className="text-xl font-semibold">
                        {ft(totals.over)}
                    </div>
                </div>
            </div>

            <Button
                className="w-full rounded-full bg-[#0d6efd] text-white hover:bg-[#0b5ed7]"
                disabled={!totals.count}
                onClick={onRequestQuote}
            >
                Ajánlatot kérek
            </Button>
            <small className="text-center text-xs text-muted-foreground">
                Az ajánlatkérés nem jár vásárlási kötelezettséggel.
            </small>
        </aside>
    );
}
