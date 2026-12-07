import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { LogoMark } from "@/components/LogoMark";
import { scrollToId, scrollTop } from "@/lib/scroll";
import { site } from "@/data/site";
import { EASE } from "@/components/Reveal";

const LINKS = [
    { id: "work", label: "Work", testid: "nav-link-work" },
    { id: "services", label: "Services", testid: "nav-link-services" },
    { id: "lab", label: "Creative Lab", testid: "nav-link-lab" },
    { id: "about", label: "About", testid: "nav-link-about" },
    { id: "contact", label: "Contact", testid: "nav-link-contact", accent: true },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState("");
    const location = useLocation();
    const navigate = useNavigate();
    const onHome = location.pathname === "/";

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        if (!onHome) {
            setActive("");
            return;
        }
        const ids = ["work", "services", "lab", "about", "contact"];
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) setActive(e.target.id);
                });
            },
            { rootMargin: "-40% 0px -55% 0px" }
        );
        ids.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });
        return () => observer.disconnect();
    }, [onHome]);

    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [open]);

    const go = (id) => {
        setOpen(false);
        if (!onHome) {
            navigate("/", { state: { scrollTo: id } });
        } else {
            scrollToId(id);
        }
    };

    return (
        <>
            <header
                data-testid="main-navbar"
                className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
                    scrolled ? "bg-ink/85 backdrop-blur-xl border-b border-line/70" : "bg-transparent border-b border-transparent"
                }`}
            >
                <div className="container-x flex items-center justify-between py-4">
                    <button
                        data-testid="nav-brand-link"
                        onClick={() => {
                            setOpen(false);
                            if (!onHome) navigate("/");
                            else scrollTop();
                        }}
                        className="flex items-center gap-3 text-left"
                        aria-label="SAMEEP STUDIO — home"
                    >
                        <LogoMark className="w-8 h-8 shrink-0" />
                        <span className="leading-tight">
                            <span className="block font-grotesk font-bold tracking-[0.08em] text-sm">SAMEEP STUDIO</span>
                            <span className="hidden md:block font-mono text-[9px] uppercase tracking-[0.24em] text-ash">
                                {site.role}
                            </span>
                        </span>
                    </button>

                    <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
                        <span className="hidden lg:flex items-center gap-2 mr-2" data-testid="nav-availability">
                            <span className="size-1.5 rounded-full bg-ember animate-pulse-dot" />
                            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ash">
                                {site.availability}
                            </span>
                        </span>
                        {LINKS.map((l) => (
                            <button
                                key={l.id}
                                data-testid={l.testid}
                                onClick={() => go(l.id)}
                                className={`group relative font-mono text-[11px] uppercase tracking-[0.22em] transition-colors duration-300 ${
                                    l.accent ? "text-ember hover:text-emberhi" : active === l.id ? "text-bone" : "text-ash hover:text-bone"
                                }`}
                            >
                                {l.label}
                                <span
                                    className={`absolute -bottom-1.5 left-0 h-px bg-ember transition-all duration-500 origin-left ${
                                        active === l.id && !l.accent ? "w-full" : "w-0 group-hover:w-full"
                                    }`}
                                />
                            </button>
                        ))}
                    </nav>

                    <button
                        data-testid="nav-mobile-toggle"
                        className="md:hidden text-bone p-2 -mr-2"
                        onClick={() => setOpen((v) => !v)}
                        aria-label={open ? "Close menu" : "Open menu"}
                        aria-expanded={open}
                    >
                        {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </header>

            <AnimatePresence>
                {open && (
                    <motion.div
                        className="fixed inset-0 z-40 bg-ink md:hidden flex flex-col justify-center px-8"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.35 }}
                    >
                        <nav className="flex flex-col gap-2" aria-label="Mobile">
                            {LINKS.map((l, i) => (
                                <motion.button
                                    key={l.id}
                                    data-testid={`nav-mobile-${l.testid}`}
                                    onClick={() => go(l.id)}
                                    className={`text-left font-grotesk font-bold text-4xl tracking-tight py-3 ${
                                        l.accent ? "text-ember" : "text-bone"
                                    }`}
                                    initial={{ opacity: 0, y: 24 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, ease: EASE, delay: 0.08 + i * 0.06 }}
                                >
                                    <span className="font-mono text-xs text-ash mr-4 align-middle">0{i + 1}</span>
                                    {l.label}
                                </motion.button>
                            ))}
                        </nav>
                        <motion.p
                            className="absolute bottom-10 left-8 font-mono text-[10px] uppercase tracking-[0.22em] text-ash flex items-center gap-2"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                        >
                            <span className="size-1.5 rounded-full bg-ember animate-pulse-dot" />
                            {site.availability}
                        </motion.p>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
