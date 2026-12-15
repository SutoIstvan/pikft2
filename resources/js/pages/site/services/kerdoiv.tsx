import { Head, useForm } from '@inertiajs/react';
import { Download, Send } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import InputError from '@/components/input-error';
import PageHero from '@/components/site/page-hero';
import Reveal from '@/components/site/reveal';
import { selectClass } from '@/components/site/contact-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { kerdoivSections } from '@/data/kerdoiv-schema';
import type { QCondition, QField, QOption } from '@/data/kerdoiv-schema';

type Values = Record<string, string | string[]>;

const textareaClass =
    'flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-xs outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 md:text-sm dark:bg-input/30';

const allFields = kerdoivSections.flatMap((s) => s.fields);

const initialValues: Values = Object.fromEntries(
    allFields.map((f) => [f.name, f.type === 'checkboxes' ? [] : '']),
);

const optValue = (o: QOption) => (typeof o === 'string' ? o : o.value);
const optLabel = (o: QOption) => (typeof o === 'string' ? o : o.label);

function isVisible(cond: QCondition | undefined, values: Values): boolean {
    if (!cond) return true;
    if ('any' in cond) return cond.any.some((c) => isVisible(c, values));
    return cond.in.includes(values[cond.field] as string);
}

/** Drops values of fields hidden by their condition, so stale answers aren't sent. */
function visibleValues(values: Values): Values {
    return Object.fromEntries(
        allFields.map((f) => [
            f.name,
            isVisible(f.showIf, values)
                ? values[f.name]
                : f.type === 'checkboxes'
                  ? []
                  : '',
        ]),
    );
}

function xsrfToken(): string {
    const match = document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]*)/);
    return match ? decodeURIComponent(match[1]) : '';
}

const wide = (f: QField) =>
    f.type === 'textarea' || f.type === 'checkboxes' || f.type === 'radio';

function FieldInput({
    field,
    value,
    onChange,
}: {
    field: QField;
    value: string | string[];
    onChange: (v: string | string[]) => void;
}) {
    const id = `q-${field.name}`;

    switch (field.type) {
        case 'textarea':
            return (
                <textarea
                    id={id}
                    rows={3}
                    className={textareaClass}
                    placeholder={field.placeholder}
                    value={value as string}
                    onChange={(e) => onChange(e.target.value)}
                />
            );
        case 'select':
            return (
                <select
                    id={id}
                    className={selectClass}
                    value={value as string}
                    onChange={(e) => onChange(e.target.value)}
                >
                    {(field.options ?? []).map((o) => (
                        <option key={optValue(o)} value={optValue(o)}>
                            {optLabel(o)}
                        </option>
                    ))}
                </select>
            );
        case 'radio':
            return (
                <div className="flex flex-wrap gap-2">
                    {(field.options ?? []).map((o) => {
                        const v = optValue(o);
                        const active = value === v;

                        return (
                            <label
                                key={v}
                                className={`cursor-pointer rounded-full border px-4 py-1.5 text-sm transition-colors ${
                                    active
                                        ? 'border-[#0d6efd] bg-[#0d6efd]/10 text-[#0d6efd]'
                                        : 'border-border text-muted-foreground hover:bg-muted'
                                }`}
                            >
                                <input
                                    type="radio"
                                    name={field.name}
                                    value={v}
                                    checked={active}
                                    onChange={() => onChange(v)}
                                    className="sr-only"
                                />
                                {optLabel(o)}
                            </label>
                        );
                    })}
                </div>
            );
        case 'checkboxes': {
            const list = value as string[];

            return (
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {(field.options ?? []).map((o) => {
                        const v = optValue(o);

                        return (
                            <label
                                key={v}
                                className="flex items-start gap-2 text-sm text-muted-foreground"
                            >
                                <input
                                    type="checkbox"
                                    className="mt-0.5 size-4 shrink-0 accent-[#0d6efd]"
                                    checked={list.includes(v)}
                                    onChange={(e) =>
                                        onChange(
                                            e.target.checked
                                                ? [...list, v]
                                                : list.filter((x) => x !== v),
                                        )
                                    }
                                />
                                <span>{optLabel(o)}</span>
                            </label>
                        );
                    })}
                </div>
            );
        }
        default:
            return (
                <Input
                    id={id}
                    type={field.type}
                    placeholder={field.placeholder}
                    required={field.required}
                    value={value as string}
                    onChange={(e) => onChange(e.target.value)}
                />
            );
    }
}

export default function Kerdoiv() {
    const [downloading, setDownloading] = useState(false);
    const { data, setData, post, processing, errors, reset, transform } =
        useForm<Values>(initialValues);

    transform((values) => visibleValues(values));

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/services/kerdoiv/submit', {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    };

    const downloadPdf = async () => {
        setDownloading(true);

        try {
            const res = await fetch('/services/kerdoiv/pdf', {
                method: 'POST',
                credentials: 'same-origin',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/pdf',
                    'X-XSRF-TOKEN': xsrfToken(),
                },
                body: JSON.stringify(visibleValues(data)),
            });

            if (!res.ok) throw new Error(String(res.status));

            const url = URL.createObjectURL(await res.blob());
            const a = document.createElement('a');
            a.href = url;
            a.download = `weboldal_kerdoiv_${new Date().toISOString().slice(0, 10)}.pdf`;
            a.click();
            URL.revokeObjectURL(url);
        } catch {
            toast.error('A PDF letöltése nem sikerült. Kérjük, próbálja újra.');
        } finally {
            setDownloading(false);
        }
    };

    const fieldErrors = errors as Record<string, string | undefined>;

    return (
        <>
            <Head title="Weboldal készítési kérdőív" />

            <PageHero
                badge="Webfejlesztés"
                before="Weboldal készítési "
                highlight="kérdőív"
                description={
                    <p>
                        A kérdőív célja, hogy a weboldal készítéséhez szükséges
                        alapinformációkat, tartalmi igényeket, arculati
                        elképzeléseket és technikai adatokat előzetesen
                        összegyűjtsük.
                    </p>
                }
            />

            <section className="pb-10 md:pb-16">
                <form
                    onSubmit={submit}
                    className="mx-auto flex max-w-5xl flex-col gap-5 px-4 lg:px-8"
                >
                    {kerdoivSections.map((section) => (
                        <Reveal key={section.title}>
                            <fieldset className="rounded-xl border border-border bg-background/60 p-6 backdrop-blur-sm md:p-8">
                                <legend className="sr-only">
                                    {section.title}
                                </legend>
                                <h2 className="text-xl font-medium">
                                    {section.title}
                                </h2>
                                {section.description && (
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        {section.description}
                                    </p>
                                )}

                                <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                                    {section.fields
                                        .filter((f) =>
                                            isVisible(f.showIf, data),
                                        )
                                        .map((field) => (
                                            <div
                                                key={field.name}
                                                className={`flex flex-col gap-2 ${wide(field) ? 'md:col-span-2' : ''}`}
                                            >
                                                {field.label && (
                                                    <Label
                                                        htmlFor={`q-${field.name}`}
                                                    >
                                                        {field.label}
                                                        {field.required && ' *'}
                                                    </Label>
                                                )}
                                                <FieldInput
                                                    field={field}
                                                    value={data[field.name]}
                                                    onChange={(v) =>
                                                        setData(field.name, v)
                                                    }
                                                />
                                                {field.help && (
                                                    <p className="text-xs text-muted-foreground">
                                                        {field.help}
                                                    </p>
                                                )}
                                                <InputError
                                                    message={
                                                        fieldErrors[field.name]
                                                    }
                                                />
                                            </div>
                                        ))}
                                </div>
                            </fieldset>
                        </Reveal>
                    ))}

                    <div className="flex flex-col gap-3 rounded-xl border border-border bg-background/60 p-6 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between md:p-8">
                        <p className="text-sm text-muted-foreground">
                            A *-gal jelölt mezők kitöltése kötelező.
                        </p>
                        <div className="flex flex-wrap gap-3">
                            <Button
                                type="button"
                                variant="outline"
                                className="h-11 rounded-full px-6"
                                onClick={downloadPdf}
                                disabled={downloading}
                            >
                                <Download className="size-4" />
                                {downloading ? 'Készül...' : 'PDF letöltése'}
                            </Button>
                            <Button
                                type="submit"
                                className="h-11 rounded-full px-8"
                                disabled={processing}
                            >
                                <Send className="size-4" />
                                {processing ? 'Küldés...' : 'Kérdőív elküldése'}
                            </Button>
                        </div>
                    </div>
                </form>
            </section>
        </>
    );
}
