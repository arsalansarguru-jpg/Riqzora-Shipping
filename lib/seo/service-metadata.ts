import type { Metadata } from "next";
import { getServiceBySlug } from "@/lib/data/services";

export function buildServiceMetadata(slug: string): Metadata {
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Logistics Service" };
  }

  return {
    title: `${service.title} | Dubai & International Logistics`,
    description: service.summary,
    alternates: { canonical: `/${service.slug}` },
    openGraph: {
      title: `${service.title} | Riqzora Shipping`,
      description: service.summary,
      images: [service.image],
    },
  };
}
