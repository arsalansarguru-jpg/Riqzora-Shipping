"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Anchor,
  ArrowLeftRight,
  ArrowRight,
  Boxes,
  Container,
  FileCheck,
  Globe,
  Plane,
  Ship,
  Warehouse,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/lib/data/services";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP: Record<ServiceItem["iconName"], React.ComponentType<{ className?: string }>> = {
  Ship,
  Globe,
  Plane,
  ArrowLeftRight,
  Anchor,
  Container,
  FileCheck,
  Warehouse,
  Boxes,
};

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".service-card", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.06,
        ease: "power2.out",
        clearProps: "transform",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="border-t border-[#17334A]/60 bg-[#0b1c2d] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C7A66B]">
              Logistics Capabilities
            </p>
            <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-[#F4F5F6] sm:text-4xl">
              COORDINATED SHIPPING &amp; LOGISTICS SERVICES.
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C7A66B] transition-colors hover:text-[#d9be8d]"
          >
            View All 9 Services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <article
                key={service.slug}
                className="service-card group flex flex-col overflow-hidden rounded-sm border border-[#17334A] bg-[#091827] transition-colors duration-300 hover:border-[#C7A66B]/60"
              >
                <div className="relative h-44 w-full overflow-hidden bg-[#17334A]/40">
                  <Image
                    src={service.image}
                    alt={`${service.title} — Riqzora Shipping`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#091827] via-[#091827]/35 to-transparent" />
                  <div className="absolute bottom-3 left-4 flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-sm border border-[#C7A66B]/40 bg-[#091827]/85 text-[#C7A66B]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="font-heading text-lg font-semibold text-[#F4F5F6]">
                      {service.title}
                    </h3>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <p className="text-sm leading-relaxed text-[#8793A0]">
                    {service.summary}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-[#17334A]/60 pt-4">
                    <Link
                      href={`/${service.slug}`}
                      className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F5F6] transition-colors hover:text-[#C7A66B]"
                    >
                      Learn More
                    </Link>
                    <Link
                      href={`/request-a-quote?service=${encodeURIComponent(
                        service.title
                      )}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#C7A66B] transition-colors hover:text-[#d9be8d]"
                    >
                      Request a Quote
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
