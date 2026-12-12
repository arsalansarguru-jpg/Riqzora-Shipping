"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
import gsap from "gsap";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const COMPASS_STORAGE_KEY = "riqzora_compass_seen";
const COMPASS_EVENT = "riqzora-compass-change";
export const COMPASS_EXITING_EVENT = "riqzora-compass-exiting";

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
    const params = new URLSearchParams(window.location.search);
    if (params.get("intro") === "1") return false;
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
  const exitStartedRef = useRef(false);

  const finishAndUnmount = useCallback(() => {
    document.body.style.overflow = "";
    try {
      window.sessionStorage.setItem(COMPASS_STORAGE_KEY, "true");
      window.dispatchEvent(new Event(COMPASS_EVENT));
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, []);

  const triggerExit = useCallback(
    (fast = false) => {
      if (exitStartedRef.current) return;
      exitStartedRef.current = true;

      window.dispatchEvent(new Event(COMPASS_EXITING_EVENT));

      if (!rootRef.current) {
        finishAndUnmount();
        return;
      }

      if (fast || reducedMotion) {
        gsap.to(rootRef.current, {
          opacity: 0,
          duration: 0.2,
          ease: "power2.out",
          onComplete: finishAndUnmount,
        });
        return;
      }

      const exitTl = gsap.timeline({ onComplete: finishAndUnmount });
      exitTl
        .to(
          ".compass-stage",
          {
            scale: 1.35,
            opacity: 0,
            duration: 0.65,
            ease: "power3.inOut",
          },
          0
        )
        .to(
          rootRef.current,
          {
            opacity: 0,
            duration: 0.65,
            ease: "power3.inOut",
          },
          0
        );
    },
    [finishAndUnmount, reducedMotion]
  );

  useEffect(() => {
    if (seen || !rootRef.current) {
      document.body.style.overflow = "";
      return;
    }

    exitStartedRef.current = false;
    document.body.style.overflow = "hidden";

    if (reducedMotion) {
      const timer = window.setTimeout(() => triggerExit(true), 50);
      return () => {
        window.clearTimeout(timer);
        document.body.style.overflow = "";
      };
    }

    const ctx = gsap.context(() => {
      const introTl = gsap.timeline();

      // Layer 1: Outer Azimuth Ring (-45deg -> 0deg over 1.6s)
      introTl
        .fromTo(
          ".compass-outer-ring",
          { rotation: -45, opacity: 0 },
          { rotation: 0, opacity: 1, duration: 1.6, ease: "power3.out" },
          0
        )
        // Layer 2: Middle Vernier Ring (+60deg -> 0deg counter-rotation over 1.6s)
        .fromTo(
          ".compass-vernier-ring",
          { rotation: 60, opacity: 0 },
          { rotation: 0, opacity: 1, duration: 1.6, ease: "power3.out" },
          0
        )
        // Bearing indicator locking onto 055° ENE — DUBAI
        .fromTo(
          ".compass-lubber-needle",
          { rotation: -30, opacity: 0 },
          { rotation: 55, opacity: 1, duration: 1.5, ease: "power3.inOut" },
          0.1
        )
        // Layer 3: Approved Logo emergence at 0.4s inside frosted dial
        .fromTo(
          ".compass-logo-dial",
          { scale: 0.94, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.75, ease: "power2.out" },
          0.4
        )
        .fromTo(
          ".compass-tagline",
          { y: 8, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
          0.65
        );
    }, rootRef);

    // Gate exit on BOTH 2.4s minimum hold AND fonts/page readiness (4.0s safety cap)
    let cancelled = false;
    const minHoldPromise = new Promise<void>((resolve) => {
      window.setTimeout(resolve, 2400);
    });

    const assetsReadyPromise = new Promise<void>((resolve) => {
      const fontsReady =
        typeof document !== "undefined" && document.fonts?.ready
          ? document.fonts.ready.then(() => undefined)
          : Promise.resolve();

      const windowLoaded =
        document.readyState === "complete"
          ? Promise.resolve()
          : new Promise<void>((res) => {
              window.addEventListener("load", () => res(), { once: true });
            });

      Promise.all([fontsReady, windowLoaded]).then(() => resolve());
    });

    const safetyTimeout = window.setTimeout(() => {
      if (!cancelled) triggerExit(false);
    }, 4000);

    Promise.all([minHoldPromise, assetsReadyPromise]).then(() => {
      window.clearTimeout(safetyTimeout);
      if (!cancelled) triggerExit(false);
    });

    return () => {
      cancelled = true;
      window.clearTimeout(safetyTimeout);
      ctx.revert();
      document.body.style.overflow = "";
    };
  }, [seen, reducedMotion, triggerExit]);

  if (seen) return null;

  return (
    <div
      ref={rootRef}
      role="presentation"
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-between overflow-hidden bg-[#091827] py-8 opacity-100 will-change-[opacity]"
    >
      {/* Subtle Radial Ocean Glow & Hairline Latitude/Longitude Crosshairs */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(23,51,74,0.45)_0%,transparent_65%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px border-t border-white/[0.05]" />
      <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px border-l border-white/[0.05]" />

      {/* Top Coordinate Label */}
      <p className="relative z-10 font-heading text-[11px] uppercase tracking-[0.26em] text-[#8793A0]">
        DUBAI &bull; UNITED ARAB EMIRATES
      </p>

      {/* Centerpiece 3-Layer Nautical Compass */}
      <div className="compass-stage relative z-10 flex flex-col items-center will-change-[transform,opacity]">
        <div className="relative flex h-[300px] w-[300px] items-center justify-center sm:h-[380px] sm:w-[380px]">
          {/* Layer 1: Outer Azimuth Ring (72 Ticks + Cardinals) */}
          <svg
            viewBox="0 0 380 380"
            className="compass-outer-ring absolute inset-0 h-full w-full will-change-[transform,opacity]"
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

          {/* Layer 2: Middle Vernier Ring (Counter-Rotating Dashed Gold + 055° ENE Bearing) */}
          <svg
            viewBox="0 0 380 380"
            className="compass-vernier-ring pointer-events-none absolute inset-0 h-full w-full will-change-[transform,opacity]"
          >
            <circle
              cx="190"
              cy="190"
              r="146"
              fill="none"
              stroke="#C7A66B"
              strokeOpacity="0.55"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
          </svg>

          {/* Illuminated 055° ENE Bearing Indicator Needle */}
          <div className="compass-lubber-needle pointer-events-none absolute inset-[26px] will-change-[transform,opacity]">
            <div className="mx-auto flex flex-col items-center">
              <div className="h-3.5 w-0.5 bg-[#C7A66B] shadow-[0_0_12px_rgba(199,166,107,0.85)]" />
              <span className="mt-1 rounded-sm bg-[#091827]/90 px-1.5 py-0.5 font-heading text-[8px] font-semibold tracking-[0.16em] text-[#C7A66B]">
                055&deg; ENE
              </span>
            </div>
          </div>

          {/* Layer 3: Inner Frosted Dial Holding Unmodified Approved Logo */}
          <div className="relative flex h-[200px] w-[200px] items-center justify-center rounded-full border border-[#C7A66B]/60 bg-[#17334A]/45 shadow-[0_0_50px_rgba(199,166,107,0.16)] backdrop-blur-xl sm:h-[244px] sm:w-[244px]">
            <div className="compass-logo-dial px-5 opacity-0 will-change-[transform,opacity]">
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
        <div className="compass-tagline mt-6 text-center opacity-0 will-change-[transform,opacity]">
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
        onClick={() => triggerExit(true)}
        className="fixed right-6 bottom-6 z-[101] rounded-lg px-3 py-1.5 font-heading text-[11px] font-medium uppercase tracking-[0.2em] text-[#8793A0] transition-colors hover:text-[#C7A66B]"
      >
        SKIP INTRO
      </button>
    </div>
  );
}
