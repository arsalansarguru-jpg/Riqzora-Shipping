"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Anchor,
  ArrowLeftRight,
  Boxes,
  ChevronLeft,
  ChevronRight,
  Compass,
  Container,
  Factory,
  FileCheck,
  Globe,
  Home,
  Info,
  Layers,
  Mail,
  Menu,
  Plane,
  Send,
  Ship,
  Warehouse,
  X,
} from "lucide-react";
import { BRAND } from "@/lib/data/brand";
import { SERVICES, type ServiceItem } from "@/lib/data/services";

const STORAGE_KEY = "riqzora-sidebar-collapsed";

const PRIMARY_ITEMS = [
  {
    label: "Home",
    subtitle: "Immersive maritime overview",
    href: "/",
    icon: Home,
  },
  {
    label: "About Us",
    subtitle: "Dubai headquarters & model",
    href: "/about-us",
    icon: Info,
  },
  {
    label: "Services",
    subtitle: "9 coordinated services",
    href: "/services",
    icon: Layers,
  },
  {
    label: "Global Network",
    subtitle: "UAE, India & global reach",
    href: "/global-network",
    icon: Compass,
  },
  {
    label: "Industries",
    subtitle: "Trade & industrial sectors",
    href: "/industries",
    icon: Factory,
  },
  {
    label: "Contact",
    subtitle: "Reach our Dubai team",
    href: "/contact",
    icon: Mail,
  },
] as const;

const SERVICE_ICON_MAP: Record<
  ServiceItem["iconName"],
  React.ComponentType<{ className?: string }>
> = {
  Ship,
  Globe,
  Plane,
  ArrowLeftRight,
  Anchor,
  Container,
  FileCheck,
  Warehouse,
  Boxes,
};

const SIDEBAR_EVENT = "riqzora-sidebar-change";

function subscribeSidebar(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(SIDEBAR_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(SIDEBAR_EVENT, callback);
  };
}

function getSidebarSnapshot(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== "false";
  } catch {
    return true;
  }
}

function getSidebarServerSnapshot(): boolean {
  return true;
}

export function Navbar() {
  const pathname = usePathname();
  const collapsed = useSyncExternalStore(
    subscribeSidebar,
    getSidebarSnapshot,
    getSidebarServerSnapshot
  );
  const [mobileOpen, setMobileOpen] = useState(false);

  // Sync CSS offset variable with collapsed state
  useEffect(() => {
    document.documentElement.style.setProperty(
      "--sidebar-offset",
      collapsed ? "96px" : "288px"
    );
  }, [collapsed]);

  const toggleCollapsed = () => {
    const next = !collapsed;
    try {
      window.localStorage.setItem(STORAGE_KEY, String(next));
      window.dispatchEvent(new Event(SIDEBAR_EVENT));
    } catch {
      // Ignore storage errors
    }
  };

  // Close mobile drawer on Escape & lock scroll while open
  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isRouteActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      {/* DESKTOP FLOATING COLLAPSIBLE GLASSMORPHISM SIDEBAR (lg+) */}
      <aside
        aria-label="Primary Sidebar Navigation"
        className={`fixed top-4 bottom-4 left-4 z-50 hidden flex-col rounded-[28px] border border-white/15 bg-gradient-to-b from-[#091827]/72 via-[#17334A]/55 to-[#091827]/78 shadow-[0_24px_60px_rgba(3,10,18,0.65)] ring-1 ring-inset ring-white/10 backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 ease-out lg:flex ${
          collapsed ? "w-[72px]" : "w-[264px]"
        }`}
      >
        {/* Edge Collapse/Expand Toggle Button */}
        <button
          type="button"
          onClick={toggleCollapsed}
          aria-expanded={!collapsed}
          aria-label={collapsed ? "Expand navigation sidebar" : "Collapse navigation sidebar"}
          className="absolute top-1/2 -right-3.5 z-10 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-[#C7A66B]/45 bg-[#17334A]/90 text-[#F4F5F6] shadow-md backdrop-blur-md transition-colors hover:border-[#C7A66B] hover:bg-[#17334A] hover:text-[#C7A66B]"
        >
          {collapsed ? (
            <ChevronRight className="h-3.5 w-3.5" />
          ) : (
            <ChevronLeft className="h-3.5 w-3.5" />
          )}
        </button>

        {/* Brand Header */}
        <div
          className={`flex shrink-0 items-center border-b border-white/10 ${
            collapsed ? "justify-center px-2 py-5" : "px-5 py-5"
          }`}
        >
          <Link
            href="/"
            aria-label="Riqzora Shipping Home"
            className="flex items-center focus-visible:outline-none"
          >
            {collapsed ? (
              <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-[#C7A66B]/30 bg-[#091827]/70 p-1">
                <Image
                  src="/brand/riqzora-primary.png"
                  alt="Riqzora Shipping"
                  width={90}
                  height={28}
                  priority
                  className="h-7 w-auto object-cover object-left"
                />
              </div>
            ) : (
              <Image
                src="/brand/riqzora-primary.png"
                alt="Riqzora Shipping & Logistics. Moving Trade. Connecting Markets."
                width={190}
                height={56}
                priority
                className="h-10 w-auto object-contain"
              />
            )}
          </Link>
        </div>

        {/* Scrollable Navigation & Services */}
        <nav
          aria-label="Desktop Navigation"
          className={`sidebar-scroll flex-1 px-2.5 ${
            collapsed
              ? "space-y-2.5 overflow-visible py-2.5"
              : "space-y-5 overflow-y-auto py-4"
          }`}
        >
          {/* Primary Routes */}
          <ul className="space-y-1">
            {PRIMARY_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = isRouteActive(item.href);

              return (
                <li key={item.href} className="group relative">
                  <Link
                    href={item.href}
                    aria-label={collapsed ? item.label : undefined}
                    className={`flex items-center rounded-xl border transition-all ${
                      collapsed
                        ? "justify-center px-0 py-1.5"
                        : "gap-3 px-3 py-2.5"
                    } ${
                      active
                        ? "border-[#C7A66B]/45 bg-white/12 text-[#F4F5F6] shadow-[inset_0_1px_1px_rgba(255,255,255,0.25),0_0_20px_rgba(199,166,107,0.18)]"
                        : "border-transparent text-[#F4F5F6]/80 hover:border-white/10 hover:bg-white/6 hover:text-[#F4F5F6]"
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        active ? "text-[#C7A66B]" : "text-[#8793A0] group-hover:text-[#C7A66B]"
                      }`}
                    />
                    {!collapsed && (
                      <span className="truncate text-sm font-medium">
                        {item.label}
                      </span>
                    )}
                  </Link>

                  {/* Collapsed Floating Glass Tooltip */}
                  {collapsed && (
                    <div
                      role="tooltip"
                      className="pointer-events-none invisible absolute top-1/2 left-[76px] z-50 -translate-y-1/2 whitespace-nowrap rounded-xl border border-white/15 bg-[#091827]/90 px-3.5 py-2 opacity-0 shadow-xl backdrop-blur-xl transition-all duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100"
                    >
                      <span className="block font-heading text-xs font-semibold text-[#F4F5F6]">
                        {item.label}
                      </span>
                      <span className="block text-[11px] text-[#8793A0]">
                        {item.subtitle}
                      </span>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Hairline Divider */}
          <div className="border-t border-white/10" />

          {/* Logistics Services Quick-Jump */}
          <div>
            {!collapsed && (
              <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8793A0]">
                Logistics Services
              </p>
            )}
            <ul className="space-y-1">
              {SERVICES.map((service) => {
                const Icon = SERVICE_ICON_MAP[service.iconName];
                const href = `/${service.slug}`;
                const active = isRouteActive(href);

                return (
                  <li key={service.slug} className="group relative">
                    <Link
                      href={href}
                      aria-label={collapsed ? service.title : undefined}
                      className={`flex items-center rounded-xl border transition-all ${
                        collapsed
                          ? "justify-center px-0 py-1.5"
                          : "gap-3 px-3 py-2"
                      } ${
                        active
                          ? "border-[#C7A66B]/45 bg-white/12 text-[#F4F5F6] shadow-[inset_0_1px_1px_rgba(255,255,255,0.25),0_0_20px_rgba(199,166,107,0.18)]"
                          : "border-transparent text-[#F4F5F6]/75 hover:border-white/10 hover:bg-white/6 hover:text-[#F4F5F6]"
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          active ? "text-[#C7A66B]" : "text-[#8793A0] group-hover:text-[#C7A66B]"
                        }`}
                      />
                      {!collapsed && (
                        <span className="truncate text-xs font-medium">
                          {service.title}
                        </span>
                      )}
                    </Link>

                    {collapsed && (
                      <div
                        role="tooltip"
                        className="pointer-events-none invisible absolute top-1/2 left-[76px] z-50 -translate-y-1/2 whitespace-nowrap rounded-xl border border-white/15 bg-[#091827]/90 px-3.5 py-2 opacity-0 shadow-xl backdrop-blur-xl transition-all duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100"
                      >
                        <span className="block font-heading text-xs font-semibold text-[#F4F5F6]">
                          {service.title}
                        </span>
                        <span className="block text-[11px] text-[#8793A0]">
                          Coordinated Logistics
                        </span>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>

        {/* Bottom Quote CTA & Email */}
        <div className="shrink-0 border-t border-white/10 p-3">
          {collapsed ? (
            <div className="group relative flex justify-center">
              <Link
                href="/request-a-quote"
                aria-label="Request a Quote"
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C7A66B] text-[#091827] shadow-md transition-colors hover:bg-[#d9be8d]"
              >
                <Send className="h-4 w-4" />
              </Link>
              <div
                role="tooltip"
                className="pointer-events-none invisible absolute top-1/2 left-[76px] z-50 -translate-y-1/2 whitespace-nowrap rounded-xl border border-[#C7A66B]/40 bg-[#091827]/95 px-3.5 py-2 opacity-0 shadow-xl backdrop-blur-xl transition-all duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100"
              >
                <span className="block font-heading text-xs font-semibold text-[#C7A66B]">
                  Request a Quote
                </span>
                <span className="block text-[11px] text-[#8793A0]">
                  {BRAND.email}
                </span>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5">
              <Link
                href="/request-a-quote"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#C7A66B] px-4 py-2.5 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#091827] transition-colors hover:bg-[#d9be8d]"
              >
                <Send className="h-3.5 w-3.5" />
                Request a Quote
              </Link>
              <a
                href={`mailto:${BRAND.email}`}
                className="block truncate text-center text-[11px] text-[#8793A0] transition-colors hover:text-[#C7A66B]"
              >
                {BRAND.email}
              </a>
            </div>
          )}
        </div>
      </aside>

      {/* MOBILE / TABLET FLOATING FROSTED TOP BAR (< lg) */}
      <header className="fixed top-3 right-3 left-3 z-50 flex h-16 items-center justify-between rounded-2xl border border-white/15 bg-[#091827]/78 px-4 shadow-[0_12px_40px_rgba(3,10,18,0.55)] backdrop-blur-2xl backdrop-saturate-150 lg:hidden">
        <Link
          href="/"
          aria-label="Riqzora Shipping Home"
          className="flex items-center"
        >
          <Image
            src="/brand/riqzora-primary.png"
            alt="Riqzora Shipping & Logistics"
            width={170}
            height={50}
            priority
            className="h-9 w-auto object-contain"
          />
        </Link>

        <div className="flex items-center gap-2">
          <Link
            href="/request-a-quote"
            className="whitespace-nowrap rounded-xl bg-[#C7A66B] px-3 py-2 font-heading text-[10px] font-semibold uppercase tracking-[0.12em] text-[#091827] sm:px-3.5 sm:text-[11px]"
          >
            Request a Quote
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-glass-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#F4F5F6]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* MOBILE FULL-HEIGHT FROSTED GLASS DRAWER (< lg) */}
      {mobileOpen && (
        <div
          id="mobile-glass-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Drawer"
          className="fixed inset-0 z-[90] overflow-y-auto bg-[#091827]/95 px-5 pt-5 pb-12 backdrop-blur-2xl lg:hidden"
        >
          <div className="mx-auto mb-6 flex max-w-md items-center justify-between border-b border-white/10 pb-4">
            <Image
              src="/brand/riqzora-primary.png"
              alt="Riqzora Shipping & Logistics"
              width={160}
              height={48}
              className="h-9 w-auto object-contain"
            />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#F4F5F6]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Mobile Navigation" className="mx-auto max-w-md space-y-6">
            <div className="space-y-1.5">
              <p className="px-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8793A0]">
                Navigation
              </p>
              {PRIMARY_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = isRouteActive(item.href);
                const displayLabel =
                  item.label === "Contact" ? "Contact Us" : item.label;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 rounded-xl border px-3.5 py-3 text-sm font-medium ${
                      active
                        ? "border-[#C7A66B]/45 bg-white/12 text-[#F4F5F6]"
                        : "border-white/10 bg-white/5 text-[#F4F5F6]/85"
                    }`}
                  >
                    <Icon className="h-4 w-4 text-[#C7A66B]" />
                    <span>{displayLabel}</span>
                  </Link>
                );
              })}
            </div>

            <div className="space-y-1.5 border-t border-white/10 pt-5">
              <p className="px-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8793A0]">
                Logistics Services
              </p>
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {SERVICES.map((service) => {
                  const Icon = SERVICE_ICON_MAP[service.iconName];
                  const href = `/${service.slug}`;
                  const active = isRouteActive(href);
                  return (
                    <Link
                      key={service.slug}
                      href={href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-xs font-medium ${
                        active
                          ? "border-[#C7A66B]/45 bg-white/12 text-[#F4F5F6]"
                          : "border-white/10 bg-white/5 text-[#F4F5F6]/80"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0 text-[#C7A66B]" />
                      <span className="truncate">{service.title}</span>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3 border-t border-white/10 pt-5">
              <Link
                href="/request-a-quote"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#C7A66B] px-5 py-3.5 font-heading text-xs font-semibold uppercase tracking-[0.16em] text-[#091827]"
              >
                <Send className="h-4 w-4" />
                Request a Quote
              </Link>
              <div className="flex justify-center gap-6 text-xs text-[#8793A0]">
                <Link
                  href="/privacy-policy"
                  onClick={() => setMobileOpen(false)}
                  className="hover:text-[#C7A66B]"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms-and-conditions"
                  onClick={() => setMobileOpen(false)}
                  className="hover:text-[#C7A66B]"
                >
                  Terms &amp; Conditions
                </Link>
              </div>
              <a
                href={`mailto:${BRAND.email}`}
                className="block text-center text-xs text-[#C7A66B] hover:underline"
              >
                {BRAND.email}
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
