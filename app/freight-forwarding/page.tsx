import { notFound } from "next/navigation";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";
import { getServiceBySlug } from "@/lib/data/services";
import { buildServiceMetadata } from "@/lib/seo/service-metadata";

export const metadata = buildServiceMetadata("freight-forwarding");

export default function FreightForwardingPage() {
  const service = getServiceBySlug("freight-forwarding");
  if (!service) notFound();
  return <ServiceDetailTemplate service={service} />;
}
