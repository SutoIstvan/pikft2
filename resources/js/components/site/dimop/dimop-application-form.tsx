import { Link, useForm } from '@inertiajs/react';
import { TriangleAlert } from 'lucide-react';
import { useState } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import DimopCalculator, {
    computeCalc,
    initialCalcState,
} from './dimop-calculator';
import type { CalcState } from './dimop-calculator';

const selectClass =
    'border-input flex h-9 w-full rounded-md border bg-transparent px-3 py-1 text-base shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 md:text-sm';

function StepHeader({ n, title }: { n: number; title: string }) {
    return (
        <div className="flex items-center gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#0d6efd] text-sm font-semibold text-white">
                {n}
            </span>
            <h3 className="text-xl font-medium">{title}</h3>
        </div>
    );
}

/**
 * Step 3 (applicant data) + Step 4 (calculation) of the DIMOP application, submitted together.
 */
export default function DimopApplicationForm() {
    const [calc, setCalc] = useState<CalcState>(initialCalcState);
    const [notEligible, setNotEligible] = useState(false);

    const { data, setData, post, processing, errors, transform, reset } =
        useForm({
            name: '',
            company: '',
            phone: '',
            email: '',
            business_year: '',
            company_location: '',
            webshop: '',
            documents: [] as File[],
            accept: false as boolean,
        });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();

        const result = computeCalc(calc);
        transform((form) => ({
            ...form,
            mode: calc.mode,
            eszkozok: result.deviceRows
                .filter((r) => r.total > 0)
                .map((r) => ({
                    nev: r.item.nev,
                    egysegar: r.unit,
                    mennyiseg: r.q,
                    osszesen: r.total,
                })),
            immaterialis: result.groups.flatMap((g) =>
                g.rows
                    .filter((r) => r.total > 0)
                    .map((r) => ({
                        cel: g.group.title,
                        nev: r.item.nev,
                        me: r.item.me,
                        egysegar: r.unit,
                        mennyiseg: r.q,
                        felhasznalo: r.f,
                        osszesen: r.total,
                    })),
            ),
        }));

        post('/kalkulacio', {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                reset();
                setCalc(initialCalcState);
            },
        });
    };

    const errorList = Object.values(errors);

    return (
        <form onSubmit={submit} className="flex flex-col gap-10">
            {/* STEP 3 */}
            <div className="flex flex-col gap-6 rounded-2xl border border-border bg-background/60 p-6 backdrop-blur-sm md:p-8">
                <StepHeader n={3} title="Add meg a pályázó adatait!" />
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="d-name">Neved *</Label>
                        <Input
                            id="d-name"
                            placeholder="Kovács János"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            required
                        />
                        <InputError message={errors.name} />
                    </div>
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="d-company">Cég adószám *</Label>
                        <Input
                            id="d-company"
                            placeholder="12345678-1-12"
                            value={data.company}
                            onChange={(e) => setData('company', e.target.value)}
                            required
                        />
                        <InputError message={errors.company} />
                    </div>
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="d-phone">Telefonszám *</Label>
                        <Input
                            id="d-phone"
                            type="tel"
                            placeholder="+36 30 000 0000"
                            value={data.phone}
                            onChange={(e) => setData('phone', e.target.value)}
                            required
                        />
                        <InputError message={errors.phone} />
                    </div>
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="d-email">E-mail cím *</Label>
                        <Input
                            id="d-email"
                            type="email"
                            placeholder="pelda@ceg.hu"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            required
                        />
                        <InputError message={errors.email} />
                    </div>
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="d-year">
                            Rendelkezel 1 lezárt üzleti évvel? *
                        </Label>
                        <select
                            id="d-year"
                            className={selectClass}
                            value={data.business_year}
                            required
                            onChange={(e) => {
                                if (e.target.value === 'nem') {
                                    setNotEligible(true);
                                    setData('business_year', '');

                                    return;
                                }

                                setData('business_year', e.target.value);
                            }}
                        >
                            <option value="" disabled>
                                Kérem válasszon!
                            </option>
                            <option value="igen">igen</option>
                            <option value="nem">nem</option>
                        </select>
                        <InputError message={errors.business_year} />
                    </div>
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="d-location">Cég székhelye *</Label>
                        <select
                            id="d-location"
                            className={selectClass}
                            value={data.company_location}
                            required
                            onChange={(e) =>
                                setData('company_location', e.target.value)
                            }
                        >
                            <option value="" disabled>
                                Kérem válasszon!
                            </option>
                            <option value="Magyarország, kivéve Budapest">
                                Magyarország, kivéve Budapest
                            </option>
                            <option value="Budapest">Budapest</option>
                        </select>
                        <InputError message={errors.company_location} />
                    </div>
                    <div className="flex flex-col gap-2 md:col-span-2">
                        <Label htmlFor="d-webshop">
                            Rendelkezel már webáruházzal? *
                        </Label>
                        <select
                            id="d-webshop"
                            className={selectClass}
                            value={data.webshop}
                            required
                            onChange={(e) => setData('webshop', e.target.value)}
                        >
                            <option value="" disabled>
                                Kérem válasszon!
                            </option>
                            <option value="Igen, UNAS áruházam van">
                                Igen, UNAS áruházam van
                            </option>
                            <option value="Igen, de nem UNAS áruházam van">
                                Igen, de nem UNAS áruházam van
                            </option>
                            <option value="Nincs webáruházam">
                                Nincs webáruházam
                            </option>
                        </select>
                        <InputError message={errors.webshop} />
                    </div>
                    <div className="flex flex-col gap-2 md:col-span-2">
                        <Label htmlFor="d-docs">
                            Cégszerűen aláírva küldd el a felmérés eredményét az
                            alábbi mező segítségével.
                        </Label>
                        <Input
                            id="d-docs"
                            type="file"
                            multiple
                            accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.zip"
                            className="h-auto py-2"
                            onChange={(e) =>
                                setData(
                                    'documents',
                                    Array.from(e.target.files ?? []),
                                )
                            }
                        />
                        <p className="text-xs text-muted-foreground">
                            Több fájlt is kijelölhet (max. 10 MB / fájl). Tartsa
                            lenyomva a Ctrl/Cmd gombot több fájl
                            kiválasztásához.
                        </p>
                        <InputError message={errors.documents} />
                    </div>
                </div>
            </div>

            {/* STEP 4 */}
            <div className="flex flex-col gap-6">
                <StepHeader n={4} title="Készíts kalkulációt" />
                <p className="text-sm leading-relaxed text-muted-foreground">
                    A támogatás összege előre meghatározott egységköltségek
                    alapján kerül elszámolásra, nem a tényleges beszerzési ár
                    szerint. Az egységköltségek felmerülését nem kell
                    alátámasztania pénzügyi háttérdokumentumokkal (például
                    számlával, bankszámlakivonattal, összesítővel, illetve egyéb
                    számviteli bizonylattal, piaci árnak való megfelelést
                    alátámasztó dokumentumokkal), és a piaci árnak való
                    megfelelés sem vizsgálandó, ugyanakkor a fejlesztések
                    megvalósítását és a feltételek teljesítését igazolni
                    szükséges. A tervezés és az elszámolás során is a
                    Felhívásban egységköltségként megadott összegeket szükséges
                    figyelembe venni, azoktól eltérni nem lehetséges. Az
                    egységköltségek meghatározásakor az egységköltségekbe a
                    közvetett tevékenységekre jutó összegek is beépítésre
                    kerültek, így azokkal nem kell tételesen elszámolni.
                </p>
                <DimopCalculator state={calc} onChange={setCalc} />
            </div>

            {/* SUBMIT */}
            <div className="flex flex-col gap-4 rounded-2xl border border-border bg-background/60 p-6 md:p-8">
                <label className="flex items-start gap-2 text-sm text-muted-foreground">
                    <input
                        type="checkbox"
                        className="mt-0.5 size-4 accent-[#0d6efd]"
                        checked={data.accept}
                        onChange={(e) => setData('accept', e.target.checked)}
                        required
                    />
                    <span>
                        Elfogadom az{' '}
                        <Link
                            href="/gdpr"
                            className="text-[#0d6efd] hover:underline"
                        >
                            adatkezelési feltételeket
                        </Link>{' '}
                        és hozzájárulok, hogy felvegyék velem a kapcsolatot.
                    </span>
                </label>
                {errorList.length > 0 && (
                    <div className="rounded-lg border-l-4 border-red-500 bg-red-50 px-4 py-3 text-sm text-red-800 dark:bg-red-950/40 dark:text-red-300">
                        <strong>A beküldés nem sikerült:</strong>
                        <ul className="mt-1 list-disc pl-5">
                            {errorList.map((err) => (
                                <li key={err}>{err}</li>
                            ))}
                        </ul>
                    </div>
                )}
                <Button
                    type="submit"
                    disabled={processing}
                    className="h-12 w-fit rounded-full px-8"
                >
                    {processing ? 'Küldés...' : 'Kalkuláció küldése →'}
                </Button>
            </div>

            <Dialog open={notEligible} onOpenChange={setNotEligible}>
                <DialogContent className="text-center sm:max-w-md">
                    <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-950">
                        <TriangleAlert className="size-7" />
                    </div>
                    <DialogTitle className="text-center">
                        Nem indulhat a pályázaton
                    </DialogTitle>
                    <DialogDescription className="text-center">
                        Sajnos 1 lezárt üzleti év hiányában nem indulhat ezen a
                        pályázaton.
                    </DialogDescription>
                    <DialogFooter className="sm:justify-center">
                        <Button
                            type="button"
                            className="rounded-full px-8"
                            onClick={() => setNotEligible(false)}
                        >
                            Értem
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </form>
    );
}
