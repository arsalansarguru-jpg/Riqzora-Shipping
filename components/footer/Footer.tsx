import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Globe } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/lib/data/brand";
import { SERVICES } from "@/lib/data/services";

export function Footer() {
  return (
    <footer className="bg-[#091827] pt-6 pb-6 text-[#F4F5F6]">
      <div className="glass-surface-base mx-4 rounded-3xl px-6 py-14 sm:px-10 lg:mx-6 lg:px-12">
        <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div className="space-y-5">
            <Image
              src="/brand/riqzora-primary.png"
              alt="Riqzora Shipping & Logistics"
              width={220}
              height={66}
              className="h-12 w-auto object-contain"
            />
            <p className="text-sm leading-relaxed text-[#8793A0]">
              {BRAND.businessModelNote}
            </p>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#C7A66B]">
              {BRAND.tagline}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-[#C7A66B]">
              Company
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#F4F5F6]/80">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-[#C7A66B]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/request-a-quote"
                  className="transition-colors hover:text-[#C7A66B]"
                >
                  Request a Quote
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="transition-colors hover:text-[#C7A66B]"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-and-conditions"
                  className="transition-colors hover:text-[#C7A66B]"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-[#C7A66B]">
              Logistics Solutions
            </h3>
            <ul className="mt-5 grid grid-cols-1 gap-2.5 text-sm text-[#F4F5F6]/80">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/${service.slug}`}
                    className="transition-colors hover:text-[#C7A66B]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-[#C7A66B]">
              Headquarters & Enquiries
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-[#F4F5F6]/85">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C7A66B]" />
                <span>{BRAND.location}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C7A66B]" />
                <a
                  href={`mailto:${BRAND.email}`}
                  className="transition-colors hover:text-[#C7A66B]"
                >
                  {BRAND.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#C7A66B]" />
                <a
                  href={BRAND.domain}
                  className="transition-colors hover:text-[#C7A66B]"
                >
                  {BRAND.websiteDisplay}
                </a>
              </li>
            </ul>
            <div className="mt-6">
              <Link
                href="/request-a-quote"
                className="glass-pill-interactive inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#C7A66B]"
              >
                Start an Enquiry
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#8793A0] sm:flex-row sm:items-center">
          <p>
            &copy; 2026 {BRAND.name}. All rights reserved.
          </p>
          <p>Dubai, United Arab Emirates &bull; UAE &bull; India &bull; International Markets</p>
        </div>
        </div>
      </div>
    </footer>
  );
}
