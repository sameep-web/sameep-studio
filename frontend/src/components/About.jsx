import { Reveal } from "@/components/Reveal";
import { aboutImage } from "@/data/projects";
import { site } from "@/data/site";

export default function About() {
    const a = site.about;
    return (
        <section id="about" className="py-24 md:py-36 scroll-mt-20">
            <div className="container-x grid md:grid-cols-12 gap-12 md:gap-10">
                <div className="md:col-span-5">
                    <div className="md:sticky md:top-28">
                        <Reveal>
                            <p className="eyebrow">{a.eyebrow} — 05</p>
                        </Reveal>
                        <Reveal delay={0.08}>
                            <h2 className="font-grotesk font-bold tracking-tight leading-[0.95] text-5xl md:text-7xl mt-5">
                                BEHIND THE CREATIVE WORK<span className="text-ember">.</span>
                            </h2>
                        </Reveal>
                        <Reveal delay={0.16}>
                            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ash mt-6">{a.role}</p>
                        </Reveal>
                        <Reveal delay={0.2}>
                            <div className="relative overflow-hidden border border-line mt-10 group aspect-[4/5] md:aspect-[4/4.6]">
                                <img
                                    src={aboutImage}
                                    alt="Night studio desk with laptop and warm lamp light — creative workspace"
                                    loading="lazy"
                                    className="w-full h-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
                                <p className="absolute bottom-4 left-4 font-mono text-[9px] uppercase tracking-[0.2em] text-bone/80">
                                    Placeholder — replace with your portrait
                                </p>
                            </div>
                        </Reveal>
                    </div>
                </div>

                <div className="md:col-span-7">
                    <Reveal>
                        <p className="text-xl md:text-2xl leading-relaxed text-bone/95 font-grotesk font-medium">
                            {a.intro}
                        </p>
                    </Reveal>
                    <Reveal delay={0.08}>
                        <p className="text-ash leading-relaxed mt-8 text-base md:text-lg">{a.intro2}</p>
                    </Reveal>

                    <Reveal delay={0.1}>
                        <div className="mt-16 border-t border-line" data-testid="about-practice-areas">
                            {a.areas.map((area, i) => (
                                <div key={area.title} className="grid grid-cols-12 gap-4 py-6 border-b border-line group">
                                    <span className="col-span-2 sm:col-span-1 font-mono text-xs text-ember pt-1">
                                        0{i + 1}
                                    </span>
                                    <h3 className="col-span-10 sm:col-span-4 font-grotesk font-semibold text-base md:text-lg tracking-tight">
                                        {area.title}
                                    </h3>
                                    <p className="col-span-12 sm:col-span-7 text-sm text-ash leading-relaxed sm:pl-4">
                                        {area.detail}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </Reveal>

                    <Reveal delay={0.12}>
                        <div className="mt-16">
                            <p className="eyebrow mb-8">Tools in rotation</p>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3" data-testid="about-tools">
                                {a.tools.map((t) => (
                                    <div
                                        key={t.name}
                                        className="border border-line bg-coal/60 px-4 py-4 hover:border-linebright transition-colors duration-300"
                                    >
                                        <p className="font-grotesk font-medium text-sm text-bone">{t.name}</p>
                                        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ash mt-1.5">{t.cat}</p>
                                    </div>
                                ))}
                            </div>
                            <p className="text-xs text-ash/80 mt-5 italic">{a.toolsNote}</p>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
