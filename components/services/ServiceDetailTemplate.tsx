import Link from "next/link";
import { ArrowRight, CheckCircle2, ClipboardList } from "lucide-react";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/footer/Footer";
import { PageHeader } from "@/components/ui/PageHeader";
import { getServiceBySlug, type ServiceItem } from "@/lib/data/services";
import { BRAND } from "@/lib/data/brand";

export function ServiceDetailTemplate({ service }: { service: ServiceItem }) {
  const related = service.relatedSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((item): item is ServiceItem => Boolean(item));

  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-[#091827]">
        <PageHeader
          eyebrow="Riqzora Logistics Solutions"
          title={service.title}
          description={service.intro}
          image={service.image}
        />

        <section className="py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            {/* Main Content */}
            <div className="space-y-12 lg:col-span-8">
              <div>
                <h2 className="font-heading text-2xl font-semibold text-[#F4F5F6]">
                  Service Overview
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#8793A0]">
                  {service.description}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#8793A0]/90">
                  {BRAND.businessModelNote}
                </p>
              </div>

              <div className="grid gap-8 sm:grid-cols-2">
                {/* Capabilities */}
                <div className="rounded-sm border border-[#17334A] bg-[#0b1f31] p-6">
                  <div className="flex items-center gap-2.5 text-[#C7A66B]">
                    <CheckCircle2 className="h-5 w-5" />
                    <h3 className="font-heading text-lg font-semibold text-[#F4F5F6]">
                      Coordinated Capabilities
                    </h3>
                  </div>
                  <ul className="mt-5 space-y-3 text-sm text-[#F4F5F6]/85">
                    {service.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C7A66B]" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Typical Customer Requirements */}
                <div className="rounded-sm border border-[#17334A] bg-[#0b1f31] p-6">
                  <div className="flex items-center gap-2.5 text-[#C7A66B]">
                    <ClipboardList className="h-5 w-5" />
                    <h3 className="font-heading text-lg font-semibold text-[#F4F5F6]">
                      What to Prepare
                    </h3>
                  </div>
                  <ul className="mt-5 space-y-3 text-sm text-[#8793A0]">
                    {service.requirements.map((req) => (
                      <li key={req} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8793A0]" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Sidebar CTA */}
            <aside className="lg:col-span-4">
              <div className="sticky top-28 rounded-sm border border-[#C7A66B]/30 bg-[#0d2033] p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C7A66B]">
                  Request Coordination
                </p>
                <h3 className="mt-3 font-heading text-xl font-semibold text-[#F4F5F6]">
                  Enquire About {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#8793A0]">
                  Share your origin, destination, and cargo specifications. Our
                  Dubai-based team will coordinate with our partner network and
                  respond with next steps.
                </p>
                <div className="mt-6 flex flex-col gap-3">
                  <Link
                    href={`/request-a-quote?service=${encodeURIComponent(
                      service.title
                    )}`}
                    className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#C7A66B] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#091827] transition-colors hover:bg-[#d9be8d]"
                  >
                    Request a Quote
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-sm border border-[#17334A] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F4F5F6] transition-colors hover:border-[#C7A66B]"
                  >
                    Contact Our Team
                  </Link>
                </div>
                <p className="mt-5 border-t border-[#17334A] pt-4 text-xs text-[#8793A0]">
                  Direct email:{" "}
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="text-[#C7A66B] hover:underline"
                  >
                    {BRAND.email}
                  </a>
                </p>
              </div>
            </aside>
          </div>
        </section>

        {/* Related Services */}
        {related.length > 0 && (
          <section className="border-t border-[#17334A]/60 bg-[#0b1c2d] py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <h2 className="font-heading text-xl font-semibold text-[#F4F5F6]">
                Related Logistics Services
              </h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-3">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/${item.slug}`}
                    className="group rounded-sm border border-[#17334A] bg-[#091827] p-6 transition-colors hover:border-[#C7A66B]/60"
                  >
                    <h3 className="font-heading text-lg font-semibold text-[#F4F5F6] group-hover:text-[#C7A66B]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#8793A0]">
                      {item.summary}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
