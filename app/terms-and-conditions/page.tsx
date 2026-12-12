import type { Metadata } from "next";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/footer/Footer";
import { PageHeader } from "@/components/ui/PageHeader";
import { BRAND } from "@/lib/data/brand";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing enquiries, logistics coordination, and website usage for Riqzora Shipping.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsAndConditionsPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-[#091827]">
        <PageHeader
          eyebrow="Legal & Coordination Terms"
          title="Terms & Conditions"
          description="General terms governing website usage, quotation enquiries, and partner-coordinated logistics services."
          image="/images/ocean-horizon.jpg"
        />

        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="glass-surface-base space-y-8 rounded-3xl p-8 text-sm leading-relaxed text-[#8793A0] sm:p-10">
            <div>
              <h2 className="font-heading text-xl font-semibold text-[#F4F5F6]">
                1. Role &amp; Business Model
              </h2>
              <p className="mt-3">
                {BRAND.name} operates as a Dubai-based shipping and logistics
                coordination company. All physical transportation, vessel
                chartering, air cargo, customs brokerage, and warehousing
                services are executed by external shipping and logistics
                partners under agreed commercial terms.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-semibold text-[#F4F5F6]">
                2. Quotations &amp; Enquiries
              </h2>
              <p className="mt-3">
                Submitting a quotation request through {BRAND.websiteDisplay}{" "}
                constitutes an enquiry and does not create a binding contract of
                carriage. All quotations are subject to partner capacity,
                accurate cargo declarations, applicable Incoterms, and written
                confirmation.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-semibold text-[#F4F5F6]">
                3. Illustrative Visuals
              </h2>
              <p className="mt-3">
                Maps, corridor arcs, and photography presented on this website
                are for illustrative and informational purposes only and do not
                represent owned vessels, aircraft, terminals, or guaranteed
                transit schedules.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-semibold text-[#F4F5F6]">
                4. Contact
              </h2>
              <p className="mt-3">
                For questions regarding these terms, contact{" "}
                <a
                  href={`mailto:${BRAND.email}`}
                  className="text-[#C7A66B] hover:underline"
                >
                  {BRAND.email}
                </a>
                .
              </p>
            </div>
          </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
