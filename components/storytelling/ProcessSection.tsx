"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROCESS_STAGES } from "@/lib/data/brand";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

gsap.registerPlugin(ScrollTrigger);

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".process-stage", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.14,
        ease: "power2.out",
        clearProps: "transform",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="how-riqzora-works"
      className="relative overflow-hidden border-t border-[#17334A]/60 bg-[#091827] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-15"
        style={{ backgroundImage: "url('/images/ocean-horizon.jpg')" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#091827] via-[#091827]/75 to-[#091827]"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C7A66B]">
            How Riqzora Works
          </p>
          <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-[#F4F5F6] sm:text-4xl">
            COORDINATED LOGISTICS.
            <br />
            CONNECTED POSSIBILITIES.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#8793A0]">
            We coordinate shipping and logistics solutions through vetted
            external partners—providing a single, dependable point of
            coordination from initial requirement through final delivery.
          </p>
        </div>

        <div className="relative mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Connecting gold line on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-7 right-12 left-12 hidden h-px bg-gradient-to-r from-[#C7A66B]/10 via-[#C7A66B]/50 to-[#C7A66B]/10 lg:block"
          />

          {PROCESS_STAGES.map((stage) => (
            <div
              key={stage.step}
              className="process-stage relative rounded-sm border border-[#17334A] bg-[#0d2033]/70 p-6"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-sm border border-[#C7A66B]/40 bg-[#091827] font-heading text-sm font-semibold text-[#C7A66B]">
                  {stage.step}
                </span>
              </div>
              <h3 className="mt-6 font-heading text-lg font-semibold text-[#F4F5F6]">
                {stage.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#8793A0]">
                {stage.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
