"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useScrollProgress } from "@/hooks/use-scroll-progress";
import { COMPASS_EXITING_EVENT } from "@/components/ui/CompassGimbalPreloader";

export function HeroSection() {
  const reducedMotion = useReducedMotion();
  const scrollProgress = useScrollProgress();
  const [settlingZoom, setSettlingZoom] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    const onExit = () => {
      setSettlingZoom(true);
      window.setTimeout(() => setSettlingZoom(false), 900);
    };
    window.addEventListener(COMPASS_EXITING_EVENT, onExit);
    return () => window.removeEventListener(COMPASS_EXITING_EVENT, onExit);
  }, [reducedMotion]);

  const baseScale = settlingZoom ? 1.04 : 1;
  const imageScale = reducedMotion
    ? 1
    : baseScale + Math.min(scrollProgress * 0.16, 0.09);
  const imageTranslateY = reducedMotion
    ? 0
    : Math.min(scrollProgress * 40, 22);

  return (
    <section
      id="hero"
      aria-label="Riqzora Shipping Hero"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#091827] pt-24 lg:pt-12"
    >
      {/* Full-Bleed Top-Down Bird's-Eye Aerial Maritime Photography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-transform duration-700 ease-out will-change-transform"
        style={{
          transform: `scale(${imageScale}) translate3d(0, ${imageTranslateY}px, 0)`,
        }}
      >
        <Image
          src="/images/hero-aerial.jpg"
          alt="Top-down aerial view of a container vessel sailing through deep midnight-navy ocean waters"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Mid-Plane Atmospheric Vignette + Champagne Gold & Ocean Sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_25%,rgba(199,166,107,0.09)_0%,rgba(23,51,74,0.35)_45%,rgba(9,24,39,0.75)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#091827]/75 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#091827] to-transparent"
      />

      {/* Centered Floating Glass Editorial Container */}
      <div className="relative z-10 mx-auto w-full max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="glass-surface-elevated rounded-3xl p-8 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_28px_70px_rgba(2,8,16,0.65)] lg:p-12">
          <p className="glass-pill-interactive inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#C7A66B]">
            Dubai, United Arab Emirates &bull; International Trade
          </p>

          <h1 className="mt-7 font-heading text-4xl font-semibold leading-[1.06] tracking-tight text-[#F4F5F6] sm:text-5xl lg:text-6xl">
            MOVING TRADE.
            <br />
            <span className="text-[#C7A66B]">CONNECTING MARKETS.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#F4F5F6]/90 sm:text-lg">
            Connecting businesses to global opportunities through coordinated
            shipping, freight forwarding and logistics solutions.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/request-a-quote"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C7A66B] px-8 py-4 font-heading text-xs font-semibold uppercase tracking-[0.16em] text-[#091827] transition-colors hover:bg-[#d9be8d] sm:w-auto"
            >
              Request a Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/services"
              className="glass-pill-interactive inline-flex w-full items-center justify-center rounded-xl px-8 py-4 font-heading text-xs font-semibold uppercase tracking-[0.16em] text-[#F4F5F6] sm:w-auto"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#services"
        aria-label="Scroll to Multimodal Services"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-[#C7A66B]/85 transition-colors hover:text-[#C7A66B]"
      >
        <ChevronDown className="h-6 w-6" />
      </a>
    </section>
  );
}
