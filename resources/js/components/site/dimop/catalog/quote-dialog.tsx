import { useForm } from '@inertiajs/react';
import { CircleCheck } from 'lucide-react';
import { useState } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ft } from './catalog';
import type { CartTotals, Program } from './catalog';

const selectClass =
    'border-input flex h-9 w-full rounded-md border bg-transparent px-3 py-1 text-base shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 md:text-sm dark:bg-input/30';

const textareaClass =
    'border-input flex min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 md:text-sm dark:bg-input/30';

const MAX_PDF = 5 * 1024 * 1024;

type QuoteDialogProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    program: Program;
    onProgramChange: (program: Program) => void;
    totals: CartTotals;
    /** Called after the request was saved (the cart should be emptied). */
    onSubmitted: () => void;
};

export default function QuoteDialog({
    open,
    onOpenChange,
    program,
    onProgramChange,
    totals,
    onSubmitted,
}: QuoteDialogProps) {
    const [reference, setReference] = useState<string | null>(null);
    const [failure, setFailure] = useState<string | null>(null);

    const {
        data,
        setData,
        post,
        processing,
        errors,
        setError,
        clearErrors,
        transform,
        reset,
    } = useForm({
        settlement: '',
        company: '',
        tax: '',
        contact: '',
        phone: '',
        email: '',
        project: '',
        notes: '',
        document: null as File | null,
        consent: false as boolean,
    });

    const allErrors = errors as Record<string, string | undefined>;
    const generalErrors = Object.entries(allErrors)
        .filter(([key]) => key === 'form' || key.startsWith('lines'))
        .map(([, message]) => message)
        .filter((m, i, list): m is string => !!m && list.indexOf(m) === i);

    const handleOpenChange = (next: boolean) => {
        if (processing) return;

        if (next) {
            setReference(null);
            setFailure(null);
            clearErrors();
        }

        onOpenChange(next);
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        setFailure(null);

        if (data.document && data.document.size > MAX_PDF) {
            setError('document', 'A PDF mérete legfeljebb 5 MB lehet.');

            return;
        }

        transform((form) => ({
            ...form,
            program,
            lines: totals.lines.map(({ product, qty }) => ({
                sku: product.sku,
                unit: product.net,
                qty,
            })),
        }));

        post('/dimop', {
            forceFormData: true,
            preserveScroll: true,
            preserveState: true,
            onSuccess: (page) => {
                const ref = page.flash?.dimopReference;

                if (typeof ref !== 'string') return;

                setReference(ref);
                reset();
                onSubmitted();
            },
            onHttpException: (response) => {
                setFailure(
                    response.status === 419
                        ? 'Lejárt a munkamenet. Frissítsd az oldalt.'
                        : response.status === 429
                          ? 'Túl sok próbálkozás. Várj egy percet, majd próbáld újra.'
                          : 'A mentés nem sikerült. Próbáld újra később.',
                );

                return false;
            },
            onNetworkError: () => {
                setFailure(
                    'A szerver válasza nem érkezett meg. A mentés eredménye bizonytalan.',
                );

                return false;
            },
        });
    };

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogContent className="max-h-[92dvh] overflow-y-auto sm:max-w-2xl">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-medium">
                        Ajánlatkérés
                    </DialogTitle>
                    <DialogDescription>
                        A megadott adatokat a Paksi Informatika az ajánlat
                        összeállításához és a kapcsolattartáshoz kezeli a saját
                        ajánlatkezelőjében. Kérdésedet a{' '}
                        <a
                            href="mailto:dimop@pikft.hu"
                            className="text-[#0d6efd] hover:underline"
                        >
                            dimop@pikft.hu
                        </a>{' '}
                        címen jelezheted.
                    </DialogDescription>
                </DialogHeader>

                {reference ? (
                    <div
                        className="flex gap-3 rounded-2xl border border-emerald-300/60 bg-emerald-50 p-5 text-emerald-900 dark:border-emerald-700/50 dark:bg-emerald-950/30 dark:text-emerald-100"
                        role="status"
                    >
                        <CircleCheck className="mt-0.5 size-6 shrink-0" />
                        <p>
                            <strong>Köszönjük!</strong> Az ajánlatkérés
                            azonosítója <strong>{reference}</strong>.
                            Munkatársunk ellenőrzi a tételeket és felveszi veled
                            a kapcsolatot.
                        </p>
                    </div>
                ) : (
                    <form onSubmit={submit} className="flex flex-col gap-5">
                        <div className="rounded-xl bg-sky-50 px-4 py-3 text-sm text-sky-900 tabular-nums dark:bg-sky-950/30 dark:text-sky-100">
                            {totals.count} db · Nettó {ft(totals.net)} · Bruttó{' '}
                            {ft(totals.gross)} · Ráfizetés (bruttó){' '}
                            {ft(totals.over)}
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="q-program">Konstrukció</Label>
                                <select
                                    id="q-program"
                                    className={selectClass}
                                    value={program}
                                    onChange={(e) =>
                                        onProgramChange(
                                            e.target.value as Program,
                                        )
                                    }
                                >
                                    <option>B-26</option>
                                    <option>C-26</option>
                                </select>
                            </div>
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="q-settlement">
                                    Pályázati elszámolás *
                                </Label>
                                <select
                                    id="q-settlement"
                                    className={selectClass}
                                    value={data.settlement}
                                    required
                                    onChange={(e) =>
                                        setData('settlement', e.target.value)
                                    }
                                >
                                    <option value="">
                                        Válassz elszámolási módot
                                    </option>
                                    <option value="net">Nettó</option>
                                    <option value="gross">Bruttó</option>
                                </select>
                                <InputError message={errors.settlement} />
                            </div>
                            <small className="text-xs text-muted-foreground sm:col-span-2">
                                Az elszámolási módot a pályázatod szerint
                                válaszd ki. Az árnézet ettől független. A
                                kalkuláció támogatási összeget nem számít.
                            </small>

                            <div className="flex flex-col gap-2">
                                <Label htmlFor="q-company">Cégnév *</Label>
                                <Input
                                    id="q-company"
                                    value={data.company}
                                    maxLength={120}
                                    required
                                    onChange={(e) =>
                                        setData('company', e.target.value)
                                    }
                                />
                                <InputError message={errors.company} />
                            </div>
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="q-tax">Adószám *</Label>
                                <Input
                                    id="q-tax"
                                    value={data.tax}
                                    pattern="[0-9]{8}-[0-9]-[0-9]{2}"
                                    placeholder="12345678-1-12"
                                    required
                                    onChange={(e) =>
                                        setData('tax', e.target.value)
                                    }
                                />
                                <InputError message={errors.tax} />
                            </div>
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="q-contact">
                                    Kapcsolattartó *
                                </Label>
                                <Input
                                    id="q-contact"
                                    value={data.contact}
                                    maxLength={100}
                                    required
                                    onChange={(e) =>
                                        setData('contact', e.target.value)
                                    }
                                />
                                <InputError message={errors.contact} />
                            </div>
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="q-phone">Telefonszám *</Label>
                                <Input
                                    id="q-phone"
                                    type="tel"
                                    value={data.phone}
                                    minLength={7}
                                    maxLength={30}
                                    placeholder="+36 30 000 0000"
                                    required
                                    onChange={(e) =>
                                        setData('phone', e.target.value)
                                    }
                                />
                                <InputError message={errors.phone} />
                            </div>
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="q-email">E-mail-cím *</Label>
                                <Input
                                    id="q-email"
                                    type="email"
                                    value={data.email}
                                    maxLength={150}
                                    required
                                    onChange={(e) =>
                                        setData('email', e.target.value)
                                    }
                                />
                                <InputError message={errors.email} />
                            </div>
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="q-project">
                                    Pályázati azonosító (opcionális)
                                </Label>
                                <Input
                                    id="q-project"
                                    value={data.project}
                                    maxLength={100}
                                    onChange={(e) =>
                                        setData('project', e.target.value)
                                    }
                                />
                                <InputError message={errors.project} />
                            </div>
                            <div className="flex flex-col gap-2 sm:col-span-2">
                                <Label htmlFor="q-document">
                                    Támogatói okirat (opcionális, PDF,
                                    legfeljebb 5 MB)
                                </Label>
                                <Input
                                    id="q-document"
                                    type="file"
                                    accept="application/pdf"
                                    onChange={(e) =>
                                        setData(
                                            'document',
                                            e.target.files?.[0] ?? null,
                                        )
                                    }
                                />
                                <InputError message={errors.document} />
                            </div>
                            <div className="flex flex-col gap-2 sm:col-span-2">
                                <Label htmlFor="q-notes">
                                    Megjegyzés (opcionális)
                                </Label>
                                <textarea
                                    id="q-notes"
                                    rows={2}
                                    maxLength={1500}
                                    className={textareaClass}
                                    value={data.notes}
                                    onChange={(e) =>
                                        setData('notes', e.target.value)
                                    }
                                />
                                <InputError message={errors.notes} />
                            </div>
                            <div className="flex flex-col gap-2 sm:col-span-2">
                                <div className="flex items-start gap-3">
                                    <Checkbox
                                        id="q-consent"
                                        checked={data.consent}
                                        onCheckedChange={(checked) =>
                                            setData('consent', checked === true)
                                        }
                                        className="mt-0.5"
                                    />
                                    <Label
                                        htmlFor="q-consent"
                                        className="leading-snug font-normal"
                                    >
                                        Hozzájárulok a megadott adataim
                                        ajánlatkérés céljából történő
                                        kezeléséhez.
                                    </Label>
                                </div>
                                <InputError message={errors.consent} />
                            </div>
                        </div>

                        {(generalErrors.length > 0 || failure) && (
                            <div
                                className="rounded-xl border border-red-300/60 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-700/50 dark:bg-red-950/30 dark:text-red-200"
                                role="alert"
                            >
                                {[...generalErrors, failure]
                                    .filter(Boolean)
                                    .map((m) => (
                                        <p key={m}>{m}</p>
                                    ))}
                            </div>
                        )}

                        <Button
                            type="submit"
                            size="lg"
                            className="w-full rounded-full bg-[#0d6efd] text-white hover:bg-[#0b5ed7]"
                            disabled={processing || !totals.count}
                        >
                            {processing
                                ? 'Mentés folyamatban…'
                                : 'Ajánlatkérés elküldése'}
                        </Button>
                    </form>
                )}
            </DialogContent>
        </Dialog>
    );
}
