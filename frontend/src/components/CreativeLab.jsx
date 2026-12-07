import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal, EASE } from "@/components/Reveal";
import SectionHead from "@/components/SectionHead";
import { labItems, labFilters } from "@/data/projects";

export default function CreativeLab() {
    const [filter, setFilter] = useState("all");
    const visible = labItems.filter((i) => filter === "all" || i.tag === filter);

    return (
        <section id="lab" className="py-24 md:py-36 scroll-mt-20">
            <div className="container-x">
                <SectionHead
                    testid="lab-heading"
                    eyebrow="The Creative Lab 03"
                    title="THE CREATIVE LAB"
                    desc="An evolving space for experiments, ideas and visual exploration."
                />

                <Reveal>
                    <div className="flex flex-wrap gap-2.5 mb-12 md:mb-16" role="group" aria-label="Lab category filters">
                        {labFilters.map((f) => {
                            const isActive = filter === f.id;
                            return (
                                <button
                                    key={f.id}
                                    data-testid={`lab-filter-${f.id}`}
                                    onClick={() => setFilter(f.id)}
                                    aria-pressed={isActive}
                                    className={`font-mono text-[10px] md:text-[11px] uppercase tracking-[0.18em] px-4 py-2.5 border transition-all duration-300 ${
                                        isActive
                                            ? "border-ember text-ember bg-ember/10"
                                            : "border-line text-ash hover:text-bone hover:border-linebright"
                                    }`}
                                >
                                    {f.label}
                                </button>
                            );
                        })}
                    </div>
                </Reveal>

                <motion.div layout className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
                    <AnimatePresence mode="popLayout">
                        {visible.map((item) => (
                            <motion.figure
                                key={item.id}
                                layout
                                data-testid={`lab-card-${item.id}`}
                                className="group relative overflow-hidden border border-line bg-surface"
                                initial={{ opacity: 0, scale: 0.96 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.96 }}
                                transition={{ duration: 0.5, ease: EASE }}
                            >
                                <div className={`${item.aspect} overflow-hidden`}>
                                    <img
                                        src={item.image}
                                        alt={`${item.title} — ${item.concept}`}
                                        loading="lazy"
                                        className="w-full h-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
                                    />
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
                                <figcaption className="absolute bottom-0 inset-x-0 p-4 md:p-5">
                                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-ember mb-1.5">
                                        {item.tagLabel}
                                    </p>
                                    <h3 className="font-grotesk font-semibold text-sm md:text-base tracking-tight text-bone">
                                        {item.title}
                                    </h3>
                                    <p className="text-xs text-ash mt-1.5 leading-relaxed opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-16 transition-all duration-500">
                                        {item.concept} — {item.engine}
                                    </p>
                                </figcaption>
                            </motion.figure>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
}
