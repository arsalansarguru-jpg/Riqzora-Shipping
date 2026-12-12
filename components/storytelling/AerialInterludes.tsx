"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

gsap.registerPlugin(ScrollTrigger);

export function AerialInterludes() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".aerial-zoom-img").forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 1.0 },
          {
            scale: 1.09,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={containerRef}
      aria-label="Maritime and Aviation Visual Interludes"
      className="border-t border-[#17334A]/60 bg-[#091827]"
    >
      <div className="grid lg:grid-cols-2">
        {/* Top-Down Container Terminal Interlude */}
        <div className="relative min-h-[380px] overflow-hidden border-b border-[#17334A]/60 sm:min-h-[460px] lg:border-r lg:border-b-0">
          <div className="aerial-zoom-img absolute inset-0 will-change-transform">
            <Image
              src="/images/terminal-aerial.jpg"
              alt="Top-down aerial view of geometric container terminal yard"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091827] via-[#091827]/45 to-[#091827]/25"
          />
          <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-10">
            <div className="glass-surface-base max-w-lg rounded-2xl p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C7A66B]">
                Port &amp; Container Coordination
              </p>
              <h3 className="mt-2 font-heading text-2xl font-semibold text-[#F4F5F6] sm:text-3xl">
                Sea Freight &amp; Container Shipping
              </h3>
              <p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-[#F4F5F6]/85">
                FCL, LCL, and specialized equipment coordinated through vetted
                maritime carrier and port partners.
              </p>
              <Link
                href="/container-shipping"
                className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C7A66B] hover:text-[#d9be8d]"
              >
                Explore Container Shipping
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Top-Down Aerial Cargo Aircraft Interlude */}
        <div className="relative min-h-[380px] overflow-hidden sm:min-h-[460px]">
          <div className="aerial-zoom-img absolute inset-0 will-change-transform">
            <Image
              src="/images/aircraft-aerial.jpg"
              alt="Top-down aerial view of cargo aircraft on airport tarmac at night"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091827] via-[#091827]/45 to-[#091827]/25"
          />
          <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-10">
            <div className="glass-surface-base max-w-lg rounded-2xl p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C7A66B]">
                Time-Critical Uplift
              </p>
              <h3 className="mt-2 font-heading text-2xl font-semibold text-[#F4F5F6] sm:text-3xl">
                Air Freight &amp; Multimodal Forwarding
              </h3>
              <p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-[#F4F5F6]/85">
                Priority and consolidated air cargo movements arranged through
                established international aviation partners.
              </p>
              <Link
                href="/air-freight"
                className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C7A66B] hover:text-[#d9be8d]"
              >
                Explore Air Freight
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
