import { Head } from '@inertiajs/react';
import DimopLanding from '@/components/site/dimop/dimop-landing';
import { dimopPluszContent } from '@/data/dimop-landings';

export default function DimopPlusz() {
    return (
        <>
            <Head title="DIMOP Plusz 1.2.6/B – pályázati lehetőségek vállalkozásoknak">
                <meta
                    name="description"
                    content="DIMOP Plusz 1.2.6/B akár 12M Ft, 90% támogatás. Weboldal, webshop UNAS, ERP, CRM, AI és felhő megoldások eszközbeszerzéssel."
                />
            </Head>
            <DimopLanding content={dimopPluszContent} />
        </>
    );
}
