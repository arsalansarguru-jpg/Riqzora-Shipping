import { notFound } from "next/navigation";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";
import { getServiceBySlug } from "@/lib/data/services";
import { buildServiceMetadata } from "@/lib/seo/service-metadata";

export const metadata = buildServiceMetadata("container-shipping");

export default function ContainerShippingPage() {
  const service = getServiceBySlug("container-shipping");
  if (!service) notFound();
  return <ServiceDetailTemplate service={service} />;
}
