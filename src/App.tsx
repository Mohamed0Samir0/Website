import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Nav } from "./components/layout/Nav";
import { Footer } from "./components/layout/Footer";
import Home from "./pages/Home";
import Work from "./pages/Work";
import Archive from "./pages/Archive";
import Manifesto from "./pages/Manifesto";
import Research from "./pages/Research";
import ForAIAutomation from "./pages/ForAIAutomation";
import Websites from "./pages/Websites";
import About from "./pages/About";
import CaseStudy from "./pages/CaseStudy";
import ForBoutiqueHotels from "./pages/ForBoutiqueHotels";
import ForImmigrationLaw from "./pages/ForImmigrationLaw";
import CasePathFinder from "./pages/CasePathFinder";
import FreightQuoteDemo from "./pages/FreightQuoteDemo";
import Live from "./pages/Live";
import Engine from "./pages/Engine";
import ArabicIntake from "./pages/ArabicIntake";
import NotFound from "./pages/NotFound";
import { trackPageView } from "./lib/analytics";

function ScrollManager() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 80);
        return;
      }
    }
    window.scrollTo({ top: 0 });
  }, [location.pathname, location.hash]);

  return null;
}

function Analytics() {
  const location = useLocation();

  useEffect(() => {
    trackPageView(location.pathname);
  }, [location.pathname]);

  return null;
}

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--color-ink)] text-[var(--color-paper)]">
      <ScrollManager />
      <Analytics />
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:slug" element={<CaseStudy />} />
          <Route path="/archive" element={<Archive />} />
          <Route path="/manifesto" element={<Manifesto />} />
          <Route path="/research/9pm-gap" element={<Research />} />
          <Route path="/for-ai-automation" element={<ForAIAutomation />} />
          <Route path="/websites" element={<Websites />} />
          <Route path="/services" element={<Websites />} />
          <Route path="/about" element={<About />} />
          <Route path="/engine" element={<Engine />} />
          <Route path="/for-boutique-hotels" element={<ForBoutiqueHotels />} />
          <Route path="/for-immigration-law" element={<ForImmigrationLaw />} />
          <Route path="/live" element={<Live />} />
          <Route path="/live/immigration-case-path" element={<CasePathFinder />} />
          <Route path="/live/arabic-intake" element={<ArabicIntake />} />
          <Route path="/live/freight-quote" element={<FreightQuoteDemo />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
