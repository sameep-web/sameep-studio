import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import SectionHead from "@/components/SectionHead";
import { site } from "@/data/site";

const PIPELINE = ["Raw Clips", "Scene Score", "FFmpeg Cut", "Multi-Aspect Export"];

export default function StrategyAutomation() {
    const { creative, automation } = site.strategy;
    return (
        <section id="strategy" className="py-24 md:py-36 bg-coal/40 border-y border-line scroll-mt-20">
            <div className="container-x">
                <SectionHead
                    testid="strategy-heading"
                    eyebrow="Systemic Creativity 04"
                    title="STRATEGY & AUTOMATION"
                    desc="Where creative thinking meets technology — structured strategy on one side, automated production on the other."
                />

                <div className="grid md:grid-cols-2 gap-6 mb-6 md:mb-8">
                    {[
                        { data: creative, testid: "strategy-creative" },
                        { data: automation, testid: "strategy-automation" },
                    ].map(({ data, testid }) => (
                        <Reveal key={data.title}>
                            <div data-testid={testid} className="h-full border border-line bg-ink/50 p-8 md:p-10">
                                <p className="eyebrow mb-8">{data.title}</p>
                                <ul className="space-y-4">
                                    {data.items.map((item) => (
                                        <li key={item} className="flex items-center gap-4 border-b border-line/70 pb-4 last:border-0 last:pb-0">
                                            <ArrowRight className="w-3.5 h-3.5 text-ember shrink-0" />
                                            <span className="text-bone/90 text-sm md:text-base">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </Reveal>
                    ))}
                </div>

                <Reveal>
                    <div className="border border-linebright bg-ink/70 p-8 md:p-14" data-testid="autovideoeditor-spotlight">
                        <div className="flex flex-wrap items-center gap-4 mb-8">
                            <span className="inline-flex items-center gap-2 border border-ember/60 text-ember font-mono text-[10px] uppercase tracking-[0.2em] px-3 py-1.5">
                                <span className="size-1.5 rounded-full bg-ember animate-pulse-dot" />
                                In active development
                            </span>
                            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash">
                                Personal software project
                            </span>
                        </div>

                        <h3 className="font-grotesk font-bold tracking-tight text-4xl md:text-6xl">AutoVideoEditor</h3>
                        <p className="text-ash leading-relaxed max-w-2xl mt-6 text-base md:text-lg">
                            An ongoing personal software project — a modular automation pipeline that takes raw generated
                            clips, speech timestamps and brand sound, then orchestrates final delivery cuts programmatically.
                            Presented as a work in progress, not a finished product.
                        </p>

                        <div className="flex flex-wrap items-center gap-3 mt-10" aria-label="Pipeline stages">
                            {PIPELINE.map((stage, i) => (
                                <div key={stage} className="flex items-center gap-3">
                                    <span className="font-mono text-[10px] md:text-xs uppercase tracking-[0.16em] text-bone border border-linebright bg-coal px-4 py-2.5">
                                        {stage}
                                    </span>
                                    {i < PIPELINE.length - 1 && <ArrowRight className="w-4 h-4 text-ember" />}
                                </div>
                            ))}
                        </div>

                        <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-5 mt-12 border-t border-line pt-10">
                            {[
                                "Automated cut-detection and beat synchronisation",
                                "Dynamic text-to-caption kinetic overlays",
                                "Colour-grade normalisation across diffusion outputs",
                                "Batch export in 9:16, 1:1 and 16:9 simultaneously",
                            ].map((point, i) => (
                                <li key={point} className="flex gap-4 text-sm md:text-base text-bone/85">
                                    <span className="font-mono text-xs text-ember mt-1">0{i + 1}</span>
                                    {point}
                                </li>
                            ))}
                        </ul>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
