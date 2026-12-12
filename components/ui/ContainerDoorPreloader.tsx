"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
import gsap from "gsap";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const DOORS_STORAGE_KEY = "riqzora_doors_opened";
const DOORS_EVENT = "riqzora-doors-change";

function subscribeDoors(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(DOORS_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(DOORS_EVENT, callback);
  };
}

function getDoorsSnapshot(): boolean {
  try {
    return window.sessionStorage.getItem(DOORS_STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

function getDoorsServerSnapshot(): boolean {
  return false;
}

const STEEL_RIBBING_STYLE = {
  backgroundImage:
    "repeating-linear-gradient(90deg, rgba(23, 51, 74, 0.2) 0px, rgba(23, 51, 74, 0.2) 2px, transparent 2px, transparent 28px)",
};

export function ContainerDoorPreloader() {
  const opened = useSyncExternalStore(
    subscribeDoors,
    getDoorsSnapshot,
    getDoorsServerSnapshot
  );
  const reducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const completeReveal = useCallback(() => {
    document.body.style.overflow = "";
    try {
      window.sessionStorage.setItem(DOORS_STORAGE_KEY, "true");
      window.dispatchEvent(new Event(DOORS_EVENT));
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, []);

  const handleSkip = useCallback(() => {
    tlRef.current?.kill();
    if (!rootRef.current) {
      completeReveal();
      return;
    }
    gsap.to(rootRef.current, {
      opacity: 0,
      duration: 0.2,
      ease: "power2.out",
      onComplete: completeReveal,
    });
  }, [completeReveal]);

  useEffect(() => {
    if (opened || !rootRef.current) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.to(rootRef.current, {
          opacity: 0,
          duration: 0.2,
          delay: 0.05,
          ease: "power1.out",
          onComplete: completeReveal,
        });
        return;
      }

      const tl = gsap.timeline({
        onComplete: completeReveal,
      });
      tlRef.current = tl;

      // Beat 1 (0.0s - 0.75s): Center Seal Locking-Bar & Approved Logo Illumination
      tl.fromTo(
        ".door-locking-bar",
        { scaleY: 0 },
        { scaleY: 1, duration: 0.7, ease: "power3.inOut" },
        0
      )
        .fromTo(
          ".door-emblem-plate",
          { opacity: 0, scale: 0.96 },
          { opacity: 1, scale: 1, duration: 0.65, ease: "power2.out" },
          0.1
        )
        // Beat 2 (0.75s - 1.25s): Twist-Lock Unlatching (90deg mechanical rotation)
        .to(
          ".twist-lock-cam",
          { rotation: 90, duration: 0.5, ease: "power3.inOut" },
          0.75
        )
        // Beat 3 (1.25s - 2.10s): Emblem Dissolve & Heavy Dual-Door Parting Reveal
        .to(
          ".door-emblem-plate",
          { scale: 0.95, opacity: 0, duration: 0.35, ease: "power2.in" },
          1.25
        )
        .to(
          ".door-locking-bar, .twist-lock-cam",
          { opacity: 0, duration: 0.25, ease: "power2.in" },
          1.25
        )
        .to(
          ".container-door-left",
          { xPercent: -100, duration: 0.85, ease: "power4.inOut" },
          1.25
        )
        .to(
          ".container-door-right",
          { xPercent: 100, duration: 0.85, ease: "power4.inOut" },
          1.25
        );
    }, rootRef);

    return () => {
      ctx.revert();
      document.body.style.overflow = "";
    };
  }, [opened, reducedMotion, completeReveal]);

  if (opened) return null;

  return (
    <div
      ref={rootRef}
      role="presentation"
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex overflow-hidden"
    >
      {/* Left Architectural Container Door */}
      <div
        style={STEEL_RIBBING_STYLE}
        className="container-door-left relative h-full w-1/2 border-r border-[#C7A66B]/30 bg-[#091827]"
      >
        {/* Top-Left & Bottom-Left ISO Corner Castings */}
        <div className="pointer-events-none absolute top-5 left-5 h-7 w-7 border-t-2 border-l-2 border-[#C7A66B]/25" />
        <div className="pointer-events-none absolute bottom-5 left-5 h-7 w-7 border-b-2 border-l-2 border-[#C7A66B]/25" />
        <p className="pointer-events-none absolute top-6 left-14 hidden font-heading text-[10px] tracking-[0.24em] text-[#8793A0]/70 uppercase sm:block">
          DUBAI &bull; UAE
        </p>
      </div>

      {/* Right Architectural Container Door */}
      <div
        style={STEEL_RIBBING_STYLE}
        className="container-door-right relative h-full w-1/2 bg-[#091827]"
      >
        {/* Top-Right & Bottom-Right ISO Corner Castings */}
        <div className="pointer-events-none absolute top-5 right-5 h-7 w-7 border-t-2 border-r-2 border-[#C7A66B]/25" />
        <div className="pointer-events-none absolute right-5 bottom-5 h-7 w-7 border-r-2 border-b-2 border-[#C7A66B]/25" />
        <p className="pointer-events-none absolute top-6 right-14 hidden font-heading text-[10px] tracking-[0.24em] text-[#8793A0]/70 uppercase sm:block">
          GLOBAL FREIGHT COORDINATION
        </p>
      </div>

      {/* Center Vertical Locking Bar & Twist-Lock Cams */}
      <div className="pointer-events-none absolute inset-y-0 left-1/2 z-10 -translate-x-1/2">
        <div className="door-locking-bar h-full w-px origin-center scale-y-0 bg-[#C7A66B]" />

        {/* Top Twist-Lock Cam Indicator */}
        <div className="twist-lock-cam absolute top-14 left-1/2 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-sm border border-[#C7A66B] bg-[#091827]">
          <div className="h-3.5 w-1 rounded-full bg-[#C7A66B]" />
        </div>

        {/* Bottom Twist-Lock Cam Indicator */}
        <div className="twist-lock-cam absolute bottom-14 left-1/2 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-sm border border-[#C7A66B] bg-[#091827]">
          <div className="h-3.5 w-1 rounded-full bg-[#C7A66B]" />
        </div>
      </div>

      {/* Center Frosted-Glass Emblem Plate */}
      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-4">
        <div className="door-emblem-plate flex flex-col items-center rounded-2xl border border-[#C7A66B]/40 bg-[#091827]/85 px-8 py-6 text-center opacity-0 shadow-[0_24px_60px_rgba(0,0,0,0.75)] backdrop-blur-xl">
          <Image
            src="/brand/riqzora-primary.png"
            alt="Riqzora Shipping & Logistics"
            width={240}
            height={72}
            priority
            className="h-12 w-auto object-contain sm:h-14"
          />
          <p className="mt-4 font-heading text-[11px] font-medium uppercase tracking-[0.26em] text-[#F4F5F6]/85">
            MOVING TRADE. CONNECTING MARKETS.
          </p>
        </div>
      </div>

      {/* Subtle Skip Intro Control */}
      <button
        type="button"
        onClick={handleSkip}
        className="fixed right-6 bottom-6 z-[101] rounded-lg px-3 py-1.5 font-heading text-[11px] font-medium uppercase tracking-[0.2em] text-[#8793A0] transition-colors hover:text-[#C7A66B]"
      >
        SKIP INTRO
      </button>
    </div>
  );
}
