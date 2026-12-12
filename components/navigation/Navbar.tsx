"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/data/brand";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? "border-b border-[#C7A66B]/20 bg-[#091827]/92 backdrop-blur-md"
          : "bg-gradient-to-b from-[#091827]/85 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 focus-visible:outline-none"
          aria-label="Riqzora Shipping Home"
        >
          <Image
            src="/brand/riqzora-primary.png"
            alt="Riqzora Shipping & Logistics — Moving Trade. Connecting Markets."
            width={220}
            height={66}
            priority
            className="h-11 w-auto object-contain sm:h-12"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium tracking-wide transition-colors ${
                  active
                    ? "text-[#C7A66B]"
                    : "text-[#F4F5F6]/85 hover:text-[#C7A66B]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/request-a-quote"
            className="rounded-sm border border-[#C7A66B] bg-[#C7A66B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#091827] transition-all hover:bg-[#d9be8d]"
          >
            Request a Quote
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex items-center justify-center rounded-md border border-[#C7A66B]/30 p-2 text-[#F4F5F6] hover:border-[#C7A66B] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile Navigation"
          className="border-t border-[#C7A66B]/15 bg-[#091827] px-4 py-6 lg:hidden"
        >
          <div className="flex flex-col space-y-4">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`border-b border-[#17334A]/60 pb-3 text-base font-medium ${
                    active ? "text-[#C7A66B]" : "text-[#F4F5F6]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/request-a-quote"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex w-full items-center justify-center rounded-sm bg-[#C7A66B] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#091827]"
            >
              Request a Quote
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
