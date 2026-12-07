import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import SelectedWork from "@/components/SelectedWork";
import Services from "@/components/Services";
import CreativeLab from "@/components/CreativeLab";
import StrategyAutomation from "@/components/StrategyAutomation";
import About from "@/components/About";
import Contact from "@/components/Contact";
import { scrollToId } from "@/lib/scroll";

export default function HomePage() {
    const location = useLocation();

    useEffect(() => {
        if (location.state?.scrollTo) {
            const t = setTimeout(() => {
                scrollToId(location.state.scrollTo);
                window.history.replaceState({}, "");
            }, 80);
            return () => clearTimeout(t);
        }
    }, [location.state]);

    return (
        <>
            <Hero />
            <Marquee />
            <SelectedWork />
            <Services />
            <CreativeLab />
            <StrategyAutomation />
            <About />
            <Contact />
        </>
    );
}
