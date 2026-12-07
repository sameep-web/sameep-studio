import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Film } from "lucide-react";
import { EASE, Reveal } from "@/components/Reveal";
import { projects, workTypes } from "@/data/projects";
import SectionHead from "@/components/SectionHead";

const PATTERN = [
    { span: "md:col-span-7", aspect: "aspect-[16/11]" },
    { span: "md:col-span-5 md:mt-32", aspect: "aspect-[4/5] md:aspect-[4/4.6]" },
    { span: "md:col-span-5", aspect: "aspect-[4/5]" },
    { span: "md:col-span-7 md:mt-32", aspect: "aspect-[16/11]" },
    { span: "md:col-span-12", aspect: "aspect-[16/10] md:aspect-[21/8]" },
];

const CardPlaceholder = () => (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 p-6 text-center">
        <div className="absolute inset-3 border border-dashed border-linebright/60" />
        <Film className="w-6 h-6 text-ember" />
        <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-bone/80">Video placeholder</p>
        <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-ash/70">Awaiting media upload</p>
    </div>
);

const VideoPreview = ({ src, isPoster = false }) => {
    const ref = useRef(null);
    const reduce = useReducedMotion();
    return (
        <div className="relative w-full h-full">
            {/* blurred fill so vertical (9:16) videos fit the 16:9 card with no crop or distortion */}
            <video
                src={`${src}#t=0.1`}
                preload="metadata"
                muted
                playsInline
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover scale-[1.3] blur-xl opacity-60"
            />
            <video
                ref={ref}
                src={`${src}#t=0.1`}
                preload="metadata"
                muted
                loop
                playsInline
                onMouseEnter={() => {
                    if (!reduce) ref.current?.play?.().catch(() => {});
                }}
                onMouseLeave={() => {
                    const v = ref.current;
                    if (v) {
                        v.pause();
                        try {
                            v.currentTime = 0;
                        } catch (e) {}
                    }
                }}
                className={`absolute inset-0 w-full h-full ${isPoster ? "object-cover" : "object-contain"}`}
            />
        </div>
    );
};

export default function SelectedWork() {
    const [filter, setFilter] = useState("all");
    const visible = projects.filter((p) => filter === "all" || p.type === filter);

    return (
        <section id="work" className="py-24 md:py-36 scroll-mt-20">
            <div className="container-x">
                <SectionHead
                    testid="selected-work-heading"
                    eyebrow="Selected Work 01"
                    title="SELECTED WORK"
                    desc="AI commercials, UGC experiments, client productions and personal work — one practice, every discipline."
                />

                <Reveal>
                    <div className="flex flex-wrap gap-2.5 mb-10" role="group" aria-label="Project category filters">
                        {[{ id: "all", label: "All Work" }, ...workTypes].map((f) => {
                            const isActive = filter === f.id;
                            const count = f.id === "all" ? projects.length : projects.filter((p) => p.type === f.id).length;
                            return (
                                <button
                                    key={f.id}
                                    data-testid={`work-filter-${f.id}`}
                                    onClick={() => setFilter(f.id)}
                                    aria-pressed={isActive}
                                    className={`font-mono text-[10px] md:text-[11px] uppercase tracking-[0.18em] px-4 py-2.5 border transition-all duration-300 ${
                                        isActive
                                            ? "border-ember text-ember bg-ember/10"
                                            : "border-line text-ash hover:text-bone hover:border-linebright"
                                    }`}
                                >
                                    {f.label}
                                    <span className="ml-2 text-ash/60">{count}</span>
                                </button>
                            );
                        })}
                    </div>
                </Reveal>

                <Reveal>
                    <p className="flex items-start gap-3 mb-14 md:mb-20 max-w-2xl font-mono text-[10px] md:text-[11px] uppercase tracking-[0.16em] leading-relaxed text-ash border border-line bg-coal/60 px-5 py-4">
                        <span className="size-1.5 rounded-full bg-ember shrink-0 mt-1 animate-pulse-dot" />
                        Client & company projects are real productions. AI UGC films use AI-generated personas and voices —
                        not genuine customer testimonials. Hover any card to preview the film; open a project to play it.
                    </p>
                </Reveal>

                <motion.div layout className="grid md:grid-cols-12 gap-x-6 gap-y-16 md:gap-y-8">
                    <AnimatePresence mode="popLayout">
                        {visible.map((p, i) => {
                            const L = PATTERN[i % PATTERN.length];
                            const media = p.thumb || p.video?.src ? "thumb" : "placeholder";
                            return (
                                <motion.div
                                    key={p.slug}
                                    layout
                                    initial={{ opacity: 0, y: 28 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.1 }}
                                    exit={{ opacity: 0, scale: 0.97 }}
                                    transition={{ duration: 0.7, ease: EASE }}
                                    className={`col-span-1 ${L.span}`}
                                >
                                    <Link
                                        to={`/work/${p.slug}`}
                                        data-testid={`project-card-${p.slug}`}
                                        className="group block"
                                        aria-label={`View case study: ${p.title}`}
                                    >
                                        <div className={`relative overflow-hidden border border-line bg-surface group-hover:border-linebright transition-colors duration-500 ${L.aspect}`}>
                                            {media === "thumb" && (
                                                <div className="relative w-full h-full transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
                                                    {p.thumb ? (
                                                        <img
                                                            src={p.thumb}
                                                            alt={`${p.title} — ${p.category}`}
                                                            loading="lazy"
                                                            className="absolute inset-0 w-full h-full object-cover"
                                                        />
                                                    ) : (
                                                        <VideoPreview src={p.video.src} />
                                                    )}
                                                    {p.video?.src && (
                                                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                                            <VideoPreview src={p.video.src} isPoster={Boolean(p.video.poster && !p.thumb)} />
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                            {media === "placeholder" && <CardPlaceholder />}
                                            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-ink/10 opacity-70 group-hover:opacity-90 transition-opacity duration-500 pointer-events-none" />
                                            <span className="absolute z-10 top-4 left-4 font-mono text-[9px] uppercase tracking-[0.2em] text-bone/90 bg-ink/70 backdrop-blur border border-linebright/60 px-3 py-1.5">
                                                {p.badge}
                                            </span>
                                            {p.video?.src && (
                                                <span className="absolute z-10 top-4 right-4 font-mono text-[9px] uppercase tracking-[0.2em] text-ember bg-ink/70 backdrop-blur border border-ember/50 px-3 py-1.5">
                                                    Play film
                                                </span>
                                            )}
                                            <span className="absolute bottom-5 right-5 size-12 rounded-full border border-bone/30 bg-ink/50 backdrop-blur flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                                                <ArrowUpRight className="w-5 h-5 text-bone" />
                                            </span>
                                            <span className="absolute bottom-5 left-5 font-mono text-[10px] tracking-[0.2em] text-bone/70">
                                                0{projects.findIndex((x) => x.slug === p.slug) + 1}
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
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
}
