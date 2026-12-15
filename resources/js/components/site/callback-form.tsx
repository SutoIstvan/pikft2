import { Link, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import InputError from '@/components/input-error';

/** "Visszahívás kérése" – phone callback request form (footer). */
export default function CallbackForm() {
    const { data, setData, post, processing, errors, reset } = useForm({
        phone: '',
        accept: false as boolean,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/phone', {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    };

    return (
        <form onSubmit={submit} className="flex flex-col gap-3">
            <div className="flex flex-col gap-2 sm:flex-row">
                <label htmlFor="callback-phone" className="sr-only">
                    Telefonszám
                </label>
                <Input
                    id="callback-phone"
                    type="tel"
                    placeholder="Telefonszám"
                    value={data.phone}
                    onChange={(e) => setData('phone', e.target.value)}
                    className="h-10 rounded-full px-4"
                    required
                />
                <Button
                    type="submit"
                    disabled={processing}
                    className="h-10 rounded-full px-6"
                >
                    Elküldés
                </Button>
            </div>
            <InputError message={errors.phone} />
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
                    .
                </span>
            </label>
            <InputError message={errors.accept} />
        </form>
    );
}
