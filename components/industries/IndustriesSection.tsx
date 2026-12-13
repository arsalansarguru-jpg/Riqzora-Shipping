"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { INDUSTRIES } from "@/lib/data/industries";
import { DepthStage } from "@/components/motion/DepthStage";

export function IndustriesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndustry = INDUSTRIES[activeIndex] ?? INDUSTRIES[0];

  return (
    <DepthStage
      id="industries"
      imageSrc="/images/project-cargo.jpg"
      imageAlt="Heavy-lift industrial project cargo backdrop"
      imageOpacity={0.16}
      className="py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C7A66B]">
              Who We Serve
            </p>
            <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-[#F4F5F6] sm:text-4xl">
              BUILT FOR INTERNATIONAL TRADE &amp; INDUSTRY.
            </h2>
          </div>
          <Link
            href="/industries"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C7A66B] transition-colors hover:text-[#d9be8d]"
          >
            Explore Industries
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 45 / 55 Asymmetric Split Screen (Value+Selection first on mobile) */}
        <div className="mt-14 grid gap-10 lg:grid-cols-[45fr_55fr] lg:items-start">
          {/* Left Pane (45%): Industry Selector & Focus Details */}
          <div className="depth-front-panel glass-surface-base space-y-2.5 rounded-3xl p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_28px_70px_rgba(2,8,16,0.65)] sm:p-5">
            {INDUSTRIES.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-active={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  aria-expanded={isSelected}
                  className="glass-pill-interactive w-full rounded-2xl p-5 text-left"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C7A66B]">
                        {item.subtitle}
                      </p>
                      <h3 className="mt-1 font-heading text-lg font-semibold text-[#F4F5F6]">
                        {item.title}
                      </h3>
                    </div>
                    <span className="font-heading text-xs text-[#8793A0]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {isSelected && (
                    <div className="mt-3 border-t border-[#17334A] pt-3">
                      <p className="max-w-[58ch] text-sm leading-relaxed text-[#8793A0]">
                        {item.description}
                      </p>
                      <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
                        {item.focusAreas.map((area) => (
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
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Pane (55%): Sticky High-Resolution Industry Visual */}
          <div className="depth-front-panel lg:sticky lg:top-8">
            <div className="glass-surface-elevated rounded-3xl p-2">
              <div className="relative aspect-[16/10] min-h-[260px] w-full overflow-hidden rounded-2xl bg-[#091827] lg:aspect-[16/12]">
              {INDUSTRIES.map((item, idx) => (
                <Image
                  key={item.id}
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className={`object-cover transition-opacity duration-500 ${
                    idx === activeIndex ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091827] via-[#091827]/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C7A66B]">
                  {activeIndustry.subtitle}
                </p>
                <h3 className="mt-2 font-heading text-2xl font-semibold text-[#F4F5F6]">
                  {activeIndustry.title}
                </h3>
                <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-[#F4F5F6]/85">
                  {activeIndustry.description}
                </p>
                <div className="mt-5">
                  <Link
                    href="/request-a-quote"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#C7A66B] px-5 py-2.5 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#091827] hover:bg-[#d9be8d]"
                  >
                    Coordinate a Shipment
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DepthStage>
  );
}
