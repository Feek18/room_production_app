import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import MarqueeBanner from "@/components/sections/MarqueeBanner";
import VisionPositioning from "@/components/sections/VisionPositioning";
import ProcessTimeline from "@/components/sections/ProcessTimeline";
import ChoosePath from "@/components/sections/ChoosePath";
import WhyUs from "@/components/sections/WhyUs";
import Products from "@/components/sections/Products";
import Portfolio from "@/components/sections/Portfolio";
import Faq from "@/components/sections/Faq";
import MapSection from "@/components/sections/MapSection";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col">
        {/* Hero */}
        <Hero />
        {/* Marquee Banner */}
        <MarqueeBanner />
        {/* Vision & Positioning */}
        <VisionPositioning />
        {/* Process (5 Phase) */}
        <ProcessTimeline />
        {/* Choose Your Path */}
        <ChoosePath />
        {/* Why Choose Us */}
        <WhyUs />
        {/* Products */}
        <Products />
        {/* Portfolio */}
        <Portfolio />
        {/* FAQ */}
        <Faq />
        {/* Map & Workshop */}
        <MapSection />
      </main>
      {/* CTA penutup + footer */}
      <Footer />
    </>
  );
}
