import { Component, useEffect } from "react";
import { HashRouter, Routes, Route, useLocation } from "react-router-dom";
import SmoothScroll from "@/components/SmoothScroll";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HomePage from "@/pages/HomePage";
import CaseStudyPage from "@/pages/CaseStudyPage";
import { scrollTop } from "@/lib/scroll";
import "@/App.css";

const ScrollToTop = () => {
    const { pathname } = useLocation();
    useEffect(() => {
        scrollTop();
    }, [pathname]);
    return null;
};

class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { error: null };
    }
    static getDerivedStateFromError(error) {
        return { error };
    }
    render() {
        if (this.state.error) {
            return (
                <div className="min-h-screen bg-ink text-bone flex flex-col items-center justify-center px-8 text-center">
                    <p className="eyebrow mb-6">Something broke</p>
                    <p className="text-ash max-w-md">Please reload the page. If the issue persists, check the console for details.</p>
                </div>
            );
        }
        return this.props.children;
    }
}

export default function App() {
    return (
        <ErrorBoundary>
            <HashRouter>
                <SmoothScroll />
                <Loader />
                <Navbar />
                <ScrollToTop />
                <main>
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/work/:slug" element={<CaseStudyPage />} />
                        <Route path="*" element={<HomePage />} />
                    </Routes>
                    <Footer />
                </main>
                <div className="grain pointer-events-none fixed inset-0 z-[70] opacity-[0.05]" aria-hidden="true" />
            </HashRouter>
        </ErrorBoundary>
    );
}
