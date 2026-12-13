"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Compass } from "lucide-react";
import { DepthStage } from "@/components/motion/DepthStage";

interface MarketFocus {
  id: "uae" | "india" | "international";
  label: string;
  badge: string;
  headline: string;
  description: string;
  highlights: string[];
  imageTransform: string;
  focusLabel: string;
}

const MARKET_FOCUSES: MarketFocus[] = [
  {
    id: "uae",
    label: "United Arab Emirates",
    badge: "Headquarters & Priority Market",
    headline: "Dubai Maritime & Air Gateway",
    description:
      "Anchored in Dubai, Riqzora coordinates sea freight, container shipping, air cargo, and customs brokerage for UAE importers, exporters, and regional trading enterprises.",
    highlights: [
      "Dubai commercial coordination hub",
      "Partner-led FCL, LCL, and air cargo",
      "Import & export clearance alignment",
    ],
    imageTransform: "scale(1.12) translate3d(8%, 2%, 0)",
    focusLabel: "Focus: Arabian Gulf & UAE Corridor (Illustrative)",
  },
  {
    id: "india",
    label: "India",
    badge: "Priority Market",
    headline: "Bilateral India–UAE Trade Coordination",
    description:
      "Dedicated logistics coordination supporting commercial cargo flows between Indian maritime gateways, industrial centers, and UAE hubs through vetted partner networks.",
    highlights: [
      "Sea & air freight partner alignment",
      "Container & breakbulk coordination",
      "Documentation & clearance support",
    ],
    imageTransform: "scale(1.14) translate3d(-10%, -2%, 0)",
    focusLabel: "Focus: Indian Subcontinent Corridor (Illustrative)",
  },
  {
    id: "international",
    label: "International Markets",
    badge: "Partner-Coordinated Reach",
    headline: "Global Trade Destinations",
    description:
      "Cross-border shipments extending across Europe, Asia, and wider international markets are coordinated on a requirement-by-requirement basis through external logistics partners.",
    highlights: [
      "Multi-modal freight forwarding",
      "Cross-trade shipment coordination",
      "Single-point stakeholder updates",
    ],
    imageTransform: "scale(1.02) translate3d(0%, 0%, 0)",
    focusLabel: "Focus: Global Partner Network (Illustrative)",
  },
];

export function GlobalSection() {
  const [activeId, setActiveId] = useState<MarketFocus["id"]>("uae");
  const activeMarket =
    MARKET_FOCUSES.find((m) => m.id === activeId) ?? MARKET_FOCUSES[0];

  return (
    <DepthStage
      id="global-connectivity"
      imageSrc="/images/globe-network.jpg"
      imageAlt="Global trade network backdrop"
      imageOpacity={0.16}
      className="py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 40 / 60 Asymmetric Split Screen */}
        <div className="grid gap-12 lg:grid-cols-10 lg:items-start">
          {/* Left Pane (40%): Quiet Value + Interactive Market Tabs */}
          <div className="depth-front-panel glass-surface-base space-y-7 rounded-3xl p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_28px_70px_rgba(2,8,16,0.65)] sm:p-8 lg:col-span-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C7A66B]">
                Global Connectivity
              </p>
              <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-[#F4F5F6] sm:text-4xl">
                A WORLD OF CONNECTIONS.
              </h2>
              <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#8793A0]">
                Connecting businesses to international shipping and logistics
                services through coordinated partner networks across UAE,
                India, and global commercial markets.
              </p>
            </div>

            {/* Interactive Market Focus Tabs */}
            <div
              role="tablist"
              aria-label="Market Focus Regions"
              className="no-scrollbar flex snap-x gap-2.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0"
            >
              {MARKET_FOCUSES.map((market) => {
                const isSelected = market.id === activeMarket.id;
                return (
                  <button
                    key={market.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    data-active={isSelected}
                    onClick={() => setActiveId(market.id)}
                    className="glass-pill-interactive flex shrink-0 snap-start items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left text-[#F4F5F6] lg:w-full lg:py-3.5"
                  >
                    <span className="font-heading text-sm font-semibold">
                      {market.label}
                    </span>
                    <span className="text-[11px] font-medium uppercase tracking-wider text-[#C7A66B]">
                      {market.id === "international" ? "Partner Reach" : "Priority"}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Market Detail */}
            <div className="glass-surface-elevated rounded-2xl p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C7A66B]">
                <Compass className="h-3.5 w-3.5" />
                <span>{activeMarket.badge}</span>
              </div>
              <h3 className="mt-3 font-heading text-lg font-semibold text-[#F4F5F6]">
                {activeMarket.headline}
              </h3>
              <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-[#8793A0]">
                {activeMarket.description}
              </p>
              <ul className="mt-4 space-y-2 border-t border-[#17334A] pt-4 text-xs text-[#F4F5F6]/85">
                {activeMarket.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C7A66B]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <Link
                href="/global-network"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C7A66B] transition-colors hover:text-[#d9be8d]"
              >
                Explore Global Network
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <p className="text-[11px] text-[#8793A0]">
                * Corridor arcs shown are illustrative visuals only.
              </p>
            </div>
          </div>

          {/* Right Pane (60%): Sticky Orbital Night-Earth Visual */}
          <div className="depth-front-panel lg:sticky lg:top-8 lg:col-span-6">
            <div className="glass-surface-elevated rounded-3xl p-2">
              <div className="relative aspect-[16/10] min-h-[260px] w-full overflow-hidden rounded-2xl bg-[#07131f]">
              <div
                className="absolute inset-0 transition-transform duration-700 ease-out will-change-transform"
                style={{ transform: activeMarket.imageTransform }}
              >
                <Image
                  src="/images/globe-horizon.jpg"
                  alt="Illuminated night-Earth view highlighting UAE, India, and illustrative international trade corridors"
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091827]/85 via-transparent to-[#091827]/20" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-2 p-5">
                <span className="glass-surface-elevated rounded-xl px-3 py-1.5 text-xs font-medium text-[#C7A66B]">
                  {activeMarket.focusLabel}
                </span>
                <span className="text-[11px] text-[#F4F5F6]/70">
                  Partner-Coordinated Network
                </span>
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DepthStage>
  );
}
