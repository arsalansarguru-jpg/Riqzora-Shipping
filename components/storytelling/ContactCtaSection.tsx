import Link from "next/link";
import { ArrowRight, Globe, Mail, MapPin } from "lucide-react";
import { BRAND } from "@/lib/data/brand";
import { DepthStage } from "@/components/motion/DepthStage";

export function ContactCtaSection() {
  return (
    <DepthStage
      id="contact-conversion"
      imageSrc="/images/ocean-horizon.jpg"
      imageAlt="Calm twilight ocean horizon"
      imageOpacity={0.25}
      className="py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="depth-front-panel glass-surface-elevated relative overflow-hidden rounded-3xl p-8 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_28px_70px_rgba(2,8,16,0.65)] sm:p-14">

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
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C7A66B] px-8 py-4 font-heading text-xs font-semibold uppercase tracking-[0.16em] text-[#091827] transition-colors hover:bg-[#d9be8d]"
              >
                Request a Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="glass-pill-interactive inline-flex items-center justify-center rounded-xl px-8 py-4 font-heading text-xs font-semibold uppercase tracking-[0.16em] text-[#F4F5F6]"
              >
                Contact Our Team
              </Link>
            </div>

            <div className="mt-12 grid gap-6 border-t border-white/10 pt-8 text-sm text-[#F4F5F6]/85 sm:grid-cols-3">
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
    </DepthStage>
  );
}
