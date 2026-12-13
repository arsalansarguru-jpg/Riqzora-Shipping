"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Globe,
  Mail,
  MapPin,
} from "lucide-react";
import { BRAND } from "@/lib/data/brand";
import { SERVICES } from "@/lib/data/services";
import { INDUSTRIES } from "@/lib/data/industries";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { COMPASS_EXITING_EVENT } from "@/components/ui/CompassGimbalPreloader";

gsap.registerPlugin(ScrollTrigger);

const JOURNEY_VIDEO_URL = "/videos/journey-scrub.mp4";
const JOURNEY_POSTER_URL = "/images/journey-poster.jpg";

const MARKET_FOCUSES = [
  {
    id: "uae",
    label: "United Arab Emirates",
    detail:
      "Dubai headquarters coordinating sea freight, container shipping, air cargo, and customs brokerage across UAE trade gateways.",
  },
  {
    id: "india",
    label: "India",
    detail:
      "Bilateral cargo coordination connecting major Indian maritime and air hubs with UAE and international markets.",
  },
  {
    id: "international",
    label: "International Markets",
    detail:
      "Cross-border shipments extending globally on a requirement-by-requirement basis through external partner networks (illustrative reach).",
  },
] as const;

const COLLECTION_SLUGS = new Set([
  "warehousing",
  "freight-forwarding",
  "import-export",
  "customs-clearance",
]);

const LOADING_SLUGS = new Set([
  "container-shipping",
  "sea-freight",
  "ship-chartering",
  "project-cargo",
  "air-freight",
]);

export function ParallaxJourney() {
  const reducedMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [progress, setProgress] = useState(0);
  const [videoReady, setVideoReady] = useState(false);
  const [activeMarketId, setActiveMarketId] = useState<string>("uae");
  const [settlingZoom, setSettlingZoom] = useState(false);

  const activeMarket =
    MARKET_FOCUSES.find((m) => m.id === activeMarketId) ?? MARKET_FOCUSES[0];

  const collectionServices = SERVICES.filter((s) =>
    COLLECTION_SLUGS.has(s.slug)
  );
  const loadingServices = SERVICES.filter((s) => LOADING_SLUGS.has(s.slug));

  useEffect(() => {
    if (reducedMotion) return;
    const onExit = () => {
      setSettlingZoom(true);
      window.setTimeout(() => setSettlingZoom(false), 900);
    };
    window.addEventListener(COMPASS_EXITING_EVENT, onExit);
    return () => window.removeEventListener(COMPASS_EXITING_EVENT, onExit);
  }, [reducedMotion]);

  // Smooth GSAP chapter entrance flow synced to scroll
  useEffect(() => {
    if (reducedMotion || !wrapperRef.current) return;

    const ctx = gsap.context(() => {
      const chapters = gsap.utils.toArray<HTMLElement>(".journey-chapter-card");
      chapters.forEach((card, index) => {
        if (index === 0) return; // Hero chapter is immediately visible at top
        gsap.fromTo(
          card,
          { y: 32, opacity: 0.25 },
          {
            y: 0,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              end: "top 45%",
              scrub: 0.5,
            },
          }
        );
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Full-bleed Blob scrub pipeline for both desktop and mobile
  useEffect(() => {
    if (typeof window === "undefined") return;
    const container = wrapperRef.current;
    const video = videoRef.current;
    if (!container) return;

    let cancelled = false;
    let objectUrl: string | null = null;
    let onScreen = true;
    let target = 0;
    let shown = 0;
    let rafId: number | null = null;
    let lastTick = 0;
    let seekBusy = false;
    let pendingTime: number | null = null;
    let lastReportedProgress = -1;

    const computeProgress = () => {
      const rect = container.getBoundingClientRect();
      const scrollable = Math.max(1, container.offsetHeight - window.innerHeight);
      return Math.min(1, Math.max(0, -rect.top / scrollable));
    };

    const requestSeek = (t: number) => {
      if (!video || !video.duration || Number.isNaN(video.duration)) return;
      const clamped = Math.min(video.duration - 0.02, Math.max(0, t));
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

    if (video) {
      video.addEventListener("seeked", onSeeked);
      video.addEventListener("error", onSeekError);
    }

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

      if (Math.abs(shown - lastReportedProgress) > 0.005) {
        lastReportedProgress = shown;
        setProgress(shown);
      }

      if (!reducedMotion && video?.duration) {
        requestSeek(shown * video.duration);
      }
    };

    const onScroll = () => {
      target = computeProgress();
      if (reducedMotion) {
        setProgress(target);
        return;
      }
      if (rafId === null && onScreen) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        onScreen = entries[0]?.isIntersecting ?? false;
        if (
          onScreen &&
          !reducedMotion &&
          rafId === null &&
          Math.abs(target - shown) >= 0.0005
        ) {
          rafId = window.requestAnimationFrame(tick);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(container);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (reducedMotion || !video) {
      return () => {
        cancelled = true;
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
        if (video) {
          video.removeEventListener("seeked", onSeeked);
          video.removeEventListener("error", onSeekError);
        }
        if (rafId !== null) window.cancelAnimationFrame(rafId);
      };
    }

    const ctrl = new AbortController();
    let watchdog = window.setTimeout(() => ctrl.abort(), 30000);

    (async () => {
      try {
        const res = await fetch(JOURNEY_VIDEO_URL, {
          priority: "low",
          signal: ctrl.signal,
        });
        if (!res.ok || !res.body || cancelled) return;
        const reader = res.body.getReader();
        const chunks: BlobPart[] = [];

        for (;;) {
          const { done, value } = await reader.read();
          if (done || cancelled) break;
          window.clearTimeout(watchdog);
          watchdog = window.setTimeout(() => ctrl.abort(), 30000);
          chunks.push(value);
        }

        window.clearTimeout(watchdog);
        if (cancelled) return;
        objectUrl = URL.createObjectURL(new Blob(chunks, { type: "video/mp4" }));
        video.src = objectUrl;
        video.load();
        video.addEventListener(
          "canplay",
          () => {
            if (cancelled) return;
            target = computeProgress();
            shown = target;
            requestSeek(shown * (video.duration || 0));
            setVideoReady(true);
          },
          { once: true }
        );
      } catch {
        window.clearTimeout(watchdog);
      }
    })();

    return () => {
      cancelled = true;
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
    <div ref={wrapperRef} className="relative bg-[#091827]">
      {/* FULL-BLEED STICKY VIDEO STAGE (Visible on both Desktop and Mobile) */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* Instant First-Frame Poster */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-transform duration-700 ease-out will-change-transform"
          style={{
            transform: `scale(${settlingZoom && !reducedMotion ? 1.04 : 1})`,
          }}
        >
          <Image
            src={JOURNEY_POSTER_URL}
            alt="Riqzora Shipping maritime container logistics journey"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Scrub-Encoded Video Layer (All viewports) */}
        <video
          ref={videoRef}
          preload="none"
          muted
          playsInline
          aria-hidden="true"
          tabIndex={-1}
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Feathered Atmospheric Scrims: Bottom-weighted on mobile, Left-weighted on desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091827]/90 via-[#091827]/25 to-[#091827]/45 md:bg-gradient-to-r md:from-[#091827]/80 md:via-[#091827]/28 md:to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#091827] to-transparent"
        />

        {/* Subtle Journey Stage Indicator Pill */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-4 bottom-4 z-20 flex items-center gap-3 rounded-full border border-white/10 bg-[#091827]/65 px-3.5 py-2 backdrop-blur-md sm:right-6 sm:bottom-6"
        >
          <span className="font-heading text-[10px] uppercase tracking-[0.18em] text-[#C7A66B]">
            {progress < 0.34
              ? "01 Collection"
              : progress < 0.68
                ? "02 Loading"
                : "03 Sailing"}
          </span>
          <div className="h-[2px] w-14 overflow-hidden rounded-full bg-white/15 sm:w-16">
            <div
              className="h-full bg-[#C7A66B]"
              style={{ width: `${Math.round(progress * 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* BLENDED SCROLLING CHAPTERS (Bottom-anchored on mobile so video action stays clear at top) */}
      <div className="relative z-10 -mt-[100svh] pb-20">
        {/* CHAPTER 1: ARRIVAL & HERO */}
        <section
          id="hero"
          aria-label="Riqzora Shipping Hero"
          className="flex min-h-[100svh] items-end pt-28 pb-16 md:items-center md:pt-12 md:pb-12"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="journey-chapter-card max-w-lg rounded-3xl border border-white/12 bg-[#091827]/50 p-6 shadow-[0_24px_60px_rgba(2,8,16,0.45)] backdrop-blur-md sm:p-9">
              <p className="glass-pill-interactive inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C7A66B] sm:text-[11px]">
                Dubai, United Arab Emirates &bull; International Trade
              </p>
              <h1 className="mt-5 font-heading text-3xl font-semibold leading-[1.08] tracking-tight text-[#F4F5F6] sm:mt-6 sm:text-5xl">
                MOVING TRADE.
                <br />
                <span className="text-[#C7A66B]">CONNECTING MARKETS.</span>
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-[#F4F5F6]/90 sm:mt-5 sm:text-base">
                Connecting businesses to global opportunities through
                coordinated shipping, freight forwarding, and logistics
                services.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
                <Link
                  href="/request-a-quote"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C7A66B] px-6 py-3.5 font-heading text-xs font-semibold uppercase tracking-[0.16em] text-[#091827] transition-colors hover:bg-[#d9be8d]"
                >
                  Request a Quote
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/services"
                  className="glass-pill-interactive inline-flex items-center justify-center rounded-xl px-6 py-3.5 font-heading text-xs font-semibold uppercase tracking-[0.16em] text-[#F4F5F6]"
                >
                  Explore Services
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* CHAPTER 2: CONTAINER COLLECTION */}
        <section
          id="services"
          className="flex min-h-[95svh] items-end pt-32 pb-16 md:items-center md:py-16"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="journey-chapter-card max-w-lg rounded-3xl border border-white/12 bg-[#091827]/50 p-6 shadow-[0_24px_60px_rgba(2,8,16,0.45)] backdrop-blur-md sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C7A66B]">
                Stage 01 &bull; Container Collection
              </p>
              <h2 className="mt-3 font-heading text-2xl font-semibold text-[#F4F5F6] sm:text-3xl">
                Requirement Intake &amp; Yard Collection
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#F4F5F6]/85">
                Every shipment begins with clear cargo intake. Riqzora aligns
                external warehousing, customs brokerage, and inland haulage
                partners to collect and prepare your cargo for port gate-in.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                {collectionServices.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/${service.slug}`}
                    className="glass-pill-interactive group rounded-2xl p-3 sm:p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-heading text-xs font-semibold text-[#F4F5F6] group-hover:text-[#C7A66B] sm:text-sm">
                        {service.title}
                      </h3>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#C7A66B]" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CHAPTER 3: VESSEL LOADING */}
        <section
          id="how-riqzora-works"
          className="flex min-h-[95svh] items-end pt-32 pb-16 md:items-center md:py-16"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="journey-chapter-card max-w-lg rounded-3xl border border-white/12 bg-[#091827]/50 p-6 shadow-[0_24px_60px_rgba(2,8,16,0.45)] backdrop-blur-md sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C7A66B]">
                Stage 02 &bull; Vessel Loading
              </p>
              <h2 className="mt-3 font-heading text-2xl font-semibold text-[#F4F5F6] sm:text-3xl">
                Port Handling &amp; Ship Loading
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#F4F5F6]/85">
                We coordinate directly with ocean lines, NVOCCs, vessel
                chartering brokers, and air cargo operators to match your cargo
                with the right capacity and loading schedule.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                {loadingServices.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/${service.slug}`}
                    className="glass-pill-interactive group rounded-2xl p-3 sm:p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-heading text-xs font-semibold text-[#F4F5F6] group-hover:text-[#C7A66B] sm:text-sm">
                        {service.title}
                      </h3>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#C7A66B]" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CHAPTER 4: SAILING OFF & GLOBAL CORRIDORS */}
        <section
          id="global-connectivity"
          className="flex min-h-[95svh] items-end pt-32 pb-16 md:items-center md:py-16"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="journey-chapter-card max-w-lg rounded-3xl border border-white/12 bg-[#091827]/50 p-6 shadow-[0_24px_60px_rgba(2,8,16,0.45)] backdrop-blur-md sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C7A66B]">
                Stage 03 &bull; Departure &amp; Global Transit
              </p>
              <h2 className="mt-3 font-heading text-2xl font-semibold text-[#F4F5F6] sm:text-3xl">
                Clarity at Every Milestone
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#F4F5F6]/85">
                Once loaded and underway, Riqzora maintains single-point
                communication across partner handoffs without claiming owned
                vessels or proprietary tracking infrastructure.
              </p>

              <div
                role="tablist"
                aria-label="Market Focus Regions"
                className="no-scrollbar mt-5 flex snap-x gap-2 overflow-x-auto pb-1"
              >
                {MARKET_FOCUSES.map((m) => {
                  const selected = m.id === activeMarket.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      data-active={selected}
                      onClick={() => setActiveMarketId(m.id)}
                      className="glass-pill-interactive shrink-0 snap-start rounded-xl px-3.5 py-2 font-heading text-xs font-semibold text-[#F4F5F6]"
                    >
                      {m.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-2xl border border-white/10 bg-[#091827]/55 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C7A66B]">
                  <Compass className="h-3.5 w-3.5" />
                  <span>{activeMarket.label}</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#F4F5F6]/85 sm:text-sm">
                  {activeMarket.detail}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#C7A66B] px-5 py-3 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#091827] hover:bg-[#d9be8d]"
                >
                  Request Shipment Update
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/global-network"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#C7A66B] hover:text-[#d9be8d]"
                >
                  Global Network
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* CHAPTER 5: INDUSTRIES & CONVERSION */}
        <section
          id="industries"
          className="flex min-h-[90svh] items-end pt-32 pb-12 md:items-center md:py-16"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div
              id="contact-conversion"
              className="journey-chapter-card max-w-lg rounded-3xl border border-[#C7A66B]/30 bg-[#091827]/55 p-6 shadow-[0_24px_60px_rgba(2,8,16,0.55)] backdrop-blur-lg sm:p-9"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C7A66B]">
                Industries &amp; Enquiries
              </p>
              <h2 className="mt-3 font-heading text-2xl font-semibold text-[#F4F5F6] sm:text-3xl">
                LET&apos;S MOVE YOUR CARGO.
              </h2>

              <div className="mt-4 flex flex-wrap gap-2">
                {INDUSTRIES.map((ind) => (
                  <Link
                    key={ind.id}
                    href="/industries"
                    className="glass-pill-interactive rounded-xl px-3 py-1.5 text-xs font-medium text-[#F4F5F6]/85"
                  >
                    {ind.title}
                  </Link>
                ))}
              </div>

              <div className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-sm text-[#F4F5F6]/90">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#C7A66B]" />
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="hover:text-[#C7A66B]"
                  >
                    {BRAND.email}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Globe className="h-4 w-4 text-[#C7A66B]" />
                  <a href={BRAND.domain} className="hover:text-[#C7A66B]">
                    {BRAND.websiteDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-[#C7A66B]" />
                  <span>{BRAND.location}</span>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/request-a-quote"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C7A66B] px-6 py-3.5 font-heading text-xs font-semibold uppercase tracking-[0.16em] text-[#091827] hover:bg-[#d9be8d]"
                >
                  Request a Quote
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="glass-pill-interactive inline-flex items-center justify-center rounded-xl px-6 py-3.5 font-heading text-xs font-semibold uppercase tracking-[0.16em] text-[#F4F5F6]"
                >
                  Contact Our Team
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
