import { ArrowUpRight, Mail, Linkedin, Github, Instagram, ExternalLink } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { site } from "@/data/site";

const ICONS = { mail: Mail, linkedin: Linkedin, github: Github, instagram: Instagram, fiverr: ExternalLink };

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
                        {c.channels.map((ch) => {
                            const Icon = ICONS[ch.icon] || Mail;
                            return (
                                <a
                                    key={ch.name}
                                    data-testid={ch.testid}
                                    href={ch.href}
                                    target={ch.href.startsWith("http") ? "_blank" : undefined}
                                    rel={ch.href.startsWith("http") ? "noopener noreferrer" : undefined}
                                    className="group flex items-center justify-between gap-6 border-b border-line py-6 md:py-8 px-2 md:px-6 -mx-2 md:-mx-6 hover:bg-coal/70 transition-colors duration-400"
                                >
                                    <span className="flex items-center gap-5 md:gap-8 min-w-0">
                                        <span
                                            className="hidden sm:flex size-11 rounded-full border items-center justify-center shrink-0 transition-colors duration-300"
                                            style={{ borderColor: ch.accent || "currentColor" }}
                                            onMouseEnter={(e) => (e.currentTarget.style.borderColor = ch.accent || "#FF6338")}
                                            onMouseLeave={(e) => (e.currentTarget.style.borderColor = ch.accent || "currentColor")}
                                        >
                                            <Icon
                                                className="w-4.5 h-4.5 transition-colors duration-300"
                                                style={{ color: ch.accent || "#A5A5A5" }}
                                                onMouseEnter={(e) => (e.currentTarget.style.color = ch.accent || "#FF6338")}
                                                onMouseLeave={(e) => (e.currentTarget.style.color = ch.accent || "#A5A5A5")}
                                            />
                                        </span>
                                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash w-20 shrink-0 hidden md:block">
                                            {ch.name}
                                        </span>
                                        <span
                                            className="font-grotesk font-medium text-lg md:text-2xl tracking-tight text-bone transition-colors duration-300 truncate"
                                            onMouseEnter={(e) => (e.currentTarget.style.color = ch.accent || "#FF6338")}
                                            onMouseLeave={(e) => (e.currentTarget.style.color = "#F0EEE9")}
                                        >
                                            {ch.value}
                                        </span>
                                    </span>
                                    <ArrowUpRight
                                        className="w-5 h-5 transition-all duration-300 shrink-0"
                                        style={{ color: ch.accent || "#A5A5A5" }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.color = ch.accent || "#FF6338";
                                            e.currentTarget.style.transform = "translate(4px, -4px)";
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.color = ch.accent || "#A5A5A5";
                                            e.currentTarget.style.transform = "translate(0, 0)";
                                        }}
                                    />
                                </a>
                            );
                        })}
                    </div>
                </Reveal>

                {c.note && (
                    <Reveal delay={0.24}>
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ash/70 mt-8">{c.note}</p>
                    </Reveal>
                )}
            </div>
        </section>
    );
}
