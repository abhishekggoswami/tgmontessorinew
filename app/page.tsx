import { Header } from "@/components/header";
import { HeroSection } from "@/components/sections/hero-section";
import { PhilosophySection } from "@/components/sections/philosophy-section";
import { CollectionSection } from "@/components/sections/collection-section";
import { EditorialSection } from "@/components/sections/editorial-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { CTASection } from "@/components/sections/cta-section";
import { MapSection } from "@/components/sections/map-section";
import { FooterSection } from "@/components/sections/footer-section";

export default function Home() {
  return (
    <main className="min-h-screen bg-transparent" style={{ overflowX: "clip" }}>
      <Header />
      <HeroSection />
      <PhilosophySection />
      <CollectionSection />
      <TestimonialsSection />
      <MapSection />
      <EditorialSection />
      <CTASection />
      <FooterSection />
    </main>
  );
}
