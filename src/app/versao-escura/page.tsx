import type { Metadata } from "next";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import FaqSection from "@/components/HomeComponents/FaqSection";
import FinalCta from "@/components/HomeComponents/FinalCta";
import JourneySection from "@/components/HomeComponents/JourneySection";
import ServicesPillars from "@/components/HomeComponents/ServicesPillars";
import TrustTicker from "@/components/HomeComponents/TrustTicker";
import Navbar from "@/components/Navbar";

// Saved copy of the home page (dark theme). Not indexed.
export const metadata: Metadata = {
  title: "Home — versão escura",
  robots: { index: false, follow: false },
};

export default function HomeDark() {
  return (
    <div className="min-h-screen bg-night text-white">
      <Navbar transparentOnTop />
      <main>
        <HeroSection />
        <TrustTicker />
        <ServicesPillars />
        <JourneySection />
        <FaqSection />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
