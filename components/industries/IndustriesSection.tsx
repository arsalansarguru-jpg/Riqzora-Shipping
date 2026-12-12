import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { INDUSTRIES } from "@/lib/data/industries";

export function IndustriesSection() {
  return (
    <section
      id="industries"
      className="border-t border-[#17334A]/60 bg-[#0b1c2d] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C7A66B]">
              Who We Serve
            </p>
            <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-[#F4F5F6] sm:text-4xl">
              BUILT FOR INTERNATIONAL TRADE &amp; INDUSTRY.
            </h2>
          </div>
          <Link
            href="/industries"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C7A66B] transition-colors hover:text-[#d9be8d]"
          >
            Explore Industries
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-sm border border-[#17334A] bg-[#091827] p-6 transition-colors hover:border-[#C7A66B]/50"
            >
              <div className="relative mb-5 h-36 w-full overflow-hidden rounded-sm">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#091827] via-[#091827]/30 to-transparent" />
              </div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C7A66B]">
                {item.subtitle}
              </p>
              <h3 className="mt-2 font-heading text-xl font-semibold text-[#F4F5F6]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#8793A0]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
