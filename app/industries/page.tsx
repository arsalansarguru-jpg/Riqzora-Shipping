import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/footer/Footer";
import { PageHeader } from "@/components/ui/PageHeader";
import { INDUSTRIES } from "@/lib/data/industries";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Shipping and logistics coordination tailored for importers, exporters, manufacturers, distributors, trading companies, industrial businesses, and project cargo customers.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-[#091827]">
        <PageHeader
          eyebrow="Client Segments"
          title="Industries We Support"
          description="Coordinated maritime, air, customs, and inland logistics solutions designed for commercial trade and industrial supply chains."
          image="/images/project-cargo.jpg"
        />

        <section className="py-20 sm:py-24">
          <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
            {INDUSTRIES.map((industry) => (
              <article
                key={industry.id}
                className="grid overflow-hidden rounded-sm border border-[#17334A] bg-[#0b1f31] md:grid-cols-12"
              >
                <div className="relative min-h-[220px] md:col-span-4">
                  <Image
                    src={industry.image}
                    alt={industry.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-8">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C7A66B]">
                      {industry.subtitle}
                    </p>
                    <h2 className="mt-2 font-heading text-2xl font-semibold text-[#F4F5F6]">
                      {industry.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#8793A0]">
                      {industry.description}
                    </p>
                    <ul className="mt-5 grid gap-2 sm:grid-cols-3">
                      {industry.focusAreas.map((area) => (
                        <li
                          key={area}
                          className="flex items-center gap-2 text-xs text-[#F4F5F6]/85"
                        >
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#C7A66B]" />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 border-t border-[#17334A] pt-4">
                    <Link
                      href="/request-a-quote"
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C7A66B] hover:text-[#d9be8d]"
                    >
                      Request a Quotation
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
