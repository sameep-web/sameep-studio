import { Reveal } from "@/components/Reveal";
import SectionHead from "@/components/SectionHead";
import { site } from "@/data/site";

export default function Services() {
    return (
        <section id="services" className="py-24 md:py-36 bg-coal/40 border-y border-line scroll-mt-20">
            <div className="container-x">
                <SectionHead
                    testid="services-heading"
                    eyebrow="What We Create 02"
                    title="WHAT WE CREATE"
                    desc="Five disciplines, one practice — creative direction at the frontier of generative production."
                />

                <div className="border-t border-line">
                    {site.services.map((s, i) => (
                        <Reveal key={s.number} delay={0.04 * i}>
                            <article className="group grid md:grid-cols-12 gap-6 md:gap-8 border-b border-line py-10 md:py-14 hover:bg-ink/40 transition-colors duration-500 px-2 md:px-6 -mx-2 md:-mx-6">
                                <div className="md:col-span-1">
                                    <span className="font-mono text-sm text-ember">/{s.number}</span>
                                </div>
                                <div className="md:col-span-5">
                                    <h3 className="font-grotesk font-semibold tracking-tight text-2xl md:text-4xl leading-tight transition-transform duration-500 group-hover:translate-x-2">
                                        {s.title}
                                    </h3>
                                    <p className="text-ash text-sm md:text-base leading-relaxed mt-4 max-w-md">{s.tagline}</p>
                                </div>
                                <div className="md:col-span-6">
                                    <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3 md:pt-2">
                                        {s.bullets.map((b) => (
                                            <li key={b} className="flex items-center gap-3 text-sm text-bone/80">
                                                <span className="size-1 bg-ember rotate-45 shrink-0" />
                                                {b}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </article>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
