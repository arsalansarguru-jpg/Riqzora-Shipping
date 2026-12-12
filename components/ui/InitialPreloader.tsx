"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
import gsap from "gsap";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const INTRO_STORAGE_KEY = "riqzora_intro_seen";
const INTRO_EVENT = "riqzora-intro-change";

function subscribeIntro(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(INTRO_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(INTRO_EVENT, callback);
  };
}

function getIntroSnapshot(): boolean {
  try {
    return window.sessionStorage.getItem(INTRO_STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

function getIntroServerSnapshot(): boolean {
  return false;
}

export function InitialPreloader() {
  const seen = useSyncExternalStore(
    subscribeIntro,
    getIntroSnapshot,
    getIntroServerSnapshot
  );
  const reducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const completeIntro = useCallback(() => {
    document.body.style.overflow = "";
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, "true");
      window.dispatchEvent(new Event(INTRO_EVENT));
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, []);

  const handleSkip = useCallback(() => {
    tlRef.current?.kill();
    if (!rootRef.current) {
      completeIntro();
      return;
    }
    gsap.to(rootRef.current, {
      opacity: 0,
      duration: 0.2,
      ease: "power2.out",
      onComplete: completeIntro,
    });
  }, [completeIntro]);

  useEffect(() => {
    if (seen || !rootRef.current) {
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
          onComplete: completeIntro,
        });
        return;
      }

      const tl = gsap.timeline({
        onComplete: completeIntro,
      });
      tlRef.current = tl;

      // Beat 1 (0.0s - 0.6s): Golden Meridian Horizon Line + Specular Pulse
      tl.fromTo(
        ".preloader-meridian",
        { scaleX: 0 },
        { scaleX: 1, duration: 0.6, ease: "power3.inOut" },
        0
      )
        .fromTo(
          ".preloader-pulse",
          { xPercent: -120, opacity: 0 },
          { xPercent: 220, opacity: 1, duration: 0.6, ease: "power2.inOut" },
          0.05
        )
        // Beat 2 (0.3s - 1.1s): Approved Logo Emergence
        .fromTo(
          ".preloader-logo",
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: "power3.out" },
          0.3
        )
        // Beat 3 (0.7s - 1.3s): Tagline & Coordinates Reveal
        .fromTo(
          ".preloader-tagline",
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: "power2.out" },
          0.7
        )
        // Beat 4 (1.35s - 1.95s): Scale-down fade + Split-Curtain Reveal
        .to(
          ".preloader-centerpiece",
          { scale: 0.97, opacity: 0, duration: 0.35, ease: "power2.in" },
          1.35
        )
        .to(
          ".preloader-curtain-top",
          { yPercent: -100, duration: 0.6, ease: "power3.inOut" },
          1.35
        )
        .to(
          ".preloader-curtain-bottom",
          { yPercent: 100, duration: 0.6, ease: "power3.inOut" },
          1.35
        );
    }, rootRef);

    return () => {
      ctx.revert();
      document.body.style.overflow = "";
    };
  }, [seen, reducedMotion, completeIntro]);

  if (seen) return null;

  return (
    <div
      ref={rootRef}
      role="presentation"
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
    >
      {/* Top Frosted Midnight Navy Curtain Half */}
      <div className="preloader-curtain-top absolute inset-x-0 top-0 h-1/2 border-b border-[#C7A66B]/30 bg-[#091827]/95 backdrop-blur-2xl" />

      {/* Bottom Frosted Midnight Navy Curtain Half */}
      <div className="preloader-curtain-bottom absolute inset-x-0 bottom-0 h-1/2 border-t border-[#C7A66B]/30 bg-[#091827]/95 backdrop-blur-2xl" />

      {/* Subtle Ambient Radial Glow & Architectural Grid */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(23,51,74,0.4)_0%,transparent_65%)]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* Centerpiece Choreography */}
      <div className="preloader-centerpiece relative z-10 flex w-full max-w-xl flex-col items-center px-6 text-center">
        {/* Beat 2: Logo Clip Mask */}
        <div className="overflow-hidden pb-5">
          <div className="preloader-logo opacity-0">
            <Image
              src="/brand/riqzora-primary.png"
              alt="Riqzora Shipping & Logistics"
              width={260}
              height={78}
              priority
              className="h-14 w-auto object-contain sm:h-16"
            />
          </div>
        </div>

        {/* Beat 1: Golden Meridian Horizon Line */}
        <div className="relative h-px w-full max-w-md overflow-hidden">
          <div className="preloader-meridian h-px w-full origin-center scale-x-0 bg-[#C7A66B]" />
          <div className="preloader-pulse absolute top-0 left-0 h-px w-24 bg-gradient-to-r from-transparent via-[#F4F5F6] to-transparent opacity-0" />
        </div>

        {/* Beat 3: Tagline & Coordinates */}
        <div className="preloader-tagline mt-5 space-y-2 opacity-0">
          <p className="font-heading text-xs font-medium uppercase tracking-[0.28em] text-[#F4F5F6]/85">
            MOVING TRADE. CONNECTING MARKETS.
          </p>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#8793A0]">
            DUBAI &bull; UAE &nbsp;&mdash;&nbsp; GLOBAL CORRIDORS
          </p>
        </div>
      </div>

      {/* Skip Control */}
      <button
        type="button"
        onClick={handleSkip}
        className="fixed right-6 bottom-6 z-[101] rounded-lg px-3 py-1.5 font-heading text-[11px] font-medium uppercase tracking-widest text-[#8793A0] transition-colors hover:text-[#C7A66B]"
      >
        SKIP
      </button>
    </div>
  );
}
