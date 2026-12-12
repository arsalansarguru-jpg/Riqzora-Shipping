import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Handshake, ShieldCheck, Target } from "lucide-react";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/footer/Footer";
import { PageHeader } from "@/components/ui/PageHeader";
import { BRAND, PROCESS_STAGES } from "@/lib/data/brand";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Riqzora Shipping is a Dubai-based shipping and logistics solutions company facilitating international cargo movements through coordinated partner networks.",
  alternates: { canonical: "/about-us" },
};

const VALUES = [
  {
    icon: Handshake,
    title: "Partner-Coordinated Execution",
    text: "We collaborate with established shipping lines, freight forwarders, customs brokers, and logistics operators to align the right partner for each cargo requirement.",
  },
  {
    icon: Compass,
    title: "Clarity & Transparency",
    text: "We communicate clearly about routing, documentation, and partner responsibilities—never overstating infrastructure or fabricating metrics.",
  },
  {
    icon: ShieldCheck,
    title: "Dependable Coordination",
    text: "Every shipment is guided from initial requirement through partner execution and delivery coordination with consistent stakeholder communication.",
  },
  {
    icon: Target,
    title: "Cross-Border Focus",
    text: "Anchored in Dubai, UAE, we support trade flows connecting the UAE, India, and international commercial markets.",
  },
];

export default function AboutUsPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-[#091827]">
        <PageHeader
          eyebrow="About Riqzora Shipping"
          title="Simplifying International Logistics Coordination."
          description="Riqzora Shipping is a Dubai-based shipping and logistics solutions company supporting businesses engaged in international trade."
          image="/images/hero-fallback.jpg"
        />

        <section className="py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-7">
                <h2 className="font-heading text-2xl font-semibold text-[#F4F5F6] sm:text-3xl">
                  Who We Are
                </h2>
                <p className="text-base leading-relaxed text-[#8793A0]">
                  Riqzora Shipping is a Dubai-based shipping and logistics
                  solutions company supporting businesses engaged in
                  international trade. Through coordination with shipping and
                  logistics partners, we facilitate access to a range of cargo
                  transportation and related logistics services.
                </p>
                <p className="text-base leading-relaxed text-[#8793A0]">
                  Our focus is to simplify logistics coordination and help
                  businesses navigate their shipping requirements across
                  international markets—connecting importers, exporters,
                  manufacturers, and trading companies with suitable partner
                  capabilities.
                </p>
              </div>

              <div className="space-y-6 lg:col-span-5">
                <div className="rounded-sm border border-[#17334A] bg-[#0b1f31] p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C7A66B]">
                    Our Mission
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#F4F5F6]/85">
                    To simplify international shipping and logistics
                    coordination for businesses by aligning cargo requirements
                    with dependable partner networks and clear communication.
                  </p>
                </div>
                <div className="rounded-sm border border-[#17334A] bg-[#0b1f31] p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C7A66B]">
                    Our Vision
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#F4F5F6]/85">
                    To be a trusted logistics coordination partner bridging
                    commercial trade across the UAE, India, and international
                    markets.
                  </p>
                </div>
              </div>
            </div>

            {/* Values */}
            <div className="mt-20">
              <h2 className="font-heading text-2xl font-semibold text-[#F4F5F6] sm:text-3xl">
                Operating Approach &amp; Values
              </h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {VALUES.map((val) => {
                  const Icon = val.icon;
                  return (
                    <div
                      key={val.title}
                      className="rounded-sm border border-[#17334A] bg-[#0b1f31] p-6"
                    >
                      <Icon className="h-6 w-6 text-[#C7A66B]" />
                      <h3 className="mt-4 font-heading text-lg font-semibold text-[#F4F5F6]">
                        {val.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#8793A0]">
                        {val.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 4-Stage Operating Model */}
            <div className="mt-20 rounded-sm border border-[#17334A] bg-[#0b1f31] p-8 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C7A66B]">
                Coordinated Workflow
              </p>
              <h2 className="mt-3 font-heading text-2xl font-semibold text-[#F4F5F6]">
                How Riqzora Coordinates Your Shipment
              </h2>
              <p className="mt-2 text-sm text-[#8793A0]">
                {BRAND.businessModelNote}
              </p>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {PROCESS_STAGES.map((stage) => (
                  <div key={stage.step} className="space-y-2">
                    <span className="font-heading text-xs font-semibold text-[#C7A66B]">
                      STAGE {stage.step}
                    </span>
                    <h3 className="font-heading text-base font-semibold text-[#F4F5F6]">
                      {stage.title}
                    </h3>
                    <p className="text-sm text-[#8793A0]">
                      {stage.description}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-8 border-t border-[#17334A] pt-6">
                <Link
                  href="/request-a-quote"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#C7A66B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#091827] hover:bg-[#d9be8d]"
                >
                  Request a Quote
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
