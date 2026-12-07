import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { projects } from "@/data/projects";
import SectionHead from "@/components/SectionHead";

const SPANS = [
    { span: "md:col-span-7", aspect: "aspect-[16/11]" },
    { span: "md:col-span-5 md:mt-32", aspect: "aspect-[4/5] md:aspect-[4/4.4]" },
    { span: "md:col-span-5", aspect: "aspect-[4/5]" },
    { span: "md:col-span-7 md:mt-32", aspect: "aspect-[16/11]" },
    { span: "md:col-span-12", aspect: "aspect-[16/10] md:aspect-[21/8]" },
];

export default function SelectedWork() {
    return (
        <section id="work" className="py-24 md:py-36 scroll-mt-20">
            <div className="container-x">
                <SectionHead
                    testid="selected-work-heading"
                    eyebrow="Selected Work 01"
                    title="SELECTED WORK"
                    desc="A selection of visual experiments, commercial concepts and creative productions."
                />

                <Reveal>
                    <p className="flex items-start gap-3 mb-14 md:mb-20 max-w-xl font-mono text-[10px] md:text-[11px] uppercase tracking-[0.18em] leading-relaxed text-ash border border-line bg-coal/60 px-5 py-4">
                        <span className="size-1.5 rounded-full bg-ember shrink-0 mt-1 animate-pulse-dot" />
                        All projects are self-initiated demonstration concepts with placeholder media — not client work.
                    </p>
                </Reveal>

                <div className="grid md:grid-cols-12 gap-x-6 gap-y-16 md:gap-y-8">
                    {projects.map((p, i) => (
                        <Reveal key={p.slug} className={`col-span-1 ${SPANS[i].span}`} delay={0.05 * (i % 2)}>
                            <Link
                                to={`/work/${p.slug}`}
                                data-testid={`project-card-${p.slug}`}
                                className="group block"
                                aria-label={`View case study: ${p.title}`}
                            >
                                <div className={`relative overflow-hidden border border-line bg-surface ${SPANS[i].aspect}`}>
                                    <img
                                        src={p.thumb}
                                        alt={`${p.title} — ${p.category} placeholder visual`}
                                        loading="lazy"
                                        className="w-full h-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-ink/10 opacity-70 group-hover:opacity-90 transition-opacity duration-500" />
                                    <span className="absolute top-4 left-4 font-mono text-[9px] uppercase tracking-[0.2em] text-bone/90 bg-ink/60 backdrop-blur border border-linebright/60 px-3 py-1.5">
                                        {p.badge}
                                    </span>
                                    <span className="absolute bottom-5 right-5 size-12 rounded-full border border-bone/30 bg-ink/50 backdrop-blur flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                                        <ArrowUpRight className="w-5 h-5 text-bone" />
                                    </span>
                                    <span className="absolute bottom-5 left-5 font-mono text-[10px] tracking-[0.2em] text-bone/70">
                                        0{i + 1}
                                    </span>
                                </div>
                                <div className="flex items-start justify-between gap-6 mt-5">
                                    <div>
                                        <h3 className="font-grotesk font-semibold tracking-tight text-xl md:text-2xl group-hover:text-ember transition-colors duration-300">
                                            {p.title}
                                        </h3>
                                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash mt-2">{p.category}</p>
                                        <p className="text-sm text-ash mt-3 max-w-md leading-relaxed hidden md:block">
                                            {p.cardDescription}
                                        </p>
                                    </div>
                                    <span className="font-mono text-xs text-ash shrink-0 mt-1.5">{p.year}</span>
                                </div>
                            </Link>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
