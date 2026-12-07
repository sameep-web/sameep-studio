import { ArrowUpRight } from "lucide-react";
import { toast } from "sonner";
import { Reveal } from "@/components/Reveal";
import { site } from "@/data/site";

export default function Contact() {
    const c = site.contact;
    return (
        <section id="contact" className="relative py-28 md:py-40 overflow-hidden scroll-mt-20">
            <div
                className="pointer-events-none absolute inset-0"
                style={{
                    background:
                        "radial-gradient(circle at 50% 100%, rgba(255,99,56,0.09) 0%, rgba(16,17,20,0) 65%)",
                }}
            />
            <div className="container-x relative z-10">
                <Reveal>
                    <p className="eyebrow">{c.eyebrow} — 06</p>
                </Reveal>
                <Reveal delay={0.08}>
                    <h2 className="font-grotesk font-bold tracking-tight leading-[0.98] text-[clamp(2.6rem,7.5vw,7rem)] mt-6">
                        {c.headlineA}
                        <br />
                        <span>
                            {c.headlineB.split(" ").map((w, i, arr) => (
                                <span key={w} className={i === arr.length - 1 ? "text-ember" : ""}>
                                    {w}{" "}
                                </span>
                            ))}
                        </span>
                    </h2>
                </Reveal>
                <Reveal delay={0.16}>
                    <p className="text-ash leading-relaxed max-w-xl mt-8 text-base md:text-lg">{c.subtext}</p>
                </Reveal>

                <Reveal delay={0.2}>
                    <div className="mt-16 border-t border-line" data-testid="contact-channels">
                        {c.channels.map((ch) =>
                            ch.href ? (
                                <a
                                    key={ch.name}
                                    data-testid={ch.testid}
                                    href={ch.href}
                                    target={ch.href.startsWith("http") ? "_blank" : undefined}
                                    rel={ch.href.startsWith("http") ? "noopener noreferrer" : undefined}
                                    className="group flex items-center justify-between gap-6 border-b border-line py-6 md:py-8 px-2 md:px-6 -mx-2 md:-mx-6 hover:bg-coal/70 transition-colors duration-400"
                                >
                                    <span className="flex items-center gap-5 md:gap-8 min-w-0">
                                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash w-20 shrink-0 hidden sm:block">
                                            {ch.name}
                                        </span>
                                        <span className="font-grotesk font-medium text-lg md:text-2xl tracking-tight text-bone group-hover:text-ember transition-colors duration-300 truncate">
                                            {ch.value}
                                        </span>
                                    </span>
                                    <ArrowUpRight className="w-5 h-5 text-ash group-hover:text-ember group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 shrink-0" />
                                </a>
                            ) : (
                                <button
                                    key={ch.name}
                                    data-testid={ch.testid}
                                    onClick={() =>
                                        toast.info("Resume link placeholder", {
                                            description: "Add your resume PDF URL in src/data/site.js to make this live.",
                                        })
                                    }
                                    className="group w-full flex items-center justify-between gap-6 border-b border-line py-6 md:py-8 px-2 md:px-6 -mx-2 md:-mx-6 hover:bg-coal/70 transition-colors duration-400 text-left"
                                >
                                    <span className="flex items-center gap-5 md:gap-8 min-w-0">
                                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash w-20 shrink-0 hidden sm:block">
                                            {ch.name}
                                        </span>
                                        <span className="font-grotesk font-medium text-lg md:text-2xl tracking-tight text-bone group-hover:text-ember transition-colors duration-300">
                                            {ch.value}
                                        </span>
                                    </span>
                                    <ArrowUpRight className="w-5 h-5 text-ash group-hover:text-ember group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 shrink-0" />
                                </button>
                            )
                        )}
                    </div>
                </Reveal>

                <Reveal delay={0.24}>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ash/70 mt-8">{c.note}</p>
                </Reveal>
            </div>
        </section>
    );
}
