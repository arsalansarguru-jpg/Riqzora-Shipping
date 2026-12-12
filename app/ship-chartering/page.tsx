import { notFound } from "next/navigation";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";
import { getServiceBySlug } from "@/lib/data/services";
import { buildServiceMetadata } from "@/lib/seo/service-metadata";

export const metadata = buildServiceMetadata("ship-chartering");

export default function ShipCharteringPage() {
  const service = getServiceBySlug("ship-chartering");
  if (!service) notFound();
  return <ServiceDetailTemplate service={service} />;
}
