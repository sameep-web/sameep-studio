import { site } from "@/data/site";

export default function Marquee() {
    const items = site.marquee;
    return (
        <div className="border-y border-line bg-coal/50 py-6 overflow-hidden max-w-full" aria-hidden="true">
            <div className="flex w-max animate-marquee">
                {[0, 1].map((copy) => (
                    <div key={copy} className="flex items-center shrink-0" aria-hidden={copy === 1}>
                        {items.map((item) => (
                            <span key={`${copy}-${item}`} className="flex items-center">
                                <span className="font-grotesk font-medium uppercase tracking-[0.12em] text-xl md:text-2xl text-bone/85 px-8 whitespace-nowrap">
                                    {item}
                                </span>
                                <span className="size-1.5 bg-ember rotate-45 shrink-0" />
                            </span>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}
