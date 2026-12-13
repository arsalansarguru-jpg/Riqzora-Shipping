"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { COMPASS_EXITING_EVENT } from "@/components/ui/CompassGimbalPreloader";

const HERO_VIDEO_URL = "/videos/hero-scrub.mp4";

export function HeroSection() {
  const reducedMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [settlingZoom, setSettlingZoom] = useState(false);

  // Subtle settling zoom handoff when CompassGimbalPreloader exits
  useEffect(() => {
    if (reducedMotion) return;
    const onExit = () => {
      setSettlingZoom(true);
      window.setTimeout(() => setSettlingZoom(false), 900);
    };
    window.addEventListener(COMPASS_EXITING_EVENT, onExit);
    return () => window.removeEventListener(COMPASS_EXITING_EVENT, onExit);
  }, [reducedMotion]);

  // Scrub-pipeline: Blob fetch + deadlock-safe seek gating + rAF lerp (desktop only)
  useEffect(() => {
    if (reducedMotion || typeof window === "undefined") return;
    if (window.innerWidth < 768) return; // Mobile keeps static aerial poster

    const wrapper = wrapperRef.current;
    const video = videoRef.current;
    if (!wrapper || !video) return;

    let cancelled = false;
    let objectUrl: string | null = null;
    let onScreen = true;
    let target = 0;
    let shown = 0;
    let rafId: number | null = null;
    let lastTick = 0;
    let seekBusy = false;
    let pendingTime: number | null = null;

    const heroProgress = () => {
      const rect = wrapper.getBoundingClientRect();
      const scrollable = Math.max(1, wrapper.offsetHeight - window.innerHeight);
      const raw = -rect.top / scrollable;
      return Math.min(1, Math.max(0, raw));
    };

    const requestSeek = (t: number) => {
      if (!video.duration || Number.isNaN(video.duration)) return;
      const clamped = Math.min(video.duration - 0.01, Math.max(0, t));
      if (seekBusy) {
        pendingTime = clamped;
        return;
      }
      seekBusy = true;
      video.currentTime = clamped;
    };

    const onSeeked = () => {
      seekBusy = false;
      if (pendingTime !== null) {
        const next = pendingTime;
        pendingTime = null;
        requestSeek(next);
      }
    };

    const onSeekError = () => {
      seekBusy = false;
      pendingTime = null;
    };

    video.addEventListener("seeked", onSeeked);
    video.addEventListener("error", onSeekError);

    const tick = (now: number) => {
      if (cancelled) return;
      const dt = Math.min(100, now - (lastTick || now));
      lastTick = now;
      const k = 0.16;
      shown += (target - shown) * (1 - Math.pow(1 - k, dt / 16.667));

      if (Math.abs(target - shown) < 0.0005) {
        shown = target;
        rafId = null;
        lastTick = 0;
      } else {
        rafId = window.requestAnimationFrame(tick);
      }

      if (video.duration) {
        requestSeek(shown * video.duration);
      }
    };

    const onScroll = () => {
      target = heroProgress();
      if (rafId === null && onScreen) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        onScreen = entries[0]?.isIntersecting ?? false;
        if (onScreen && rafId === null && Math.abs(target - shown) >= 0.0005) {
          rafId = window.requestAnimationFrame(tick);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(wrapper);

    window.addEventListener("scroll", onScroll, { passive: true });

    // Fetch video as Blob after short paint yield so poster wins bandwidth race
    const ctrl = new AbortController();
    const watchdog = window.setTimeout(() => ctrl.abort(), 20000);

    const loadTimer = window.setTimeout(async () => {
      try {
        const res = await fetch(HERO_VIDEO_URL, {
          priority: "low",
          signal: ctrl.signal,
        });
        if (!res.ok || cancelled) return;
        const blob = await res.blob();
        window.clearTimeout(watchdog);
        if (cancelled) return;
        objectUrl = URL.createObjectURL(blob);
        video.src = objectUrl;
        video.load();
        video.addEventListener(
          "canplay",
          () => {
            if (cancelled) return;
            target = heroProgress();
            shown = target;
            requestSeek(shown * (video.duration || 0));
            setVideoReady(true);
          },
          { once: true }
        );
      } catch {
        window.clearTimeout(watchdog);
      }
    }, 350);

    return () => {
      cancelled = true;
      window.clearTimeout(loadTimer);
      window.clearTimeout(watchdog);
      ctrl.abort();
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      video.removeEventListener("seeked", onSeeked);
      video.removeEventListener("error", onSeekError);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [reducedMotion]);

  return (
    <section
      ref={wrapperRef}
      id="hero"
      aria-label="Riqzora Shipping Hero"
      className="relative bg-[#091827] md:h-[220vh]"
    >
      <div className="relative flex min-h-[85svh] items-center justify-center overflow-hidden pt-24 pb-12 md:sticky md:top-0 md:h-[100svh] md:pt-12 md:pb-0">
        {/* Static Aerial Poster (Always paints first & serves mobile/reduced-motion) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-transform duration-700 ease-out will-change-transform"
          style={{
            transform: `scale(${settlingZoom && !reducedMotion ? 1.04 : 1})`,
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

        {/* Scroll-Scrubbed Blob Video Layer (Desktop only, fades in over poster) */}
        <video
          ref={videoRef}
          preload="none"
          muted
          playsInline
          aria-hidden="true"
          tabIndex={-1}
          className={`pointer-events-none absolute inset-0 hidden h-full w-full object-cover transition-opacity duration-700 md:block ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
        />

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
        <div className="relative z-10 mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="glass-surface-elevated rounded-3xl p-6 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_28px_70px_rgba(2,8,16,0.65)] sm:p-8 lg:p-12">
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
              shipping, freight forwarding, and logistics services.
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
      </div>
    </section>
  );
}
