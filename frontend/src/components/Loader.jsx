import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { EASE, MaskedLine } from "@/components/Reveal";

export default function Loader() {
    const [active, setActive] = useState(() => !sessionStorage.getItem("ss-intro-seen"));
    const reduce = useReducedMotion();

    useEffect(() => {
        if (!active || reduce) return;
        sessionStorage.setItem("ss-intro-seen", "1");
        document.body.style.overflow = "hidden";
        const t = setTimeout(() => {
            setActive(false);
            document.body.style.overflow = "";
        }, 1700);
        return () => {
            clearTimeout(t);
            document.body.style.overflow = "";
        };
    }, [active, reduce]);

    const shown = active && !reduce;

    return (
        <AnimatePresence>
            {shown && (
                <motion.div
                    data-testid="intro-loader"
                    className="fixed inset-0 z-[100] bg-ink flex flex-col justify-between p-8 md:p-12"
                    exit={{ y: "-100%" }}
                    transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
                >
                    <motion.p
                        className="meta-label"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                    >
                        Portfolio — Independent Creative Studio
                    </motion.p>
                    <h1 className="font-grotesk font-bold tracking-tight leading-[0.95] text-[clamp(2.8rem,9vw,7.5rem)]">
                        <MaskedLine delay={0.15}>SAMEEP</MaskedLine>
                        <MaskedLine delay={0.3}>
                            <span className="text-ember">STUDIO</span>
                        </MaskedLine>
                    </h1>
                    <motion.div
                        className="h-px bg-linebright w-full origin-left"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 1.4, ease: EASE, delay: 0.2 }}
                    />
                </motion.div>
            )}
        </AnimatePresence>
    );
}
