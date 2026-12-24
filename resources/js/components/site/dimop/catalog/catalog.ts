/**
 * DIMOP Plusz eszközbeszerzés catalog: shared types and calculations
 * (ported 1:1 from the pibt project's dimop-catalog-v2.js).
 */

export type DimopProduct = {
    type: string;
    sku: string;
    name: string;
    image: string;
    /** B-26 net unit limit (iránykeret). */
    limit: number;
    spec: string;
    text: string;
    features: Record<string, string | undefined>;
    /** Net unit price, computed on the server. */
    net: number;
};

export type CatalogTab = { slug: string; type: string };

export type Program = 'B-26' | 'C-26';
export type PriceMode = 'Nettó' | 'Bruttó';
export type BudgetFilter = 'all' | 'within' | 'over';
export type SortOrder = 'asc' | 'desc';

/** Selected facet values per feature key. */
export type FacetSelection = Record<string, string[]>;

/** Quantities per SKU. */
export type CartState = Record<string, number>;

export const CART_KEY = 'pikft.dimop.cart.v1';
export const PREFS_KEY = 'dimop.';
export const MAX_QTY = 99;

export const ft = (n: number) => n.toLocaleString('hu-HU') + ' Ft';
export const gross = (n: number) => Math.round((n * 127) / 100);
export const amount = (n: number, mode: PriceMode) =>
    mode === 'Bruttó' ? gross(n) : n;

/** Positive: the unit price is over the limit. */
export const diff = (p: DimopProduct) => p.net - p.limit;
export const grossDifference = (p: DimopProduct) => gross(Math.abs(diff(p)));

export const clampQty = (n: unknown) =>
    Math.max(0, Math.min(MAX_QTY, Math.trunc(Number(n)) || 0));

export const tabLabel = (type: string) =>
    type === 'Mobiltelefon' ? 'Telefon' : type;

export const facetLabels: Record<string, string> = {
    price: 'Ár (bruttó)',
    brand: 'Márka',
    form: 'Kivitel',
    cpuBrand: 'Processzor gyártója',
    cpu: 'Processzor',
    size: 'Kijelző mérete',
    resolution: 'Felbontás',
    refresh: 'Képfrissítés',
    panel: 'Panel',
    ram: 'Memória (RAM)',
    storage: 'Tárhely',
    os: 'Operációs rendszer',
    bays: 'Meghajtóhelyek',
    wan: 'WAN',
    lan: 'LAN',
    tech: 'Nyomtatási technológia',
    duplex: 'Kétoldalas nyomtatás',
};

const priceSteps = [100000, 200000, 300000, 400000, 600000];

export function feature(p: DimopProduct, key: string): string | null {
    if (key === 'price') {
        const i = priceSteps.findIndex((n) => gross(p.net) < n);

        if (i === -1) return '600 ezer Ft-tól';

        return i === 0
            ? '100 ezer Ft alatt'
            : `${priceSteps[i - 1] / 1000}–${priceSteps[i] / 1000} ezer Ft alatt`;
    }

    return p.features[key] || (key === 'brand' ? 'Nincs megadva' : null);
}

/** Does the product match every selected facet (optionally ignoring one key)? */
export function accepts(
    p: DimopProduct,
    selected: FacetSelection,
    except?: string,
): boolean {
    return Object.entries(selected).every(
        ([key, values]) =>
            key === except || values.includes(feature(p, key) ?? ''),
    );
}

/** Numeric-aware order for facet values ("8 GB" < "16 GB" < "1 TB"). */
export function compareFacetValues(a: string, b: string): number {
    const rank = (v: string) =>
        parseFloat(v.replace(',', '.')) * (v.endsWith(' TB') ? 1024 : 1);

    return rank(a) - rank(b) || a.localeCompare(b, 'hu', { numeric: true });
}

/** Push an analytics event, as the original page did. */
export function track(event: string, category: string, program: Program) {
    const w = window as unknown as { dataLayer?: unknown[] };
    (w.dataLayer = w.dataLayer || []).push({
        event,
        dimop_category: category,
        dimop_program: program,
    });
}

export type CartTotals = {
    count: number;
    net: number;
    gross: number;
    /** Gross amount over the unit limits. */
    over: number;
    /** Gross amount left under the unit limits. */
    left: number;
    lines: { product: DimopProduct; qty: number }[];
};

export function cartTotals(
    products: DimopProduct[],
    cart: CartState,
): CartTotals {
    const totals: CartTotals = {
        count: 0,
        net: 0,
        gross: 0,
        over: 0,
        left: 0,
        lines: [],
    };

    for (const p of products) {
        const q = cart[p.sku] ?? 0;

        if (!q) continue;

        totals.count += q;
        totals.net += q * p.net;
        totals.gross += q * gross(p.net);

        if (diff(p) > 0) totals.over += q * grossDifference(p);
        else totals.left += q * grossDifference(p);

        totals.lines.push({ product: p, qty: q });
    }

    return totals;
}
