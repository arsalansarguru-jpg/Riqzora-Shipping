"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/data/services";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { DepthStage } from "@/components/motion/DepthStage";

const SERVICE_PREVIEW_IMAGES: Record<string, string> = {
  "sea-freight": "/images/hero-vessel.jpg",
  "freight-forwarding": "/images/port-environment.jpg",
  "air-freight": "/images/air-freight.jpg",
  "import-export": "/images/globe-network.jpg",
  "ship-chartering": "/images/ocean-horizon.jpg",
  "container-shipping": "/images/port-environment.jpg",
  "customs-clearance": "/images/port-environment.jpg",
  warehousing: "/images/warehousing.jpg",
  "project-cargo": "/images/project-cargo.jpg",
};

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  const activeService = SERVICES[activeIndex] ?? SERVICES[0];

  return (
    <DepthStage
      id="services"
      imageSrc="/images/port-environment.jpg"
      imageAlt="Deep-water container port terminal backdrop"
      imageOpacity={0.16}
      className="py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C7A66B]">
              Multimodal Capabilities
            </p>
            <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-[#F4F5F6] sm:text-4xl">
              NINE COORDINATED SHIPPING &amp; LOGISTICS SERVICES.
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C7A66B] transition-colors hover:text-[#d9be8d]"
          >
            Explore All Services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 45 / 55 Asymmetric Split Screen */}
        <div className="mt-14 grid gap-10 lg:grid-cols-[45fr_55fr] lg:items-start">
          {/* Left Pane (45%): Interactive Index of All 9 Services */}
          <div className="depth-front-panel glass-surface-base space-y-2 rounded-3xl p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_28px_70px_rgba(2,8,16,0.65)] sm:p-5">
            {SERVICES.map((service, idx) => {
              const isActive = idx === activeIndex;
              const num = String(idx + 1).padStart(2, "0");

              return (
                <div
                  key={service.slug}
                  data-active={isActive}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  className="glass-pill-interactive group rounded-2xl"
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-expanded={isActive}
                    className="flex w-full items-start gap-4 px-4 py-4 text-left"
                  >
                    <span
                      className={`mt-1 font-heading text-xs font-semibold tracking-widest ${
                        isActive ? "text-[#C7A66B]" : "text-[#8793A0]"
                      }`}
                    >
                      {num}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <h3
                          className={`font-heading text-lg font-semibold transition-colors ${
                            isActive
                              ? "text-[#F4F5F6]"
                              : "text-[#F4F5F6]/85 group-hover:text-[#F4F5F6]"
                          }`}
                        >
                          {service.title}
                        </h3>
                        <span
                          className={`h-px w-6 transition-all ${
                            isActive
                              ? "bg-[#C7A66B]"
                              : "bg-[#17334A] group-hover:bg-[#C7A66B]/50"
                          }`}
                        />
                      </div>
                      <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-[#8793A0]">
                        {service.summary}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-5">
                        <Link
                          href={`/${service.slug}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#C7A66B] hover:text-[#d9be8d]"
                        >
                          View Service
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                        <Link
                          href={`/request-a-quote?service=${encodeURIComponent(
                            service.title
                          )}`}
                          className="text-xs font-medium uppercase tracking-[0.14em] text-[#F4F5F6]/70 hover:text-[#F4F5F6]"
                        >
                          Request Quote
                        </Link>
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Right Pane (55%): Sticky Full-Bleed Photorealistic Stage */}
          <div className="depth-front-panel lg:sticky lg:top-8">
            <div className="relative min-h-[360px] w-full overflow-hidden rounded-3xl border border-white/15 bg-[#091827] shadow-[0_24px_60px_rgba(3,10,18,0.65)] sm:min-h-[520px]">
              {/* Cross-Fading Service Photography */}
              {SERVICES.map((service, idx) => {
                const isCurrent = idx === activeIndex;
                const imgSrc =
                  SERVICE_PREVIEW_IMAGES[service.slug] ?? service.image;

                return (
                  <Image
                    key={service.slug}
                    src={imgSrc}
                    alt={`${service.title} at Riqzora Shipping`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className={`object-cover transition-all duration-500 ease-out ${
                      isCurrent
                        ? "scale-100 opacity-100"
                        : reducedMotion
                          ? "opacity-0"
                          : "scale-105 opacity-0"
                    }`}
                  />
                );
              })}

              {/* Smooth Directional Gradient Vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091827] via-[#091827]/60 to-[#091827]/20"
              />

              {/* Top Glass HUD Header */}
              <div className="relative z-10 flex items-center justify-between border-b border-white/10 bg-[#091827]/45 px-6 py-4 backdrop-blur-md sm:px-8">
                <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-[#C7A66B]">
                  Capability {String(activeIndex + 1).padStart(2, "0")} / 09
                </span>
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#F4F5F6]/80">
                  Multimodal Coordination Stage
                </span>
              </div>

              {/* Bottom Editorial Overlay */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-8">
                <h3 className="font-heading text-2xl font-semibold text-[#F4F5F6] sm:text-3xl">
                  {activeService.title}
                </h3>
                <p className="mt-2.5 max-w-[56ch] text-sm leading-relaxed text-[#F4F5F6]/85">
                  {activeService.intro}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={`/${activeService.slug}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#C7A66B] px-5 py-3 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#091827] transition-colors hover:bg-[#d9be8d]"
                  >
                    Learn More
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={`/request-a-quote?service=${encodeURIComponent(
                      activeService.title
                    )}`}
                    className="inline-flex items-center rounded-xl border border-white/20 bg-white/10 px-5 py-3 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F5F6] backdrop-blur-md transition-colors hover:border-[#C7A66B]/60 hover:bg-white/15"
                  >
                    Request a Quote
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DepthStage>
  );
}
