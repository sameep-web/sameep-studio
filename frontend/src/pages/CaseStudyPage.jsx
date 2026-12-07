import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { MaskedLine, Reveal } from "@/components/Reveal";
import { projects } from "@/data/projects";

const Section = ({ num, title, children }) => (
    <div className="border-t border-line py-12 md:py-16">
        <div className="flex items-baseline gap-5 mb-8">
            <span className="font-mono text-xs text-ember">{num}</span>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.24em] text-bone/90">{title}</h2>
        </div>
        {children}
    </div>
);

export default function CaseStudyPage() {
    const { slug } = useParams();
    const navigate = useNavigate();
    const index = projects.findIndex((p) => p.slug === slug);
    if (index === -1) return <Navigate to="/" replace />;
    const p = projects[index];
    const prev = projects[(index - 1 + projects.length) % projects.length];
    const next = projects[(index + 1) % projects.length];

    return (
        <article data-testid="case-study-page" className="pt-28 md:pt-36">
            <div className="container-x">
                <button
                    data-testid="case-study-back-button"
                    onClick={() => navigate("/")}
                    className="group inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-ash hover:text-ember transition-colors duration-300"
                >
                    <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
                    All Work
                </button>

                <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <p className="eyebrow">{p.category}</p>
                    <span className="font-mono text-xs text-ash">{p.year}</span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-ember border border-ember/50 px-3 py-1">
                        {p.badge}
                    </span>
                </div>

                <h1 className="font-grotesk font-bold tracking-[-0.02em] leading-[0.98] text-[clamp(2.4rem,7vw,6.5rem)] mt-6 mb-10">
                    <MaskedLine>{p.title}</MaskedLine>
                </h1>
            </div>

            <div className="container-x">
                <Reveal>
                    <div className="relative border border-line overflow-hidden aspect-[16/10] md:aspect-[21/9] bg-surface">
                        <img
                            src={p.hero}
                            alt={`${p.title} — cinematic hero visual`}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
                    </div>
                </Reveal>

                <Reveal>
                    <div className="grid grid-cols-2 lg:grid-cols-4 border border-line border-t-0 bg-coal/50" data-testid="case-study-meta">
                        {[
                            ["Role", p.meta.role],
                            ["Timeline", p.meta.timeline],
                            ["Status", p.meta.status],
                            ["Deliverables", p.meta.deliverables],
                        ].map(([label, value]) => (
                            <div key={label} className="border-r border-b lg:border-b-0 border-line last:border-r-0 p-5 md:p-7">
                                <p className="meta-label mb-2.5">{label}</p>
                                <p className="text-sm text-bone/90 leading-relaxed">{value}</p>
                            </div>
                        ))}
                    </div>
                </Reveal>

                <Section num="01" title="Project Overview">
                    <Reveal>
                        <p className="text-lg md:text-2xl leading-relaxed text-bone/95 font-grotesk font-medium max-w-4xl">
                            {p.overview}
                        </p>
                    </Reveal>
                </Section>

                <Section num="02" title="Creative Concept">
                    <Reveal>
                        <p className="text-ash leading-relaxed max-w-3xl text-base md:text-lg">{p.concept}</p>
                    </Reveal>
                </Section>

                <Section num="03" title="Challenge & Objective">
                    <Reveal>
                        <p className="text-ash leading-relaxed max-w-3xl text-base md:text-lg">{p.challenge}</p>
                    </Reveal>
                </Section>

                <Section num="04" title="Creative Direction">
                    <Reveal>
                        <p className="text-ash leading-relaxed max-w-3xl text-base md:text-lg">{p.direction}</p>
                    </Reveal>
                </Section>

                <Section num="05" title="Moodboard & References">
                    <div className="grid grid-cols-3 gap-3 md:gap-5">
                        {p.gallery.map((src, i) => (
                            <Reveal key={src + i} delay={0.06 * i}>
                                <div className="aspect-[3/4] overflow-hidden border border-line bg-surface group">
                                    <img
                                        src={src}
                                        alt={`${p.title} — moodboard reference ${i + 1}`}
                                        loading="lazy"
                                        className="w-full h-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                                    />
                                </div>
                                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-ash mt-3">
                                    {p.moodNotes[i] || `Reference 0${i + 1}`}
                                </p>
                            </Reveal>
                        ))}
                    </div>
                </Section>

                <Section num="06" title="Production Workflow">
                    <div>
                        {p.workflow.map((w, i) => (
                            <Reveal key={w.step} delay={0.03 * i}>
                                <div className="grid grid-cols-12 gap-3 md:gap-6 py-6 border-b border-line last:border-0 group">
                                    <span className="col-span-2 md:col-span-1 font-mono text-xs text-ember pt-1">{w.step}</span>
                                    <h3 className="col-span-10 md:col-span-4 font-grotesk font-semibold text-base md:text-lg tracking-tight transition-transform duration-500 group-hover:translate-x-1.5">
                                        {w.title}
                                    </h3>
                                    <p className="col-span-12 md:col-span-7 text-sm text-ash leading-relaxed md:pl-2">
                                        {w.detail}
                                    </p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </Section>

                <Section num="07" title="Tools Used">
                    <Reveal>
                        <div className="flex flex-wrap gap-2.5">
                            {p.tools.map((t) => (
                                <span
                                    key={t}
                                    className="font-mono text-[10px] uppercase tracking-[0.16em] text-bone/85 border border-linebright bg-coal px-4 py-2.5"
                                >
                                    {t}
                                </span>
                            ))}
                        </div>
                    </Reveal>
                </Section>

                {p.video && (
                    <Section num="08" title="Final Film">
                        <div className="aspect-video border border-line bg-surface">
                            <iframe
                                src={p.video}
                                title={`${p.title} — final film`}
                                className="w-full h-full"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            />
                        </div>
                    </Section>
                )}

                <Section num={p.video ? "09" : "08"} title="Visual Gallery">
                    <div className="grid md:grid-cols-2 gap-3 md:gap-5">
                        {p.gallery.map((src, i) => (
                            <Reveal key={src + "g" + i} delay={0.05 * i}>
                                <div className={`overflow-hidden border border-line bg-surface ${i === 0 ? "md:col-span-2 aspect-[16/9]" : "aspect-[4/3]"} group`}>
                                    <img
                                        src={src}
                                        alt={`${p.title} — production still ${i + 1}`}
                                        loading="lazy"
                                        className="w-full h-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                                    />
                                </div>
                            </Reveal>
                        ))}
                    </div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ash/70 mt-6 flex items-center gap-3">
                        <Play className="w-3.5 h-3.5 text-ember" />
                        Video slot ready — add an embed URL to the project's "video" field in src/data/projects.js
                    </p>
                </Section>

                <Section num={p.video ? "10" : "09"} title="My Contribution">
                    <Reveal>
                        <p className="text-ash leading-relaxed max-w-3xl text-base md:text-lg">{p.contribution}</p>
                    </Reveal>
                    <Reveal delay={0.08}>
                        <ul className="mt-10 space-y-4">
                            {p.takeaways.map((t, i) => (
                                <li key={t} className="flex items-start gap-4 text-bone/90 text-sm md:text-base">
                                    <span className="font-mono text-xs text-ember mt-1">0{i + 1}</span>
                                    {t}
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                </Section>

                <div className="border-t border-line py-16 md:py-24">
                    <p className="eyebrow mb-10">Related Projects</p>
                    <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                        {[
                            { p: prev, label: "Previous" },
                            { p: next, label: "Next" },
                        ].map(({ p: rp, label }) => (
                            <Link
                                key={rp.slug}
                                to={`/work/${rp.slug}`}
                                data-testid={`case-study-related-${rp.slug}`}
                                className="group border border-line bg-coal/50 hover:border-linebright transition-colors duration-500"
                            >
                                <div className="relative aspect-[16/8] overflow-hidden">
                                    <img
                                        src={rp.thumb}
                                        alt={`${rp.title} — thumbnail`}
                                        loading="lazy"
                                        className="w-full h-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
                                    <span className="absolute top-4 left-4 font-mono text-[9px] uppercase tracking-[0.2em] text-bone/80">
                                        {label}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between gap-4 p-5 md:p-6">
                                    <div>
                                        <h3 className="font-grotesk font-semibold tracking-tight text-lg md:text-xl group-hover:text-ember transition-colors duration-300">
                                            {rp.title}
                                        </h3>
                                        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ash mt-1.5">
                                            {rp.category}
                                        </p>
                                    </div>
                                    <ArrowUpRight className="w-5 h-5 text-ash group-hover:text-ember transition-colors duration-300 shrink-0" />
                                </div>
                            </Link>
                        ))}
                    </div>
                    <div className="mt-12 flex justify-center">
                        <button
                            data-testid="case-study-all-work-button"
                            onClick={() => navigate("/")}
                            className="group inline-flex items-center gap-3 rounded-full bg-ember text-ink font-medium text-sm tracking-[0.12em] uppercase px-8 py-4 hover:bg-emberhi transition-colors duration-300"
                        >
                            Explore All Work
                            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </button>
                    </div>
                </div>
            </div>
        </article>
    );
}
