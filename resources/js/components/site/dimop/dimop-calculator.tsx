import { Info, Minus, Plus } from 'lucide-react';
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import {
    devices,
    formatHuf,
    immGroups,
    MAX_ELIGIBLE,
    MAX_SUPPORT,
} from '@/data/dimop-calculator';
import type { DeviceItem, ImmItem } from '@/data/dimop-calculator';

export type CalcMode = 'netto' | 'brutto';

export type CalcState = {
    mode: CalcMode;
    /** Mennyiség per item id. */
    qty: Record<string, number>;
    /** Felhasználó szám per item id. */
    users: Record<string, number>;
};

export const initialCalcState: CalcState = {
    mode: 'netto',
    qty: {},
    users: {},
};

const price = (item: DeviceItem | ImmItem, mode: CalcMode) =>
    mode === 'netto' ? item.n : item.b;
const usersOf = (item: ImmItem, state: CalcState) =>
    item.noF ? 1 : (state.users[item.id] ?? 0);

export function computeCalc(state: CalcState) {
    const deviceRows = devices.map((d) => {
        const q = state.qty[d.id] ?? 0;
        const unit = price(d, state.mode);

        return { item: d, unit, q, total: unit * q };
    });

    let sumK = 0;
    let sumB = 0;
    const groups = immGroups.map((g) => {
        const rows = g.items.map((it) => {
            const q = state.qty[it.id] ?? 0;
            const f = usersOf(it, state);
            const unit = price(it, state.mode);
            const total = unit * q * f;

            if (it.kepzes) sumK += total;
            if (it.biz) sumB += total;

            return { item: it, unit, q, f, total };
        });

        return { group: g, rows, total: rows.reduce((s, r) => s + r.total, 0) };
    });

    const sumE = deviceRows.reduce((s, r) => s + r.total, 0);
    const sumI = groups.reduce((s, g) => s + g.total, 0);
    const total = sumE + sumI;

    return { deviceRows, groups, sumE, sumI, sumK, sumB, total };
}

function Stepper({
    value,
    onChange,
    label,
}: {
    value: number;
    onChange: (v: number) => void;
    label: string;
}) {
    const set = (v: number) =>
        onChange(
            Math.min(999, Math.max(0, Number.isFinite(v) ? Math.trunc(v) : 0)),
        );

    return (
        <div className="inline-flex items-center overflow-hidden rounded-md border border-input bg-muted/50 focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/30">
            <button
                type="button"
                aria-label={`${label} csökkentése`}
                className="flex h-8 w-7 items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground"
                onClick={() => set(value - 1)}
            >
                <Minus className="size-3.5" />
            </button>
            <input
                type="number"
                aria-label={label}
                min={0}
                max={999}
                value={value}
                onChange={(e) => set(parseInt(e.target.value, 10) || 0)}
                className="h-8 w-10 [appearance:textfield] bg-transparent text-center text-sm font-semibold outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
            />
            <button
                type="button"
                aria-label={`${label} növelése`}
                className="flex h-8 w-7 items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground"
                onClick={() => set(value + 1)}
            >
                <Plus className="size-3.5" />
            </button>
        </div>
    );
}

function Amount({ value }: { value: number }) {
    return value > 0 ? (
        <span className="font-semibold text-emerald-600 dark:text-emerald-400">
            {formatHuf(value)}
        </span>
    ) : (
        <span className="text-muted-foreground/60">–</span>
    );
}

function LimitBar({
    label,
    hint,
    pct,
    max,
}: {
    label: string;
    hint: string;
    pct: number;
    max: number;
}) {
    const ratio = (pct / max) * 100;
    const tone =
        ratio > 100
            ? 'bg-red-500'
            : ratio > 82
              ? 'bg-amber-500'
              : 'bg-[#0d6efd]';
    const textTone =
        ratio > 100
            ? 'text-red-600'
            : ratio > 82
              ? 'text-amber-600'
              : 'text-muted-foreground';

    return (
        <div className="flex items-center gap-4">
            <div className="w-36 shrink-0 text-sm leading-tight sm:w-56">
                {label}
                <div className="text-xs text-muted-foreground">{hint}</div>
            </div>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                <div
                    className={cn(
                        'h-full rounded-full transition-all duration-300',
                        tone,
                    )}
                    style={{ width: `${Math.min(ratio, 100)}%` }}
                />
            </div>
            <div
                className={cn(
                    'w-14 text-right text-sm font-semibold',
                    textTone,
                )}
            >
                {pct.toFixed(1)}%
            </div>
        </div>
    );
}

const thClass =
    'px-3 py-3 text-left text-xs font-semibold tracking-wide whitespace-nowrap text-muted-foreground uppercase';

export default function DimopCalculator({
    state,
    onChange,
}: {
    state: CalcState;
    onChange: (s: CalcState) => void;
}) {
    const calc = computeCalc(state);
    const { total, sumE, sumI, sumK, sumB } = calc;
    const pE = total > 0 ? (sumE / total) * 100 : 0;

    const setQty = (id: string, v: number) =>
        onChange({ ...state, qty: { ...state.qty, [id]: v } });
    const setUsers = (id: string, v: number) =>
        onChange({ ...state, users: { ...state.users, [id]: v } });

    const messages: { tone: 'err' | 'warn'; text: string }[] = [];
    if (total > MAX_ELIGIBLE)
        messages.push({
            tone: 'err',
            text: `A teljes projektköltség meghaladja a max. elszámolható ${formatHuf(MAX_ELIGIBLE)}-ot!`,
        });
    if (pE > 0 && pE < 15)
        messages.push({
            tone: 'warn',
            text: 'Az eszközbeszerzés aránya kevesebb mint 15% – minimum 15% szükséges.',
        });
    if (pE > 30)
        messages.push({
            tone: 'warn',
            text: 'Az eszközbeszerzés aránya meghaladja a 30%-os korlátot.',
        });
    if (total > 0 && sumK / total > 0.2)
        messages.push({
            tone: 'warn',
            text: 'Az IKT-képzés aránya meghaladja a max. 20%-os korlátot.',
        });
    if (total > 0 && sumB / total > 0.1)
        messages.push({
            tone: 'warn',
            text: 'Az IKT-biztonsági képzés aránya meghaladja a max. 10%-os korlátot.',
        });

    return (
        <div className="flex flex-col gap-8">
            {/* Mode switch */}
            <div className="flex flex-wrap items-center gap-4 rounded-xl border border-border bg-background/60 px-5 py-4">
                <span className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                    Elszámolás módja:
                </span>
                <div className="inline-flex rounded-full bg-muted p-0.5">
                    {(['netto', 'brutto'] as const).map((m) => (
                        <button
                            key={m}
                            type="button"
                            onClick={() => onChange({ ...state, mode: m })}
                            className={cn(
                                'rounded-full px-4 py-1.5 text-sm font-medium transition',
                                state.mode === m
                                    ? 'bg-background text-foreground shadow-xs'
                                    : 'text-muted-foreground hover:text-foreground',
                            )}
                        >
                            {m === 'netto' ? 'Nettó' : 'Bruttó'}
                        </button>
                    ))}
                </div>
                <span className="text-xs text-muted-foreground sm:ml-auto">
                    Az egységárak az elszámolási módnak megfelelően frissülnek
                </span>
            </div>

            {/* Devices */}
            <div className="flex flex-col gap-3">
                <div>
                    <h3 className="text-xl font-medium">Eszközbeszerzés</h3>
                    <p className="text-sm text-muted-foreground">
                        Min. 15% – Max. 30% az összes elszámolható költségből
                    </p>
                </div>
                <div className="overflow-x-auto rounded-xl border border-border bg-background/60">
                    <table className="w-full min-w-[720px] border-collapse text-sm">
                        <thead className="border-b border-border bg-muted/60">
                            <tr>
                                <th className={thClass}>#</th>
                                <th className={thClass}>Eszköztípus</th>
                                <th className={thClass}>
                                    Minimális műszaki jellemzők
                                </th>
                                <th className={cn(thClass, 'text-right')}>
                                    Egységköltség
                                </th>
                                <th className={cn(thClass, 'text-center')}>
                                    Mennyiség (db)
                                </th>
                                <th className={cn(thClass, 'text-right')}>
                                    Összesen
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {calc.deviceRows.map(
                                ({ item, unit, q, total: rowTotal }) => (
                                    <tr
                                        key={item.id}
                                        className="border-b border-border/60 last:border-0 hover:bg-muted/30"
                                    >
                                        <td className="px-3 py-2.5 font-semibold">
                                            {item.s}
                                        </td>
                                        <td className="px-3 py-2.5 font-medium">
                                            {item.nev}
                                        </td>
                                        <td className="px-3 py-2.5 text-xs text-muted-foreground">
                                            {item.spec}
                                        </td>
                                        <td className="px-3 py-2.5 text-right whitespace-nowrap tabular-nums">
                                            {formatHuf(unit)}
                                        </td>
                                        <td className="px-3 py-2.5 text-center">
                                            <Stepper
                                                value={q}
                                                onChange={(v) =>
                                                    setQty(item.id, v)
                                                }
                                                label={`${item.nev} mennyiség`}
                                            />
                                        </td>
                                        <td className="px-3 py-2.5 text-right whitespace-nowrap tabular-nums">
                                            <Amount value={rowTotal} />
                                        </td>
                                    </tr>
                                ),
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Intangible assets */}
            <div className="flex flex-col gap-3">
                <div>
                    <h3 className="text-xl font-medium">
                        Immateriális javak beszerzése
                    </h3>
                    <p className="text-sm text-muted-foreground">
                        Szoftverek, licencek, digitális szolgáltatások, képzések
                    </p>
                </div>
                <div className="overflow-x-auto rounded-xl border border-border bg-background/60">
                    <table className="w-full min-w-[960px] border-collapse text-sm">
                        <thead className="border-b border-border bg-muted/60">
                            <tr>
                                <th className={thClass}>#</th>
                                <th className={thClass}>Fejlesztési cél</th>
                                <th className={thClass}>Összetevő</th>
                                <th className={thClass}>Elvárás</th>
                                <th className={cn(thClass, 'text-center')}>
                                    Mértékegység
                                </th>
                                <th className={cn(thClass, 'text-right')}>
                                    Egységköltség
                                </th>
                                <th className={cn(thClass, 'text-center')}>
                                    Mennyiség
                                    <div className="text-[10px] font-normal normal-case">
                                        max. 24 hó
                                    </div>
                                </th>
                                <th className={cn(thClass, 'text-center')}>
                                    Felhasználó
                                    <div className="text-[10px] font-normal normal-case">
                                        szám (fő)
                                    </div>
                                </th>
                                <th className={cn(thClass, 'text-right')}>
                                    Összesen
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {calc.groups.map(
                                ({ group, rows, total: groupTotal }) => (
                                    <GroupRows
                                        key={group.title}
                                        title={group.title}
                                        rule={group.rule}
                                        warning={group.warning}
                                        total={groupTotal}
                                    >
                                        {rows.map(
                                            ({
                                                item,
                                                unit,
                                                q,
                                                f,
                                                total: rowTotal,
                                            }) => (
                                                <tr
                                                    key={item.id}
                                                    className="border-b border-border/60 hover:bg-muted/30"
                                                >
                                                    <td className="px-3 py-2.5 font-semibold">
                                                        {item.s}
                                                    </td>
                                                    <td className="px-3 py-2.5 text-xs text-muted-foreground">
                                                        {item.cel}
                                                    </td>
                                                    <td className="px-3 py-2.5 font-medium">
                                                        <span className="inline-flex items-center gap-1.5">
                                                            {item.nev}
                                                            <Tooltip>
                                                                <TooltipTrigger
                                                                    asChild
                                                                >
                                                                    <button
                                                                        type="button"
                                                                        aria-label="Részletek"
                                                                        className="text-muted-foreground hover:text-[#0d6efd]"
                                                                    >
                                                                        <Info className="size-3.5" />
                                                                    </button>
                                                                </TooltipTrigger>
                                                                <TooltipContent className="max-w-xs text-xs leading-relaxed">
                                                                    {item.info}
                                                                </TooltipContent>
                                                            </Tooltip>
                                                        </span>
                                                    </td>
                                                    <td className="px-3 py-2.5 text-xs">
                                                        <span
                                                            className={cn(
                                                                'rounded px-1.5 py-0.5 font-medium',
                                                                item.elv ===
                                                                    'Kötelező'
                                                                    ? 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
                                                                    : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
                                                            )}
                                                        >
                                                            {item.elv}
                                                        </span>
                                                    </td>
                                                    <td className="px-3 py-2.5 text-center text-xs whitespace-nowrap text-muted-foreground">
                                                        {item.me}
                                                    </td>
                                                    <td className="px-3 py-2.5 text-right whitespace-nowrap tabular-nums">
                                                        {formatHuf(unit)}
                                                    </td>
                                                    <td className="px-3 py-2.5 text-center">
                                                        <Stepper
                                                            value={q}
                                                            onChange={(v) =>
                                                                setQty(
                                                                    item.id,
                                                                    v,
                                                                )
                                                            }
                                                            label={`${item.nev} mennyiség`}
                                                        />
                                                    </td>
                                                    <td className="px-3 py-2.5 text-center">
                                                        {item.noF ? (
                                                            <span className="text-muted-foreground/60">
                                                                –
                                                            </span>
                                                        ) : (
                                                            <Stepper
                                                                value={f}
                                                                onChange={(v) =>
                                                                    setUsers(
                                                                        item.id,
                                                                        v,
                                                                    )
                                                                }
                                                                label={`${item.nev} felhasználó szám`}
                                                            />
                                                        )}
                                                    </td>
                                                    <td className="px-3 py-2.5 text-right whitespace-nowrap tabular-nums">
                                                        <Amount
                                                            value={rowTotal}
                                                        />
                                                    </td>
                                                </tr>
                                            ),
                                        )}
                                    </GroupRows>
                                ),
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Summary */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                    {
                        label: 'Eszközbeszerzés',
                        value: formatHuf(sumE),
                        hint: `${pE.toFixed(1)}% az összköltségből`,
                        bar: 'bg-slate-800 dark:bg-slate-300',
                    },
                    {
                        label: 'Immateriális javak',
                        value: formatHuf(sumI),
                        hint: 'Szoftverek és szolgáltatások',
                        bar: 'bg-[#0d6efd]',
                    },
                    {
                        label: 'Teljes projektköltség',
                        value: formatHuf(total),
                        hint: 'Minden tétel összege',
                        bar: 'bg-emerald-500',
                    },
                    {
                        label: 'Max. elszámolható',
                        value: formatHuf(MAX_ELIGIBLE),
                        hint: `Max. támogatás: ${formatHuf(MAX_SUPPORT)}`,
                        bar: 'bg-amber-500',
                    },
                ].map((card) => (
                    <div
                        key={card.label}
                        className="relative overflow-hidden rounded-xl border border-border bg-background/60 p-5"
                    >
                        <div
                            className={cn(
                                'absolute inset-x-0 top-0 h-1',
                                card.bar,
                            )}
                        />
                        <div className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                            {card.label}
                        </div>
                        <div className="mt-1 text-2xl font-semibold tabular-nums">
                            {card.value}
                        </div>
                        <div className="mt-1 text-xs text-muted-foreground">
                            {card.hint}
                        </div>
                    </div>
                ))}
            </div>

            {/* Limits */}
            <div className="flex flex-col gap-4 rounded-xl border border-border bg-background/60 p-6">
                <div className="border-b border-border pb-3 text-xs font-semibold tracking-wide uppercase">
                    Pályázati korlátok ellenőrzése
                </div>
                <LimitBar
                    label="Eszközbeszerzés aránya"
                    hint="Min. 15% – max. 30%"
                    pct={pE}
                    max={30}
                />
                <LimitBar
                    label="IKT-képzés aránya"
                    hint="Max. 20%"
                    pct={total > 0 ? (sumK / total) * 100 : 0}
                    max={20}
                />
                <LimitBar
                    label="IKT-biztonsági képzés"
                    hint="Max. 10%"
                    pct={total > 0 ? (sumB / total) * 100 : 0}
                    max={10}
                />
                <LimitBar
                    label="Összköltség a maximumhoz"
                    hint={`Max. elszámolható: ${formatHuf(MAX_ELIGIBLE)}`}
                    pct={(total / MAX_ELIGIBLE) * 100}
                    max={100}
                />
                {total > 0 && (
                    <div
                        className={cn(
                            'rounded-lg border-l-4 px-4 py-3 text-sm font-medium',
                            messages.length === 0 &&
                                'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300',
                            messages[0]?.tone === 'warn' &&
                                'border-amber-500 bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300',
                            messages[0]?.tone === 'err' &&
                                'border-red-500 bg-red-50 text-red-800 dark:bg-red-950/40 dark:text-red-300',
                        )}
                    >
                        {messages.length === 0
                            ? '✓ A megadott tételek arányai megfelelnek a pályázati előírásoknak.'
                            : messages.map((m) => (
                                  <div key={m.text}>{m.text}</div>
                              ))}
                    </div>
                )}
            </div>
        </div>
    );
}

function GroupRows({
    title,
    rule,
    warning,
    total,
    children,
}: {
    title: string;
    rule: string;
    warning?: string;
    total: number;
    children: React.ReactNode;
}) {
    return (
        <>
            <tr className="border-y border-border bg-gradient-to-r from-[#0d6efd]/10 to-transparent">
                <td colSpan={8} className="px-3 py-2.5">
                    <div className="text-xs font-semibold tracking-wide uppercase">
                        {title}
                    </div>
                    <div className="text-xs text-muted-foreground">
                        {rule}
                        {warning && (
                            <span className="ml-2 font-medium text-red-600">
                                ({warning})
                            </span>
                        )}
                    </div>
                </td>
                <td className="px-3 py-2.5 text-right text-xs whitespace-nowrap">
                    <Amount value={total} />
                </td>
            </tr>
            {children}
        </>
    );
}
