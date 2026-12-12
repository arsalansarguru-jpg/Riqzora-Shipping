"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
import gsap from "gsap";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const COMPASS_STORAGE_KEY = "riqzora_compass_seen";
const COMPASS_EVENT = "riqzora-compass-change";

function subscribeCompass(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(COMPASS_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(COMPASS_EVENT, callback);
  };
}

function getCompassSnapshot(): boolean {
  try {
    return window.sessionStorage.getItem(COMPASS_STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

function getCompassServerSnapshot(): boolean {
  return false;
}

const TICK_INDICES = Array.from({ length: 72 }, (_, i) => i);

export function CompassGimbalPreloader() {
  const seen = useSyncExternalStore(
    subscribeCompass,
    getCompassSnapshot,
    getCompassServerSnapshot
  );
  const reducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const completeIntro = useCallback(() => {
    document.body.style.overflow = "";
    try {
      window.sessionStorage.setItem(COMPASS_STORAGE_KEY, "true");
      window.dispatchEvent(new Event(COMPASS_EVENT));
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

      // Beat 1 (0.0s - 0.85s): Outer Degree Ring + Counter-Rotating Gimbal & 055 ENE Bearing Sweep
      tl.fromTo(
        ".compass-outer-ring",
        { rotation: -35, opacity: 0 },
        { rotation: 0, opacity: 1, duration: 0.85, ease: "power3.out" },
        0
      )
        .fromTo(
          ".compass-inner-gimbal",
          { rotation: 25, opacity: 0 },
          { rotation: 0, opacity: 1, duration: 0.85, ease: "power3.out" },
          0.05
        )
        .fromTo(
          ".compass-lubber-needle",
          { rotation: -40 },
          { rotation: 55, duration: 0.85, ease: "power3.inOut" },
          0.1
        )
        // Beat 2 (0.45s - 1.25s): Approved Logo & Tagline Emergence
        .fromTo(
          ".compass-logo-dial",
          { scale: 0.92, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.75, ease: "power2.out" },
          0.45
        )
        .fromTo(
          ".compass-tagline",
          { y: 8, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: "power2.out" },
          0.7
        )
        // Beat 3 (1.35s - 2.10s): Optical Iris Expansion Reveal
        .to(
          ".compass-stage",
          { scale: 2.8, opacity: 0, duration: 0.75, ease: "power3.inOut" },
          1.35
        )
        .to(
          rootRef.current,
          { opacity: 0, duration: 0.65, ease: "power3.inOut" },
          1.45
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
      className="fixed inset-0 z-[100] flex flex-col items-center justify-between overflow-hidden bg-[#091827] py-8"
    >
      {/* Subtle Radial Ocean Glow & Hairline Latitude/Longitude Crosshairs */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(23,51,74,0.45)_0%,transparent_65%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px border-t border-white/[0.05]" />
      <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px border-l border-white/[0.05]" />

      {/* Top Coordinate Label */}
      <p className="relative z-10 font-heading text-[11px] uppercase tracking-[0.26em] text-[#8793A0]">
        DUBAI &bull; UNITED ARAB EMIRATES
      </p>

      {/* Centerpiece Multi-Ring Nautical Compass */}
      <div className="compass-stage relative z-10 flex flex-col items-center">
        <div className="relative flex h-[300px] w-[300px] items-center justify-center sm:h-[380px] sm:w-[380px]">
          {/* Outer Degree Ring (72 Ticks + Cardinals + Degree Numerals) */}
          <svg
            viewBox="0 0 380 380"
            className="compass-outer-ring absolute inset-0 h-full w-full opacity-0"
          >
            <circle
              cx="190"
              cy="190"
              r="182"
              fill="none"
              stroke="#C7A66B"
              strokeOpacity="0.45"
              strokeWidth="1"
            />
            <circle
              cx="190"
              cy="190"
              r="164"
              fill="none"
              stroke="#C7A66B"
              strokeOpacity="0.2"
              strokeWidth="1"
            />

            {TICK_INDICES.map((i) => {
              const angle = i * 5;
              const isMajor = i % 18 === 0;
              const isMedium = i % 6 === 0 && !isMajor;
              const r1 = 182;
              const r2 = isMajor ? 168 : isMedium ? 173 : 177;
              return (
                <line
                  key={i}
                  x1="190"
                  y1={190 - r1}
                  x2="190"
                  y2={190 - r2}
                  stroke="#C7A66B"
                  strokeOpacity={isMajor ? 0.9 : isMedium ? 0.55 : 0.3}
                  strokeWidth={isMajor ? 1.5 : 1}
                  transform={`rotate(${angle} 190 190)`}
                />
              );
            })}

            {/* Cardinal & Degree Numerals */}
            <text
              x="190"
              y="34"
              textAnchor="middle"
              fill="#C7A66B"
              fontSize="11"
              fontWeight="600"
              letterSpacing="0.16em"
            >
              N &bull; 000&deg;
            </text>
            <text
              x="348"
              y="194"
              textAnchor="middle"
              fill="#8793A0"
              fontSize="10"
              letterSpacing="0.12em"
            >
              E &bull; 090&deg;
            </text>
            <text
              x="190"
              y="354"
              textAnchor="middle"
              fill="#8793A0"
              fontSize="10"
              letterSpacing="0.12em"
            >
              S &bull; 180&deg;
            </text>
            <text
              x="32"
              y="194"
              textAnchor="middle"
              fill="#8793A0"
              fontSize="10"
              letterSpacing="0.12em"
            >
              W &bull; 270&deg;
            </text>
          </svg>

          {/* Inner Counter-Rotating Frosted-Glass Gimbal Ring */}
          <div className="compass-inner-gimbal relative flex h-[210px] w-[210px] items-center justify-center rounded-full border border-[#C7A66B]/70 bg-[#17334A]/35 opacity-0 shadow-[0_0_50px_rgba(199,166,107,0.16)] backdrop-blur-xl sm:h-[260px] sm:w-[260px]">
            {/* Lubber-Line Pointer Needle Sweeping to 055° ENE */}
            <div className="compass-lubber-needle pointer-events-none absolute inset-0">
              <div className="mx-auto mt-1.5 h-4 w-0.5 bg-[#C7A66B] shadow-[0_0_12px_rgba(199,166,107,0.85)]" />
              <div className="mx-auto -mt-0.5 h-2 w-2 rotate-45 bg-[#C7A66B]" />
            </div>

            {/* Approved Logo Emergence Inside Compass Dial */}
            <div className="compass-logo-dial px-5 opacity-0">
              <Image
                src="/brand/riqzora-primary.png"
                alt="Riqzora Shipping & Logistics"
                width={200}
                height={60}
                priority
                className="h-11 w-auto object-contain sm:h-13"
              />
            </div>
          </div>
        </div>

        {/* Tagline Below Compass Rim */}
        <div className="compass-tagline mt-6 text-center opacity-0">
          <p className="font-heading text-xs font-medium uppercase tracking-[0.26em] text-[#F4F5F6]/85">
            MOVING TRADE. CONNECTING MARKETS.
          </p>
        </div>
      </div>

      {/* Bottom Coordinate Label */}
      <p className="relative z-10 font-heading text-[11px] uppercase tracking-[0.26em] text-[#8793A0]">
        UAE &bull; INDIA &bull; GLOBAL CORRIDORS
      </p>

      {/* Skip Intro Control */}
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
