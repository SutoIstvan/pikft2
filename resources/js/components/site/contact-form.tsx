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
import { serviceLinks } from '@/data/site';

export const selectClass =
    'border-input flex h-9 w-full rounded-md border bg-transparent px-3 py-1 text-base shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 md:text-sm dark:bg-input/30';

type ContactFormProps = {
    /** DIMOP lead form: adds eligibility selects, hides the service select, message becomes optional. */
    dimop?: boolean;
    /** Preselected service / package name sent with the request. */
    service?: string;
    companyLabel?: string;
    companyPlaceholder?: string;
    messageLabel?: string;
    messagePlaceholder?: string;
    submitLabel?: string;
};

export default function ContactForm({
    dimop = false,
    service = '',
    companyLabel = 'Cégnév',
    companyPlaceholder,
    messageLabel = 'Rövid leírása, egyéb üzenet',
    messagePlaceholder,
    submitLabel = 'Üzenet elküldése',
}: ContactFormProps) {
    const [notEligible, setNotEligible] = useState(false);
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        company: '',
        phone: '',
        service,
        business_year: '',
        company_location: '',
        webshop: '',
        message: '',
        accept: false as boolean,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/contact', {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    };

    return (
        <form
            onSubmit={submit}
            className="grid grid-cols-1 gap-5 md:grid-cols-2"
        >
            <div className="flex flex-col gap-2">
                <Label htmlFor="cf-name">Név *</Label>
                <Input
                    id="cf-name"
                    placeholder="Kovács János"
                    value={data.name}
                    onChange={(e) => setData('name', e.target.value)}
                    required
                />
                <InputError message={errors.name} />
            </div>
            <div className="flex flex-col gap-2">
                <Label htmlFor="cf-company">{companyLabel}</Label>
                <Input
                    id="cf-company"
                    placeholder={companyPlaceholder}
                    value={data.company}
                    onChange={(e) => setData('company', e.target.value)}
                />
                <InputError message={errors.company} />
            </div>
            <div className="flex flex-col gap-2">
                <Label htmlFor="cf-phone">Telefonszám</Label>
                <Input
                    id="cf-phone"
                    type="tel"
                    placeholder="+36 30 000 0000"
                    value={data.phone}
                    onChange={(e) => setData('phone', e.target.value)}
                />
                <InputError message={errors.phone} />
            </div>
            <div className="flex flex-col gap-2">
                <Label htmlFor="cf-email">E-mail cím *</Label>
                <Input
                    id="cf-email"
                    type="email"
                    placeholder="pelda@ceg.hu"
                    value={data.email}
                    onChange={(e) => setData('email', e.target.value)}
                    required
                />
                <InputError message={errors.email} />
            </div>

            {dimop ? (
                <>
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="cf-year">
                            Rendelkezel 1 lezárt üzleti évvel? *
                        </Label>
                        <select
                            id="cf-year"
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
                        <Label htmlFor="cf-location">Cég székhelye *</Label>
                        <select
                            id="cf-location"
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
                        <Label htmlFor="cf-webshop">
                            Rendelkezel már webáruházzal? *
                        </Label>
                        <select
                            id="cf-webshop"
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
                </>
            ) : (
                <div className="flex flex-col gap-2 md:col-span-2">
                    <Label htmlFor="cf-service">Szolgáltatás</Label>
                    <select
                        id="cf-service"
                        className={selectClass}
                        value={data.service}
                        onChange={(e) => setData('service', e.target.value)}
                    >
                        <option value="">Válasszon...</option>
                        {serviceLinks.map((s) => (
                            <option key={s.href} value={s.title}>
                                {s.title}
                            </option>
                        ))}
                        <option value="DIMOP Plusz pályázat">
                            DIMOP Plusz pályázat
                        </option>
                        <option value="OKM Business">OKM Business</option>
                        <option value="Egyéb">Egyéb</option>
                    </select>
                    <InputError message={errors.service} />
                </div>
            )}

            <div className="flex flex-col gap-2 md:col-span-2">
                <Label htmlFor="cf-message">
                    {messageLabel}
                    {!dimop && ' *'}
                </Label>
                <textarea
                    id="cf-message"
                    rows={5}
                    placeholder={messagePlaceholder}
                    className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-xs outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 md:text-sm dark:bg-input/30"
                    value={data.message}
                    onChange={(e) => setData('message', e.target.value)}
                    required={!dimop}
                    minLength={dimop ? undefined : 10}
                />
                <InputError message={errors.message} />
            </div>
            <div className="flex flex-col gap-2 md:col-span-2">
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
                        </Link>
                        {dimop
                            ? ' és hozzájárulok, hogy felvegyék velem a kapcsolatot.'
                            : '.'}
                    </span>
                </label>
                <InputError message={errors.accept} />
            </div>
            <div className="flex flex-col gap-2 md:col-span-2">
                <Button
                    type="submit"
                    disabled={processing}
                    className="h-11 w-fit rounded-full px-8"
                >
                    {processing ? 'Küldés...' : submitLabel}
                </Button>
                <p className="text-xs text-muted-foreground">
                    Az üzenet elküldésével nem vállalsz kötelezettséget.
                </p>
            </div>

            {dimop && (
                <Dialog open={notEligible} onOpenChange={setNotEligible}>
                    <DialogContent className="text-center sm:max-w-md">
                        <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-950">
                            <TriangleAlert className="size-7" />
                        </div>
                        <DialogTitle className="text-center">
                            Nem indulhat a pályázaton
                        </DialogTitle>
                        <DialogDescription className="text-center">
                            Sajnos 1 lezárt üzleti év hiányában nem indulhat
                            ezen a pályázaton.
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
            )}
        </form>
    );
}
