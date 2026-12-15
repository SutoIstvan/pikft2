import { Head } from '@inertiajs/react';
import DimopLanding from '@/components/site/dimop/dimop-landing';
import { dimopMaliContent } from '@/data/dimop-landings';

export default function DimopMali() {
    return (
        <>
            <Head title="DIMOP Plusz 1.2.6/B-26 – digitális fejlesztés akár 90% támogatással">
                <meta
                    name="description"
                    content="DIMOP Plusz 1.2.6/B-26 pályázat: 3–12 millió Ft támogatás hardverre, szoftverre, szolgáltatásra és képzésre. Tervezéstől a megvalósításig."
                />
            </Head>
            <DimopLanding content={dimopMaliContent} />
        </>
    );
}
