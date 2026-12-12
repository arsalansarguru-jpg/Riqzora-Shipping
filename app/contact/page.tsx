import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Globe, Mail, MapPin } from "lucide-react";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/footer/Footer";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactForm } from "@/components/forms/ContactForm";
import { BRAND } from "@/lib/data/brand";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Riqzora Shipping in Dubai, UAE at assist@riqzorashipping.com for international shipping and logistics coordination.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-[#091827]">
        <PageHeader
          eyebrow="Get In Touch"
          title="Contact Riqzora Shipping"
          description="Reach out to our Dubai-based team for general enquiries, partnership discussions, or cargo coordination."
          image="/images/ocean-horizon.jpg"
        />

        <section className="py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="space-y-8 lg:col-span-5">
              <div>
                <h2 className="font-heading text-2xl font-semibold text-[#F4F5F6]">
                  Official Contact Channels
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#8793A0]">
                  {BRAND.businessModelNote}
                </p>
              </div>

              <div className="space-y-5 rounded-sm border border-[#17334A] bg-[#0b1f31] p-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 text-[#C7A66B]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8793A0]">
                      Location
                    </p>
                    <p className="mt-1 text-sm text-[#F4F5F6]">
                      {BRAND.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 text-[#C7A66B]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8793A0]">
                      Business Email
                    </p>
                    <a
                      href={`mailto:${BRAND.email}`}
                      className="mt-1 block text-sm text-[#C7A66B] hover:underline"
                    >
                      {BRAND.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Globe className="mt-0.5 h-5 w-5 text-[#C7A66B]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8793A0]">
                      Official Website
                    </p>
                    <a
                      href={BRAND.domain}
                      className="mt-1 block text-sm text-[#F4F5F6] hover:text-[#C7A66B]"
                    >
                      {BRAND.websiteDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-sm border border-[#C7A66B]/30 bg-[#0d2033] p-6">
                <h3 className="font-heading text-lg font-semibold text-[#F4F5F6]">
                  Need a Shipment Quotation?
                </h3>
                <p className="mt-2 text-sm text-[#8793A0]">
                  Submit cargo weight, dimensions, origin, and destination
                  directly through our structured quotation form.
                </p>
                <Link
                  href="/request-a-quote"
                  className="mt-5 inline-flex items-center gap-2 rounded-sm bg-[#C7A66B] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#091827] hover:bg-[#d9be8d]"
                >
                  Request a Quote
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
