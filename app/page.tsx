import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/footer/Footer";
import { SmoothScrollProvider } from "@/components/ui/SmoothScrollProvider";
import { HeroSection } from "@/components/hero/HeroSection";
import { GlobalSection } from "@/components/storytelling/GlobalSection";
import { ServicesSection } from "@/components/services/ServicesSection";
import { ProcessSection } from "@/components/storytelling/ProcessSection";
import { IndustriesSection } from "@/components/industries/IndustriesSection";
import { ContactCtaSection } from "@/components/storytelling/ContactCtaSection";
import { getOrganizationJsonLd } from "@/lib/seo/structured-data";

export default function HomePage() {
  const jsonLd = getOrganizationJsonLd();

  return (
    <SmoothScrollProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <GlobalSection />
        <ServicesSection />
        <ProcessSection />
        <IndustriesSection />
        <ContactCtaSection />
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}
