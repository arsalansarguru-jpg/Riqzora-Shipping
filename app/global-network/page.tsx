import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Globe2, MapPin } from "lucide-react";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/footer/Footer";
import { PageHeader } from "@/components/ui/PageHeader";
import { GlobalSection } from "@/components/storytelling/GlobalSection";
import { BRAND } from "@/lib/data/brand";

export const metadata: Metadata = {
  title: "Global Network",
  description:
    "Riqzora Shipping connects businesses across Dubai (UAE), India, and international markets through coordinated shipping and logistics partner networks.",
  alternates: { canonical: "/global-network" },
};

const MARKET_TIERS = [
  {
    badge: "Headquarters & Priority Market",
    region: "Dubai & United Arab Emirates",
    description:
      "Anchored in Dubai, Riqzora coordinates commercial sea, air, container, and customs logistics solutions supporting UAE importers, exporters, and regional trade.",
  },
  {
    badge: "Priority Market",
    region: "India",
    description:
      "Focused coordination supporting bilateral cargo movements between UAE and major Indian maritime and air gateways through external partner networks.",
  },
  {
    badge: "Illustrative Partner Reach",
    region: "International Markets",
    description:
      "International destinations across Europe, Asia, and global trade hubs are supported on a requirement-by-requirement basis through external logistics partners. Riqzora does not claim proprietary overseas offices or owned terminals.",
  },
];

export default function GlobalNetworkPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-[#091827]">
        <PageHeader
          eyebrow="International Connectivity"
          title="Global Network & Market Focus"
          description="Connecting Dubai, UAE, India, and international commercial markets through coordinated partner networks."
          image="/images/globe-network.jpg"
        />

        <GlobalSection />

        <section className="border-t border-[#17334A]/60 bg-[#0b1c2d] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="font-heading text-2xl font-semibold text-[#F4F5F6] sm:text-3xl">
                Priority Markets vs. Illustrative Destinations
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#8793A0]">
                {BRAND.businessModelNote}
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {MARKET_TIERS.map((tier) => (
                <div
                  key={tier.region}
                  className="rounded-sm border border-[#17334A] bg-[#091827] p-7"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C7A66B]">
                    {tier.badge.includes("Headquarters") ? (
                      <MapPin className="h-4 w-4" />
                    ) : (
                      <Globe2 className="h-4 w-4" />
                    )}
                    <span>{tier.badge}</span>
                  </div>
                  <h3 className="mt-4 font-heading text-xl font-semibold text-[#F4F5F6]">
                    {tier.region}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#8793A0]">
                    {tier.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 flex justify-start">
              <Link
                href="/request-a-quote"
                className="inline-flex items-center gap-2 rounded-sm bg-[#C7A66B] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#091827] hover:bg-[#d9be8d]"
              >
                Enquire About a Route
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
