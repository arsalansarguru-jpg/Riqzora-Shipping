"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const HeroCanvas = dynamic(
  () => import("@/components/scenes/HeroCanvas").then((mod) => mod.HeroCanvas),
  {
    ssr: false,
    loading: () => (
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero-fallback.jpg')" }}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#091827]/95 via-[#091827]/75 to-[#091827]/40" />
      </div>
    ),
  }
);

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      aria-label="Riqzora Shipping Hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#091827] pt-20"
    >
      {/* Interactive 3D Maritime & Globe Environment */}
      <HeroCanvas />

      {/* Immediate, Accessible Hero Content */}
      <div
        ref={containerRef}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="max-w-2xl">
          <div className="hero-stagger inline-flex items-center gap-3 border-l-2 border-[#C7A66B] pl-3">
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C7A66B]">
              Dubai, United Arab Emirates &bull; International Trade
            </span>
          </div>

          <h1 className="hero-stagger mt-6 font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-[#F4F5F6] sm:text-5xl lg:text-6xl">
            MOVING TRADE.
            <br />
            <span className="text-[#C7A66B]">CONNECTING MARKETS.</span>
          </h1>

          <p className="hero-stagger mt-6 max-w-xl text-base leading-relaxed text-[#F4F5F6]/85 sm:text-lg">
            Shipping and logistics solutions connecting businesses across
            international markets through coordinated partner networks.
          </p>

          <div className="hero-stagger mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href="/request-a-quote"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#C7A66B] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#091827] transition-all hover:bg-[#d9be8d]"
            >
              Request a Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-sm border border-[#F4F5F6]/30 bg-[#091827]/55 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F4F5F6] backdrop-blur-sm transition-colors hover:border-[#C7A66B] hover:text-[#C7A66B]"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#global-connectivity"
        aria-label="Scroll to Global Connectivity"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-[#C7A66B]/80 transition-colors hover:text-[#C7A66B]"
      >
        <ChevronDown className="h-6 w-6 animate-bounce" />
      </a>
    </section>
  );
}
