import type { Metadata } from "next";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/footer/Footer";
import { PageHeader } from "@/components/ui/PageHeader";
import { BRAND } from "@/lib/data/brand";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Riqzora Shipping covering enquiry data collection, security, and communication.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-[#091827]">
        <PageHeader
          eyebrow="Legal & Data Protection"
          title="Privacy Policy"
          description="How Riqzora Shipping handles quotation enquiries and business contact information."
          image="/images/ocean-horizon.jpg"
        />

        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="glass-surface-base space-y-8 rounded-3xl p-8 text-sm leading-relaxed text-[#8793A0] sm:p-10">
            <div>
              <h2 className="font-heading text-xl font-semibold text-[#F4F5F6]">
                1. Information We Collect
              </h2>
              <p className="mt-3">
                When you submit a quotation request or contact form on{" "}
                {BRAND.websiteDisplay}, we collect the business contact details
                and shipment parameters you voluntarily provide, including your
                name, company name, email address, phone number, origin,
                destination, and cargo specifications.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-semibold text-[#F4F5F6]">
                2. How We Use Information
              </h2>
              <p className="mt-3">
                We use your enquiry details solely to evaluate your shipping
                requirements, coordinate quotations with relevant external
                shipping and logistics partners, and communicate with you
                regarding your request.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-semibold text-[#F4F5F6]">
                3. Data Security &amp; Access
              </h2>
              <p className="mt-3">
                Enquiry submissions are stored securely with restricted
                administrative access and are never exposed publicly or sold to
                third parties for marketing.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-semibold text-[#F4F5F6]">
                4. Contact
              </h2>
              <p className="mt-3">
                For questions regarding your submitted data, please contact us
                at{" "}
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
