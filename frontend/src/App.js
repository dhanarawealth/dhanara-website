import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "@/App.css";
import { Toaster } from "@/components/ui/sonner";
import { PrefsProvider } from "@/context/Prefs";
import { Navbar, MobileBar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { EcosystemStrip, GuideBanner, Marquee } from "@/components/site/Ecosystem";
import { CalculatorStudio } from "@/components/site/CalculatorStudio";
import { WhyBento } from "@/components/site/WhyBento";
import { RiskProfiler } from "@/components/site/RiskProfiler";
import { LearnCompare } from "@/components/site/LearnCompare";
import { Faqs } from "@/components/site/Faqs";
import { FinalCta } from "@/components/site/FinalCta";
import { Footer } from "@/components/site/Footer";
import { WordmarkFilters } from "@/components/site/Logo";

const useLenis = () => {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    window.__lenis = lenis;
    let id = requestAnimationFrame(function raf(t) { lenis.raf(t); id = requestAnimationFrame(raf); });
    return () => { cancelAnimationFrame(id); lenis.destroy(); window.__lenis = null; };
  }, []);
};

function App() {
  useLenis();
  return (
    <PrefsProvider>
      <div className="App grain bg-canvas text-ink">
        <WordmarkFilters />
        <Navbar />
        <main>
          <Hero />
          <EcosystemStrip />
          <GuideBanner />
          <Marquee />
          <CalculatorStudio />
          <WhyBento />
          <RiskProfiler />
          <LearnCompare />
          <Faqs />
          <FinalCta />
        </main>
        <Footer />
        <MobileBar />
        <Toaster position="bottom-center" />
      </div>
    </PrefsProvider>
  );
}

export default App;
