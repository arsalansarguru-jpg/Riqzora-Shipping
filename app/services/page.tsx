import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/footer/Footer";
import { PageHeader } from "@/components/ui/PageHeader";
import { SERVICES } from "@/lib/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Riqzora Shipping's nine coordinated logistics services: Sea Freight, Air Freight, Freight Forwarding, Import & Export, Ship Chartering, Container Shipping, Customs Clearance, Warehousing, and Project Cargo.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-[#091827]">
        <PageHeader
          eyebrow="Coordinated Logistics Solutions"
          title="Our Nine Core Services"
          description="Structured shipping and logistics solutions coordinated through established external carriers, forwarders, customs brokers, and warehouse partners."
          image="/images/port-environment.jpg"
        />

        <section className="py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((service) => (
                <article
                  key={service.slug}
                  className="group flex flex-col overflow-hidden rounded-sm border border-[#17334A] bg-[#0b1f31] transition-colors hover:border-[#C7A66B]/60"
                >
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b1f31] via-[#0b1f31]/30 to-transparent" />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h2 className="font-heading text-xl font-semibold text-[#F4F5F6]">
                        {service.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[#8793A0]">
                        {service.summary}
                      </p>
                    </div>
                    <div className="mt-6 flex items-center justify-between border-t border-[#17334A] pt-4">
                      <Link
                        href={`/${service.slug}`}
                        className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F5F6] hover:text-[#C7A66B]"
                      >
                        Learn More
                      </Link>
                      <Link
                        href={`/request-a-quote?service=${encodeURIComponent(
                          service.title
                        )}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#C7A66B] hover:text-[#d9be8d]"
                      >
                        Request Quote
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
