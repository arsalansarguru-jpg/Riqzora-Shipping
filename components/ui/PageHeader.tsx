import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  breadcrumbLabel?: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  image = "/images/port-environment.jpg",
  breadcrumbLabel,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#C7A66B]/20 bg-[#091827] pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-20">
      <Image
        src={image}
        alt={title}
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#091827]/85 via-[#091827]/75 to-[#091827]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass-surface-base max-w-3xl rounded-3xl p-7 sm:p-10">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center gap-2 text-xs text-[#8793A0]"
          >
            <Link href="/" className="transition-colors hover:text-[#C7A66B]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#C7A66B]/70" />
            <span className="text-[#F4F5F6]">{breadcrumbLabel ?? title}</span>
          </nav>

          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C7A66B]">
            {eyebrow}
          </p>
          <h1 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-[#F4F5F6] sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F4F5F6]/85 sm:text-lg">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
