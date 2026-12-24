import { ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { amount, diff, ft, gross, grossDifference, MAX_QTY } from './catalog';
import type { DimopProduct, PriceMode } from './catalog';

type ProductCardProps = {
    product: DimopProduct;
    mode: PriceMode;
    eager?: boolean;
    onAdd: (qty: number) => void;
};

export default function ProductCard({
    product: p,
    mode,
    eager = false,
    onAdd,
}: ProductCardProps) {
    const [units, setUnits] = useState('1');
    const d = diff(p);
    const over = d > 0;
    const unitsValue = Number(units);
    const unitsValid =
        Number.isInteger(unitsValue) &&
        unitsValue >= 1 &&
        unitsValue <= MAX_QTY;

    return (
        <article className="flex min-w-0 flex-col gap-3 rounded-2xl border border-border bg-background/60 p-3 backdrop-blur-sm transition hover:shadow-md">
            <div className="grid h-44 place-items-center overflow-hidden rounded-xl bg-white p-2">
                <img
                    src={`/dimop-images/${p.image}.webp`}
                    alt={`${p.name} – ${p.sku}`}
                    loading={eager ? 'eager' : 'lazy'}
                    className="h-40 w-full object-contain"
                />
            </div>

            <div
                className={cn(
                    'flex flex-1 flex-col gap-2 rounded-xl p-3',
                    over
                        ? 'bg-orange-50 text-orange-950 dark:bg-orange-950/30 dark:text-orange-100'
                        : 'bg-emerald-50 text-emerald-950 dark:bg-emerald-950/30 dark:text-emerald-100',
                )}
            >
                <div className="flex items-start justify-between gap-2">
                    <small className="text-xs break-all opacity-80">
                        {p.sku}
                    </small>
                    <span
                        className={cn(
                            'shrink-0 rounded-md px-2 py-0.5 text-xs font-semibold text-white',
                            over ? 'bg-orange-700' : 'bg-emerald-700',
                        )}
                    >
                        {over
                            ? 'Keret felett'
                            : d === 0
                              ? 'Pont a keretben'
                              : 'Kereten belül'}
                    </span>
                </div>
                <h3 className="text-lg leading-snug font-medium">{p.name}</h3>
                <p className="text-sm">{p.spec}</p>
                <p className="text-sm opacity-80">{p.text}</p>
            </div>

            <div
                className={cn(
                    'flex flex-wrap items-center justify-between gap-x-2 gap-y-1 rounded-xl px-3 py-2.5 text-sm font-medium tabular-nums',
                    over
                        ? 'bg-rose-50 text-rose-800 dark:bg-rose-950/30 dark:text-rose-200'
                        : 'bg-sky-50 text-sky-800 dark:bg-sky-950/30 dark:text-sky-200',
                )}
            >
                <span>
                    {over ? 'Ráfizetés (bruttó):' : 'Önnél marad (bruttó):'}
                </span>
                <strong className="text-base whitespace-nowrap">
                    {ft(grossDifference(p))}
                </strong>
            </div>

            <div className="flex flex-col gap-0.5 px-1">
                <div className="text-2xl font-semibold tabular-nums">
                    {ft(amount(p.net, mode))}{' '}
                    <small className="text-sm font-normal text-muted-foreground">
                        {mode.toLowerCase()}
                    </small>
                </div>
                <small className="text-xs text-muted-foreground">
                    {mode === 'Bruttó'
                        ? `Nettó ${ft(p.net)}`
                        : `Bruttó ${ft(gross(p.net))}`}
                </small>
                <small className="text-xs text-muted-foreground">
                    B iránykeret (nettó) · {ft(p.limit)} / db
                </small>
            </div>

            <form
                className="flex gap-2"
                onSubmit={(e) => {
                    e.preventDefault();

                    if (unitsValid) onAdd(unitsValue);
                }}
            >
                <Input
                    type="number"
                    min={1}
                    max={MAX_QTY}
                    value={units}
                    onChange={(e) => setUnits(e.target.value)}
                    aria-label={`${p.name} darabszám`}
                    className="w-16 text-center"
                />
                <Button
                    type="submit"
                    className="flex-1 rounded-full"
                    disabled={!unitsValid}
                >
                    <ShoppingCart className="size-4" /> Kosárba
                </Button>
            </form>
        </article>
    );
}
