import { notFound } from "next/navigation";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";
import { getServiceBySlug } from "@/lib/data/services";
import { buildServiceMetadata } from "@/lib/seo/service-metadata";

export const metadata = buildServiceMetadata("customs-clearance");

export default function CustomsClearancePage() {
  const service = getServiceBySlug("customs-clearance");
  if (!service) notFound();
  return <ServiceDetailTemplate service={service} />;
}
