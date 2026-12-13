"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

gsap.registerPlugin(ScrollTrigger);

const WAYPOINTS = [
  { id: "hero", label: "01" },
  { id: "services", label: "02" },
  { id: "how-riqzora-works", label: "03" },
  { id: "global-connectivity", label: "04" },
  { id: "industries", label: "05" },
  { id: "contact-conversion", label: "06" },
] as const;

export function MeridianScrollSpine() {
  const spineRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const mobileProgressRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      if (progressRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "#main-content",
              start: "top top",
              end: "bottom bottom",
              scrub: 0.5,
            },
          }
        );
      }

      if (mobileProgressRef.current) {
        gsap.fromTo(
          mobileProgressRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "#main-content",
              start: "top top",
              end: "bottom bottom",
              scrub: 0.5,
            },
          }
        );
      }

      WAYPOINTS.forEach((wp, idx) => {
        const target = document.getElementById(wp.id);
        if (!target) return;

        ScrollTrigger.create({
          trigger: target,
          start: "top center",
          end: "bottom center",
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });
    }, spineRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <>
      {/* Mobile Horizontal Golden Meridian Progress Bar (< lg) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-[82px] right-6 left-6 z-40 h-[2px] overflow-hidden rounded-full bg-white/10 lg:hidden"
      >
        <div
          ref={mobileProgressRef}
          className="h-full w-full origin-left scale-x-0 bg-[#C7A66B] will-change-transform"
        />
      </div>

      {/* Desktop Vertical Golden Meridian Spine (lg+) */}
      <div
        ref={spineRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-14 bottom-14 left-[104px] z-20 hidden flex-col items-center justify-between lg:flex"
      >
      {/* Thin Vertical Track */}
      <div className="absolute inset-y-2 left-1/2 w-[1px] -translate-x-1/2 bg-white/[0.07]">
        {/* Champagne Gold Progress Line */}
        <div
          ref={progressRef}
          className="h-full w-full origin-top scale-y-0 bg-gradient-to-b from-[#C7A66B] via-[#C7A66B]/85 to-[#C7A66B]/50 will-change-transform"
        />
      </div>

      {/* 6 Coordinate Waypoint Dots */}
      {WAYPOINTS.map((wp, idx) => {
        const isActive = idx <= activeIndex;
        const isCurrent = idx === activeIndex;

        return (
          <div key={wp.id} className="relative z-10 flex items-center gap-2">
            <span
              className={`h-2 w-2 rounded-full border transition-all duration-300 ${
                isCurrent
                  ? "scale-125 border-[#C7A66B] bg-[#C7A66B] shadow-[0_0_12px_rgba(199,166,107,0.85)]"
                  : isActive
                    ? "border-[#C7A66B]/80 bg-[#C7A66B]/60"
                    : "border-white/20 bg-[#091827]"
              }`}
            />
            <span
              className={`font-heading text-[9px] tracking-[0.18em] transition-opacity duration-300 ${
                isCurrent
                  ? "text-[#C7A66B] opacity-100"
                  : "text-[#8793A0] opacity-40"
              }`}
            >
              {wp.label}
            </span>
          </div>
        );
      })}
      </div>
    </>
  );
}
