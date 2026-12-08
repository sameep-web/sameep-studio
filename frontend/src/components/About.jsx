import { Reveal } from "@/components/Reveal";
import { site } from "@/data/site";

const toolkitCategories = [
    {
        title: "AI Video Production",
        tools: ["Google Flow", "Veo", "Kling AI", "Runway"],
    },
    {
        title: "Video Editing",
        tools: ["CapCut", "DaVinci Resolve", "Clipchamp"],
    },
    {
        title: "Design",
        tools: ["Canva"],
    },
    {
        title: "Audio & Voice Generation",
        tools: ["ElevenLabs"],
    },
    {
        title: "Development & Automation",
        tools: ["Python", "Claude Code", "FFmpeg", "Ollama"],
    },
];

export default function About() {
    const a = site.about;
    return (
        <section id="about" className="py-24 md:py-36 scroll-mt-20">
            <div className="container-x">
                <Reveal>
                    <p className="eyebrow">{a.eyebrow} — 05</p>
                </Reveal>
                <Reveal delay={0.08}>
                    <h2 className="font-grotesk font-bold tracking-tight leading-[0.95] text-5xl md:text-7xl mt-5 max-w-4xl">
                        Behind the Studio<span className="text-ember">.</span>
                    </h2>
                </Reveal>
                <Reveal delay={0.16}>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ash mt-6">{a.role}</p>
                </Reveal>

                <div className="mt-16 md:mt-20 grid md:grid-cols-12 gap-12 md:gap-16">
                    {/* Left: Introduction, Education, Toolkit */}
                    <div className="md:col-span-7 space-y-16">
                        <Reveal>
                            <div className="space-y-6 text-lg md:text-xl leading-relaxed text-bone/95">
                                <p>
                                    I'm <span className="text-ember font-medium">Sameep</span>, an AI Creative Producer and
                                    Visual Storyteller focused on creating cinematic advertisements, AI-powered UGC, brand
                                    films and engaging digital content.
                                </p>
                                <p>
                                    I combine creative thinking with emerging AI technologies to bring ideas to life. From
                                    developing visual concepts to producing and editing the final output, I enjoy exploring
                                    new creative possibilities through AI, design and technology.
                                </p>
                            </div>
                        </Reveal>

                        <Reveal delay={0.08}>
                            <a
                                href={`${process.env.PUBLIC_URL || ""}/Sameep_Resume.pdf`}
                                download="Sameep_Resume.pdf"
                                data-testid="download-resume-button"
                                className="group inline-flex items-center gap-3 border border-ember bg-ember/10 text-ember font-mono text-[11px] uppercase tracking-[0.18em] px-6 py-3.5 hover:bg-ember hover:text-ink transition-all duration-300"
                            >
                                <svg
                                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                                    />
                                </svg>
                                Download Resume
                            </a>
                        </Reveal>

                        <Reveal delay={0.12}>
                            <div className="border-t border-line pt-10">
                                <h3 className="eyebrow mb-6">Education & Background</h3>
                                <div className="flex items-start gap-4 border border-line bg-coal/40 px-5 py-5">
                                    <span className="size-1.5 rounded-full bg-ember shrink-0 mt-2" />
                                    <p className="text-bone/90 text-base md:text-lg font-medium">
                                        B.Tech in Computer Science & Engineering
                                    </p>
                                </div>
                            </div>
                        </Reveal>

                        <Reveal delay={0.1}>
                            <div className="border-t border-line pt-10">
                                <h3 className="eyebrow mb-8">Creative Toolkit</h3>
                                <div className="space-y-8" data-testid="about-toolkit">
                                    {toolkitCategories.map((cat) => (
                                        <div key={cat.title}>
                                            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ember mb-4">
                                                {cat.title}
                                            </p>
                                            <div className="flex flex-wrap gap-2.5">
                                                {cat.tools.map((tool) => (
                                                    <span
                                                        key={tool}
                                                        className="font-mono text-[10px] md:text-[11px] uppercase tracking-[0.16em] text-bone/85 border border-linebright bg-coal/60 px-4 py-2.5 hover:border-ember transition-colors duration-300"
                                                    >
                                                        {tool}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </Reveal>
                    </div>

                    {/* Right: Personal Photograph */}
                    <div className="md:col-span-5">
                        <Reveal delay={0.12}>
                            <div className="relative border border-line overflow-hidden group" data-testid="about-photo">
                                <div className="aspect-[3/4] md:aspect-[3/4] lg:aspect-[4/5] overflow-hidden">
                                    <img
                                        src="https://customer-assets-agu9un31.emergentagent.net/job_sameep-creative--6mekvs3a/artifacts/2d0827480d3ab456_IMG_3483%20%281%29.webp"
                                        alt="Sameep — AI Creative Producer & Visual Storyteller"
                                        className="w-full h-full object-cover object-top transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                                    />
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-80" />
                                <div className="absolute bottom-0 inset-x-0 p-6">
                                    <p className="font-grotesk font-semibold text-lg md:text-xl text-bone tracking-tight">
                                        Sameep
                                    </p>
                                    <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-ash mt-1">
                                        AI Creative Producer & Visual Storyteller
                                    </p>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    );
}
