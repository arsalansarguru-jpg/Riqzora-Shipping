"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

gsap.registerPlugin(ScrollTrigger);

interface DepthStageProps {
  id?: string;
  imageSrc: string;
  imageAlt: string;
  imageOpacity?: number;
  className?: string;
  children: React.ReactNode;
}

export function DepthStage({
  id,
  imageSrc,
  imageAlt,
  imageOpacity = 0.2,
  className = "",
  children,
}: DepthStageProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !bgRef.current) return;

    const ctx = gsap.context(() => {
      // Back Plane: 115% tall image scrub parallax (-6% to +6%) & entry settle
      gsap.fromTo(
        bgRef.current,
        { yPercent: -6, scale: 1.06 },
        {
          yPercent: 6,
          scale: 1.0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      // Front Plane: Subtle scroll entry stagger for floating liquid-glass panels
      const panels = sectionRef.current?.querySelectorAll(".depth-front-panel");
      if (panels && panels.length > 0) {
        gsap.fromTo(
          panels,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`relative min-h-[420px] overflow-x-clip bg-[#091827] ${className}`}
    >
      {/* LAYER 1: Back Plane (115% Tall Parallax Photography) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          ref={bgRef}
          className="relative -top-[7.5%] h-[115%] w-full will-change-transform"
          style={{ opacity: imageOpacity }}
        >
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      </div>

      {/* LAYER 2: Mid Plane (Atmospheric Vignette + Champagne Gold & Ocean Sheen) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_25%,rgba(199,166,107,0.09)_0%,rgba(23,51,74,0.35)_45%,rgba(9,24,39,0.92)_100%)]"
      />

      {/* Seamless Feathered Top & Bottom Bridges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-32 bg-gradient-to-b from-[#091827] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-32 bg-gradient-to-t from-[#091827] to-transparent"
      />

      {/* LAYER 3: Front Plane (Floating Liquid-Glass Panels) */}
      <div className="relative z-10">{children}</div>
    </section>
  );
}
