import { Navbar } from "@/components/navigation/Navbar";
import { EdgeQuoteTab } from "@/components/navigation/EdgeQuoteTab";
import { MeridianScrollSpine } from "@/components/motion/MeridianScrollSpine";
import { Footer } from "@/components/footer/Footer";
import { SmoothScrollProvider } from "@/components/ui/SmoothScrollProvider";
import { ParallaxJourney } from "@/components/storytelling/ParallaxJourney";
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
        <ParallaxJourney />
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}
