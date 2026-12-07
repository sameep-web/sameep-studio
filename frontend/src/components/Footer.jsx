import { ArrowUp } from "lucide-react";
import { LogoMark } from "@/components/LogoMark";
import { scrollTop, scrollToId } from "@/lib/scroll";

export default function Footer() {
    const year = new Date().getFullYear();
    return (
        <footer className="border-t border-line bg-coal/50">
            <div className="container-x py-12 md:py-16">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-10">
                    <div className="flex items-center gap-3">
                        <LogoMark className="w-9 h-9" />
                        <div>
                            <p className="font-grotesk font-bold tracking-[0.08em] text-sm">SAMEEP STUDIO</p>
                            <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-ash mt-1">
                                Ideas into visual experiences
                            </p>
                        </div>
                    </div>

                    <nav className="flex flex-wrap gap-x-8 gap-y-3" aria-label="Footer">
                        {["work", "services", "lab", "about", "contact"].map((id) => (
                            <button
                                key={id}
                                data-testid={`footer-link-${id}`}
                                onClick={() => scrollToId(id)}
                                className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash hover:text-bone transition-colors duration-300"
                            >
                                {id === "lab" ? "Creative Lab" : id}
                            </button>
                        ))}
                    </nav>

                    <button
                        data-testid="back-to-top"
                        onClick={scrollTop}
                        className="group inline-flex items-center gap-3 self-start md:self-auto font-mono text-[10px] uppercase tracking-[0.2em] text-ash hover:text-ember transition-colors duration-300"
                        aria-label="Back to top"
                    >
                        Back to top
                        <span className="size-9 rounded-full border border-linebright group-hover:border-ember flex items-center justify-center transition-colors duration-300">
                            <ArrowUp className="w-4 h-4" />
                        </span>
                    </button>
                </div>

                <div className="flex flex-col sm:flex-row justify-between gap-3 border-t border-line mt-12 pt-8">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ash/70">
                        © {year} Sameep Studio — AI Creative Producer
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ash/70">
                        Demonstration media — all projects replaceable
                    </p>
                </div>
            </div>
        </footer>
    );
}
