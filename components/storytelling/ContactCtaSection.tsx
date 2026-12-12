import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Globe, Mail, MapPin } from "lucide-react";
import { BRAND } from "@/lib/data/brand";

export function ContactCtaSection() {
  return (
    <section
      id="contact-conversion"
      className="border-t border-[#17334A]/60 bg-[#091827] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-sm border border-[#C7A66B]/30 bg-[#091827] p-8 text-center sm:p-14">
          <Image
            src="/images/ocean-horizon.jpg"
            alt="Calm twilight ocean horizon"
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover opacity-25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#091827]/85 via-[#091827]/75 to-[#091827]/95"
          />

          <div className="relative z-10">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C7A66B]">
              Ready to Coordinate
            </p>
            <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-[#F4F5F6] sm:text-5xl">
              LET&apos;S MOVE YOUR CARGO.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#8793A0]">
              Tell us about your shipping requirements and our team will
              coordinate the next steps through our partner network.
            </p>

            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="/request-a-quote"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#C7A66B] px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#091827] transition-colors hover:bg-[#d9be8d]"
              >
                Request a Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-sm border border-[#C7A66B]/50 px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#F4F5F6] transition-colors hover:border-[#C7A66B] hover:text-[#C7A66B]"
              >
                Contact Our Team
              </Link>
            </div>

            <div className="mt-12 grid gap-6 border-t border-[#17334A] pt-8 text-sm text-[#F4F5F6]/85 sm:grid-cols-3">
              <div className="flex flex-col items-center gap-2">
                <Mail className="h-4 w-4 text-[#C7A66B]" />
                <a
                  href={`mailto:${BRAND.email}`}
                  className="transition-colors hover:text-[#C7A66B]"
                >
                  {BRAND.email}
                </a>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Globe className="h-4 w-4 text-[#C7A66B]" />
                <a
                  href={BRAND.domain}
                  className="transition-colors hover:text-[#C7A66B]"
                >
                  {BRAND.websiteDisplay}
                </a>
              </div>
              <div className="flex flex-col items-center gap-2">
                <MapPin className="h-4 w-4 text-[#C7A66B]" />
                <span>{BRAND.location}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
