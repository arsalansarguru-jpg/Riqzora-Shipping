"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/data/services";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

gsap.registerPlugin(ScrollTrigger);

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  const activeService = SERVICES[activeIndex] ?? SERVICES[0];

  // Scroll-scrubbed reach-stacker / multimodal transit choreography
  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !svgRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
          end: "bottom 40%",
          scrub: 0.8,
        },
      });

      tl.to(".svg-boom-arm", { rotation: -12, transformOrigin: "82% 72%", ease: "none" }, 0)
        .to(".svg-lifted-container", { y: -28, x: -18, ease: "none" }, 0)
        .to(".svg-transit-vessel", { x: 42, ease: "none" }, 0)
        .to(".svg-air-corridor", { strokeDashoffset: 0, ease: "none" }, 0);
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Smooth highlight shift when activeIndex changes via hover or click
  useEffect(() => {
    if (reducedMotion || !svgRef.current) return;
    gsap.to(".svg-active-beacon", {
      cx: 120 + (activeIndex % 5) * 85,
      duration: 0.45,
      ease: "power2.out",
    });
  }, [activeIndex, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative overflow-x-clip border-t border-[#C7A66B]/20 bg-[#0b1c2d] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C7A66B]">
              Multimodal Capabilities
            </p>
            <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-[#F4F5F6] sm:text-4xl">
              NINE COORDINATED SHIPPING &amp; LOGISTICS SOLUTIONS.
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
          <div className="divide-y divide-[#17334A] border-y border-[#17334A]">
            {SERVICES.map((service, idx) => {
              const isActive = idx === activeIndex;
              const num = String(idx + 1).padStart(2, "0");

              return (
                <div
                  key={service.slug}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  className={`group transition-colors ${
                    isActive ? "bg-[#17334A]/45" : "hover:bg-[#17334A]/20"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-expanded={isActive}
                    className="flex w-full items-start gap-4 px-4 py-5 text-left"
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

          {/* Right Pane (55%): Sticky Precision Vector Multimodal & Reach-Stacker Stage */}
          <div className="lg:sticky lg:top-28">
            <div className="relative overflow-hidden rounded-sm border border-[#C7A66B]/25 bg-[#091827] p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-[#17334A] pb-4">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C7A66B]">
                  Capability {String(activeIndex + 1).padStart(2, "0")} / 09
                </span>
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#F4F5F6]/65">
                  Multimodal Coordination Stage
                </span>
              </div>

              {/* Precision Brand-Palette Vector Illustration */}
              <div className="my-6">
                <svg
                  ref={svgRef}
                  viewBox="0 0 640 360"
                  className="h-auto w-full"
                  role="img"
                  aria-label="Precision multimodal container handling and transit schematic"
                >
                  {/* Background architectural grid */}
                  <defs>
                    <pattern
                      id="riqzora-grid"
                      width="32"
                      height="32"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 32 0 L 0 0 0 32"
                        fill="none"
                        stroke="#17334A"
                        strokeWidth="0.8"
                      />
                    </pattern>
                  </defs>
                  <rect width="640" height="360" fill="url(#riqzora-grid)" opacity="0.65" />

                  {/* Air Corridor Arc */}
                  <path
                    className="svg-air-corridor"
                    d="M 50 110 Q 320 20 590 95"
                    fill="none"
                    stroke="#C7A66B"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                    strokeDashoffset="120"
                    opacity="0.7"
                  />

                  {/* Horizon / Quay Line */}
                  <line
                    x1="24"
                    y1="286"
                    x2="616"
                    y2="286"
                    stroke="#C7A66B"
                    strokeWidth="1.2"
                    opacity="0.55"
                  />

                  {/* Stacked Container Bay */}
                  <g>
                    <rect x="64" y="244" width="76" height="40" fill="#17334A" stroke="#C7A66B" strokeWidth="1" />
                    <rect x="146" y="244" width="76" height="40" fill="#091827" stroke="#F4F5F6" strokeOpacity="0.45" strokeWidth="1" />
                    <rect x="64" y="198" width="76" height="40" fill="#091827" stroke="#C7A66B" strokeOpacity="0.7" strokeWidth="1" />
                    <rect x="146" y="198" width="76" height="40" fill="#17334A" stroke="#F4F5F6" strokeOpacity="0.35" strokeWidth="1" />
                  </g>

                  {/* Lifted Container */}
                  <g className="svg-lifted-container">
                    <rect
                      x="252"
                      y="174"
                      width="88"
                      height="42"
                      fill="#C7A66B"
                      fillOpacity="0.18"
                      stroke="#C7A66B"
                      strokeWidth="1.6"
                    />
                    <line x1="274" y1="174" x2="274" y2="216" stroke="#C7A66B" strokeOpacity="0.45" />
                    <line x1="296" y1="174" x2="296" y2="216" stroke="#C7A66B" strokeOpacity="0.45" />
                    <line x1="318" y1="174" x2="318" y2="216" stroke="#C7A66B" strokeOpacity="0.45" />
                    {/* Spreader cables */}
                    <line x1="268" y1="150" x2="268" y2="174" stroke="#F4F5F6" strokeWidth="1.2" />
                    <line x1="324" y1="150" x2="324" y2="174" stroke="#F4F5F6" strokeWidth="1.2" />
                    <rect x="260" y="144" width="72" height="6" fill="#F4F5F6" />
                  </g>

                  {/* Reach-Stacker Chassis & Telescopic Boom */}
                  <g>
                    <g className="svg-boom-arm">
                      <line
                        x1="468"
                        y1="242"
                        x2="296"
                        y2="146"
                        stroke="#C7A66B"
                        strokeWidth="6"
                        strokeLinecap="round"
                      />
                      <line
                        x1="468"
                        y1="242"
                        x2="296"
                        y2="146"
                        stroke="#F4F5F6"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </g>
                    {/* Chassis */}
                    <rect x="424" y="236" width="96" height="34" rx="3" fill="#17334A" stroke="#F4F5F6" strokeOpacity="0.4" />
                    {/* Operator Cab */}
                    <rect x="438" y="208" width="34" height="28" rx="2" fill="#091827" stroke="#C7A66B" strokeWidth="1.2" />
                    {/* Wheels */}
                    <circle cx="446" cy="276" r="12" fill="#091827" stroke="#C7A66B" strokeWidth="2" />
                    <circle cx="502" cy="276" r="12" fill="#091827" stroke="#C7A66B" strokeWidth="2" />
                  </g>

                  {/* Transit Vessel Silhouette */}
                  <g className="svg-transit-vessel">
                    <path
                      d="M 410 318 L 570 318 L 592 302 L 424 302 Z"
                      fill="#17334A"
                      stroke="#C7A66B"
                      strokeWidth="1.2"
                    />
                    <rect x="444" y="290" width="26" height="12" fill="#C7A66B" fillOpacity="0.8" />
                    <rect x="474" y="290" width="26" height="12" fill="#F4F5F6" fillOpacity="0.7" />
                    <rect x="520" y="282" width="18" height="20" fill="#F4F5F6" fillOpacity="0.9" />
                  </g>

                  {/* Active Service Beacon */}
                  <circle
                    className="svg-active-beacon"
                    cx="120"
                    cy="286"
                    r="5"
                    fill="#C7A66B"
                  />
                </svg>
              </div>

              <div className="border-t border-[#17334A] pt-5">
                <h3 className="font-heading text-2xl font-semibold text-[#F4F5F6]">
                  {activeService.title}
                </h3>
                <p className="mt-2 max-w-[56ch] text-sm leading-relaxed text-[#F4F5F6]/85">
                  {activeService.intro}
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href={`/${activeService.slug}`}
                    className="inline-flex items-center gap-2 rounded-sm bg-[#C7A66B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#091827] hover:bg-[#d9be8d]"
                  >
                    Learn More
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={`/request-a-quote?service=${encodeURIComponent(
                      activeService.title
                    )}`}
                    className="inline-flex items-center rounded-sm border border-[#F4F5F6]/30 bg-[#091827]/70 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F5F6] hover:border-[#C7A66B]"
                  >
                    Request a Quote
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
