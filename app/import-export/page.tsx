import { notFound } from "next/navigation";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";
import { getServiceBySlug } from "@/lib/data/services";
import { buildServiceMetadata } from "@/lib/seo/service-metadata";

export const metadata = buildServiceMetadata("import-export");

export default function ImportExportPage() {
  const service = getServiceBySlug("import-export");
  if (!service) notFound();
  return <ServiceDetailTemplate service={service} />;
}
