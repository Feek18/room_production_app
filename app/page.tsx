import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import MarqueeBanner from "@/components/sections/MarqueeBanner";
import ChoosePath from "@/components/sections/ChoosePath";
import Portfolio from "@/components/sections/Portfolio";
import TrustedBy from "@/components/sections/TrustedBy";
import ProcessTimeline from "@/components/sections/ProcessTimeline";
import WhyUs from "@/components/sections/WhyUs";
import Products from "@/components/sections/Products";
import VisionPositioning from "@/components/sections/VisionPositioning";
import Faq from "@/components/sections/Faq";
import MapSection from "@/components/sections/MapSection";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/common/FloatingWhatsApp";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col">
        <Hero />
        <MarqueeBanner />
        <ChoosePath />
        <Portfolio />
        <TrustedBy />
        <ProcessTimeline />
        <WhyUs />
        <Products />
        <VisionPositioning />
        <Faq />
        <MapSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
