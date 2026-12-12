import { notFound } from "next/navigation";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";
import { getServiceBySlug } from "@/lib/data/services";
import { buildServiceMetadata } from "@/lib/seo/service-metadata";

export const metadata = buildServiceMetadata("project-cargo");

export default function ProjectCargoPage() {
  const service = getServiceBySlug("project-cargo");
  if (!service) notFound();
  return <ServiceDetailTemplate service={service} />;
}
