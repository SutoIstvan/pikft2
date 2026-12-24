type CatalogHeroProps = {
    heading: string;
    description: string;
};

/** Concentric ring pattern in the right part of the hero (from the original page). */
const rings = {
    background:
        'repeating-radial-gradient(ellipse at 98% 140%, transparent 0 13px, #6ba6d14a 14px 15px, transparent 16px 21px)',
};

/**
 * Dark blue hero with the "Modern Vállalkozások Programja – Minősített beszállítója"
 * speech bubble, as on the original pibt catalog page.
 */
export default function CatalogHero({
    heading,
    description,
}: CatalogHeroProps) {
    return (
        <section className="mx-auto max-w-7xl px-4 pt-6 pb-4 lg:px-8 xl:px-16">
            <div className="relative grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[20px] bg-[#112944] p-[22px] text-white sm:px-[4%] sm:py-8 md:grid-cols-[1fr_auto] md:gap-[6%]">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 left-[64%]"
                    style={rings}
                />

                <div className="relative z-[1]">
                    <b className="text-[13px] tracking-[.1em] text-[#ff9d67]">
                        DIMOP Plusz-1.2.6/B-26 és DIMOP Plusz-1.2.6/C-26
                    </b>
                    <h1 className="my-2.5 text-[clamp(28px,4vw,47px)] leading-[1.13] font-semibold tracking-[-.04em]">
                        {heading}
                    </h1>
                    <p className="max-w-[84ch] text-[#d8e6f4]">{description}</p>
                </div>

                <div className="relative z-[1] justify-self-center rounded-[23px] bg-white px-[19px] pt-[15px] pb-3 text-[#082b65] shadow-[0_10px_24px_#07152555] md:justify-self-auto md:px-6 md:pt-[21px] md:pb-4">
                    {/* Speech bubble tail: points up on mobile, left on desktop. */}
                    <span
                        aria-hidden="true"
                        className="absolute -top-[15px] left-[31px] h-[26px] w-6 bg-white [clip-path:polygon(0_0,100%_75%,15%_75%)] md:top-auto md:bottom-[25px] md:-left-5 md:[clip-path:polygon(100%_0,0_100%,100%_85%)]"
                    />
                    <img
                        src="/logo-mvp.png"
                        alt="Modern Vállalkozások Programja"
                        className="mx-auto block w-[178px] md:w-[210px]"
                    />
                    <strong className="mt-2.5 flex items-center justify-center gap-2 border-t border-[#dfe7ef] pt-[9px] text-base md:mt-3.5 md:pt-3 md:text-[17px]">
                        <svg
                            width="23"
                            height="23"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#f58213"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <circle cx="12" cy="12" r="10" />
                            <path d="m7 12 3.5 3.5 6.5-7" />
                        </svg>
                        Minősített beszállítója
                    </strong>
                </div>
            </div>
        </section>
    );
}
