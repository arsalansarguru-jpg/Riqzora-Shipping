import { Navbar } from "@/components/navigation/Navbar";
import { EdgeQuoteTab } from "@/components/navigation/EdgeQuoteTab";
import { MeridianScrollSpine } from "@/components/motion/MeridianScrollSpine";
import { Footer } from "@/components/footer/Footer";
import { SmoothScrollProvider } from "@/components/ui/SmoothScrollProvider";
import { HeroSection } from "@/components/hero/HeroSection";
import { ServicesSection } from "@/components/services/ServicesSection";
import { AerialInterludes } from "@/components/storytelling/AerialInterludes";
import { ProcessSection } from "@/components/storytelling/ProcessSection";
import { GlobalSection } from "@/components/storytelling/GlobalSection";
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
      <EdgeQuoteTab />
      <MeridianScrollSpine />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <ServicesSection />
        <AerialInterludes />
        <ProcessSection />
        <GlobalSection />
        <IndustriesSection />
        <ContactCtaSection />
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}
