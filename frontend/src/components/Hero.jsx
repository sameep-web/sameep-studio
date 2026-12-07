import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MaskedLine, EASE } from "@/components/Reveal";
import { scrollToId } from "@/lib/scroll";
import { site } from "@/data/site";

export default function Hero() {
    const ref = useRef(null);
    const reduce = useReducedMotion();
    const [baseDelay] = useState(() => (sessionStorage.getItem("ss-intro-seen") ? 0.15 : 1.35));
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
    const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
    const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

    return (
        <section ref={ref} id="hero" className="relative min-h-screen flex flex-col justify-end overflow-hidden">
            <motion.div
                className="absolute inset-0"
                style={reduce ? {} : { y: bgY, scale: bgScale }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.6, ease: "easeOut", delay: baseDelay * 0.4 }}
            >
                <img
                    src={site.heroImage}
                    alt="Cinematic abstract visual of warm ember light trails cutting through dark smoke"
                    className="w-full h-full object-cover"
                    fetchPriority="high"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/35 to-ink" />
                <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-transparent to-ink/40" />
            </motion.div>

            <motion.div className="relative z-10 container-x pt-40 pb-14" style={reduce ? {} : { opacity: fade }}>
                <div className="mb-8" style={{ opacity: 1 }}>
                    <MaskedLine delay={baseDelay}>
                        <span className="eyebrow">Sameep Studio — Independent Creative Practice</span>
                    </MaskedLine>
                </div>

                <h1 className="font-grotesk font-bold tracking-[-0.02em] leading-[0.95] text-[clamp(3rem,9.5vw,9rem)]">
                    <MaskedLine delay={baseDelay + 0.1}>IDEAS INTO</MaskedLine>
                    <MaskedLine delay={baseDelay + 0.22}>VISUAL</MaskedLine>
                    <MaskedLine delay={baseDelay + 0.34}>
                        <span>
                            EXPERIENCES<span className="text-ember">.</span>
                        </span>
                    </MaskedLine>
                </h1>

                <div className="mt-10 md:mt-14 grid md:grid-cols-12 gap-8 md:gap-6 items-end">
                    <motion.p
                        className="md:col-span-5 text-ash text-base md:text-lg leading-relaxed max-w-md"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, ease: EASE, delay: baseDelay + 0.6 }}
                    >
                        An independent creative practice exploring AI-powered production, visual storytelling, brand identity
                        and digital experiences.
                    </motion.p>

                    <motion.div
                        className="md:col-span-7 flex flex-wrap gap-4 md:justify-end"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, ease: EASE, delay: baseDelay + 0.75 }}
                    >
                        <button
                            data-testid="hero-cta-work"
                            onClick={() => scrollToId("work")}
                            className="group inline-flex items-center gap-3 rounded-full bg-ember text-ink font-medium text-sm tracking-[0.12em] uppercase px-8 py-4 hover:bg-emberhi transition-colors duration-300"
                        >
                            Explore Selected Work
                            <span className="inline-block transition-transform duration-300 group-hover:translate-y-0.5">↓</span>
                        </button>
                        <button
                            data-testid="hero-cta-contact"
                            onClick={() => scrollToId("contact")}
                            className="inline-flex items-center rounded-full border border-linebright text-bone font-medium text-sm tracking-[0.12em] uppercase px-8 py-4 hover:border-ember hover:text-ember transition-colors duration-300"
                        >
                            Let's Collaborate
                        </button>
                    </motion.div>
                </div>

                <motion.p
                    className="mt-8 font-mono text-[10px] md:text-xs uppercase tracking-[0.28em] text-ash"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: baseDelay + 0.9 }}
                >
                    We imagine. We create. We make it happen.
                </motion.p>
            </motion.div>

            <motion.div
                className="relative z-10 border-t border-line/70"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: baseDelay + 1 }}
            >
                <div className="container-x py-5 flex items-center justify-between gap-6">
                    {site.heroMeta.map((m) => (
                        <div key={m.label} className="hidden sm:block">
                            <p className="meta-label mb-1">{m.label}</p>
                            <p className="font-grotesk text-xs md:text-sm text-bone/90">{m.value}</p>
                        </div>
                    ))}
                    <div className="flex items-center gap-3 ml-auto sm:ml-0" aria-hidden="true">
                        <span className="meta-label hidden md:inline">Scroll</span>
                        <span className="relative w-px h-10 bg-linebright overflow-hidden">
                            <motion.span
                                className="absolute top-0 left-0 w-full h-3 bg-ember"
                                animate={reduce ? {} : { y: [-12, 40] }}
                                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                            />
                        </span>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
