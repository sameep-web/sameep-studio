import { Reveal } from "@/components/Reveal";

export default function SectionHead({ eyebrow, title, desc, testid }) {
    return (
        <div className="mb-14 md:mb-20" data-testid={testid}>
            <Reveal>
                <p className="eyebrow">{eyebrow}</p>
            </Reveal>
            <Reveal delay={0.08}>
                <h2 className="font-grotesk font-bold tracking-tight leading-[1.02] text-4xl md:text-6xl mt-5 max-w-4xl">
                    {title}
                </h2>
            </Reveal>
            {desc && (
                <Reveal delay={0.16}>
                    <p className="text-ash leading-relaxed max-w-xl mt-6 text-base md:text-lg">{desc}</p>
                </Reveal>
            )}
        </div>
    );
}
