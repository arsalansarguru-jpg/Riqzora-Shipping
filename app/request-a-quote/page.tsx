import type { Metadata } from "next";
import { Suspense } from "react";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/footer/Footer";
import { PageHeader } from "@/components/ui/PageHeader";
import { QuoteFormClient } from "@/components/forms/QuoteFormClient";

export const metadata: Metadata = {
  title: "Request a Quote",
  description:
    "Request a shipping and logistics quotation from Riqzora Shipping in Dubai, UAE for sea freight, air freight, container shipping, customs clearance, or project cargo.",
  alternates: { canonical: "/request-a-quote" },
};

export default function RequestAQuotePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-[#091827]">
        <PageHeader
          eyebrow="Quotation & Cargo Enquiry"
          title="Request a Shipping Quote"
          description="Provide your shipment parameters below. Our team will review your requirements and coordinate next steps with our logistics partner network."
          image="/images/hero-fallback.jpg"
        />

        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Suspense
              fallback={
                <div className="rounded-sm border border-[#17334A] bg-[#0b1f31] p-10 text-center text-sm text-[#8793A0]">
                  Loading quotation form...
                </div>
              }
            >
              <QuoteFormClient />
            </Suspense>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
