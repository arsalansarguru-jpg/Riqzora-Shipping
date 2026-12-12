"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Compass } from "lucide-react";
import { GLOBE_HUBS, type GlobeHub } from "@/components/globe/DigitalGlobe";

const GlobeCanvas = dynamic(
  () => import("@/components/scenes/GlobeCanvas").then((mod) => mod.GlobeCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center rounded-2xl border border-[#C7A66B]/20 bg-[#0c2033]/70">
        <p className="text-xs uppercase tracking-[0.2em] text-[#8793A0]">
          Loading Interactive Globe...
        </p>
      </div>
    ),
  }
);

export function GlobalSection() {
  const [selectedHub, setSelectedHub] = useState<GlobeHub>(GLOBE_HUBS[0]);

  return (
    <section
      id="global-connectivity"
      className="relative border-t border-[#17334A]/60 bg-[#091827] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Narrative & Market Controls */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C7A66B]">
                Global Connectivity
              </p>
              <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-[#F4F5F6] sm:text-4xl">
                A WORLD OF CONNECTIONS.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#8793A0]">
                Connecting businesses to international shipping and logistics
                solutions through coordinated partner networks, with a strategic
                focus on UAE, India, and international markets.
              </p>
            </div>

            {/* Interactive Hub Selector */}
            <div className="space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#F4F5F6]/70">
                Select a Market Node
              </p>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {GLOBE_HUBS.map((hub) => {
                  const isSelected = selectedHub.id === hub.id;
                  return (
                    <button
                      key={hub.id}
                      type="button"
                      onClick={() => setSelectedHub(hub)}
                      className={`rounded-sm border px-3 py-2.5 text-left transition-colors ${
                        isSelected
                          ? "border-[#C7A66B] bg-[#17334A]/80 text-[#F4F5F6]"
                          : "border-[#17334A] bg-[#0b1f31] text-[#8793A0] hover:border-[#C7A66B]/50 hover:text-[#F4F5F6]"
                      }`}
                    >
                      <span className="block text-sm font-medium">
                        {hub.name}
                      </span>
                      <span className="mt-0.5 block text-[11px] uppercase tracking-wider text-[#C7A66B]">
                        {hub.category === "priority"
                          ? "Priority Market"
                          : "Illustrative"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Hub Detail Card */}
            <div className="rounded-sm border border-[#C7A66B]/25 bg-[#17334A]/35 p-5">
              <div className="flex items-center justify-between">
                <span className="font-heading text-lg font-medium text-[#F4F5F6]">
                  {selectedHub.name}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#C7A66B]">
                  <Compass className="h-3.5 w-3.5" />
                  {selectedHub.category === "priority"
                    ? "Priority Market"
                    : "Illustrative Hub"}
                </span>
              </div>
              <p className="mt-1 text-sm text-[#8793A0]">
                {selectedHub.country}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[#F4F5F6]/75">
                {selectedHub.category === "priority"
                  ? "Core focus market for coordinated sea, air, and customs logistics solutions."
                  : "Illustrative international destination reachable through external partner coordination."}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <Link
                href="/global-network"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C7A66B] transition-colors hover:text-[#d9be8d]"
              >
                Explore Global Network
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <span className="text-[11px] text-[#8793A0]">
                * Arcs shown are illustrative partner trade visuals.
              </span>
            </div>
          </div>

          {/* 3D Interactive Globe */}
          <div className="relative h-[380px] w-full rounded-2xl border border-[#17334A] bg-gradient-to-b from-[#0d2136]/80 to-[#091827] sm:h-[480px] lg:col-span-7 lg:h-[540px]">
            <GlobeCanvas onSelectHub={setSelectedHub} />
            <div className="pointer-events-none absolute bottom-4 right-4 rounded-sm bg-[#091827]/80 px-3 py-1.5 text-[11px] text-[#8793A0] backdrop-blur-sm">
              Drag to rotate &bull; Scroll to zoom
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
