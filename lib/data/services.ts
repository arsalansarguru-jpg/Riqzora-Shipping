export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  intro: string;
  description: string;
  image: string;
  iconName:
    | "Ship"
    | "Globe"
    | "Plane"
    | "ArrowLeftRight"
    | "Anchor"
    | "Container"
    | "FileCheck"
    | "Warehouse"
    | "Boxes";
  requirements: string[];
  capabilities: string[];
  relatedSlugs: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "sea-freight",
    title: "Sea Freight",
    shortTitle: "Sea Freight",
    summary:
      "Coordinated ocean cargo solutions connecting major maritime trade corridors across UAE, India, and global ports.",
    intro:
      "Ocean transportation coordinated through established maritime carrier and NVOCC partners.",
    description:
      "Riqzora Shipping facilitates sea freight movements for commercial cargo, working with external maritime partners to arrange FCL, LCL, and conventional ocean shipments tailored to your schedule and cargo profile.",
    image: "/images/hero-fallback.jpg",
    iconName: "Ship",
    requirements: [
      "Origin and destination port or inland locations",
      "Cargo volume, gross weight, and packaging details",
      "Preferred sailing window and Incoterms",
      "Hazardous or temperature-control declarations if applicable",
    ],
    capabilities: [
      "Full Container Load (FCL) coordination",
      "Less than Container Load (LCL) consolidation coordination",
      "Port-to-port and door-to-door partner alignment",
      "Documentation and bill of lading coordination",
    ],
    relatedSlugs: ["container-shipping", "freight-forwarding", "customs-clearance"],
  },
  {
    slug: "freight-forwarding",
    title: "Freight Forwarding",
    shortTitle: "Freight Forwarding",
    summary:
      "End-to-end multimodal shipment coordination managing carrier selection, routing, and documentation flow.",
    intro:
      "Structured multi-modal freight coordination from origin pickup to final destination.",
    description:
      "Acting as your single point of coordination, Riqzora aligns sea, air, and land transport partners to simplify complex international movements and keep stakeholders informed at every stage.",
    image: "/images/globe-network.jpg",
    iconName: "Globe",
    requirements: [
      "Commercial invoice and packing list",
      "Origin pickup and final delivery addresses",
      "Target transit timeframe and budget priorities",
      "Special handling or compliance instructions",
    ],
    capabilities: [
      "Multi-modal route planning via partner networks",
      "Single-point shipment communication",
      "Export and import documentation coordination",
      "Pre-carriage and on-carriage arrangement",
    ],
    relatedSlugs: ["sea-freight", "air-freight", "import-export"],
  },
  {
    slug: "air-freight",
    title: "Air Freight",
    shortTitle: "Air Freight",
    summary:
      "Time-critical air cargo coordination for urgent, high-value, or schedule-sensitive international shipments.",
    intro:
      "Priority air cargo coordination through international air freight partners.",
    description:
      "When transit time is critical, Riqzora coordinates with air cargo partners to arrange standard, express, or consolidated air freight movements between UAE, India, and international hubs.",
    image: "/images/air-freight.jpg",
    iconName: "Plane",
    requirements: [
      "Exact piece count, dimensions, and chargeable weight",
      "Departure and arrival airport preferences",
      "Cargo readiness date and required delivery deadline",
      "Security screening and dangerous goods classification",
    ],
    capabilities: [
      "Priority and standard air cargo coordination",
      "Consolidated air freight solutions",
      "Airport-to-airport and door-to-door partner handoff",
      "Air waybill and customs pre-alert coordination",
    ],
    relatedSlugs: ["freight-forwarding", "customs-clearance", "import-export"],
  },
  {
    slug: "import-export",
    title: "Import & Export",
    shortTitle: "Import & Export",
    summary:
      "Cross-border trade logistics support helping businesses move commercial goods smoothly across international markets.",
    intro:
      "Coordinated cross-border logistics for importers, exporters, and trading enterprises.",
    description:
      "Riqzora supports businesses trading between Dubai, India, and global markets by coordinating transport partners, customs brokers, and documentation workflows under agreed commercial terms.",
    image: "/images/port-environment.jpg",
    iconName: "ArrowLeftRight",
    requirements: [
      "HS codes and commodity descriptions",
      "Applicable Incoterms (EXW, FOB, CIF, DDP, etc.)",
      "Certificate of origin and trade compliance documents",
      "Consignee and shipper contact details",
    ],
    capabilities: [
      "Export shipment coordination from origin",
      "Import arrival and clearance partner alignment",
      "Cross-trade shipment coordination",
      "Documentation checklist and milestone updates",
    ],
    relatedSlugs: ["customs-clearance", "freight-forwarding", "sea-freight"],
  },
  {
    slug: "ship-chartering",
    title: "Ship Chartering",
    shortTitle: "Ship Chartering",
    summary:
      "Coordinated vessel chartering solutions for bulk, breakbulk, and specialized maritime cargo requirements.",
    intro:
      "Bespoke vessel chartering coordination through maritime brokerage and owner partners.",
    description:
      "For cargo volumes or dimensions that exceed standard container liner services, Riqzora coordinates with maritime chartering partners to identify suitable tonnage and fixture terms.",
    image: "/images/ocean-horizon.jpg",
    iconName: "Anchor",
    requirements: [
      "Cargo tonnage, stowage factor, and physical dimensions",
      "Loading and discharging port details and draft limits",
      "Laycan (laydays and cancelling) window",
      "Loading/discharging rate expectations",
    ],
    capabilities: [
      "Voyage and part-charter coordination",
      "Breakbulk and bulk cargo vessel sourcing via partners",
      "Port agency and stevedoring coordination",
      "Laytime and operational communication support",
    ],
    relatedSlugs: ["project-cargo", "sea-freight", "freight-forwarding"],
  },
  {
    slug: "container-shipping",
    title: "Container Shipping",
    shortTitle: "Container Shipping",
    summary:
      "Flexible 20ft, 40ft, high-cube, and specialized container logistics arranged via partner shipping lines.",
    intro:
      "Standard and specialized container shipping coordinated across global liner networks.",
    description:
      "We coordinate container equipment sourcing and ocean space through partner carriers, covering dry vans, reefers, open-tops, and flat-racks for diverse commercial cargo.",
    image: "/images/hero-fallback.jpg",
    iconName: "Container",
    requirements: [
      "Container type and quantity (20ft, 40ft, HC, Reefer, etc.)",
      "Cargo weight per container and stuffing location",
      "Port of loading and port of discharge",
      "Free time or detention/demurrage considerations",
    ],
    capabilities: [
      "Standard 20ft, 40ft, and 40ft High Cube coordination",
      "Special equipment (Reefer, Open Top, Flat Rack) sourcing",
      "Container stuffing and port gate-in coordination",
      "Carrier booking and schedule alignment",
    ],
    relatedSlugs: ["sea-freight", "freight-forwarding", "warehousing"],
  },
  {
    slug: "customs-clearance",
    title: "Customs Clearance",
    shortTitle: "Customs Clearance",
    summary:
      "Coordinated customs brokerage and regulatory documentation support to minimize border delays.",
    intro:
      "Customs clearance coordination through licensed brokerage partners at key ports and airports.",
    description:
      "Navigating customs procedures requires accurate paperwork and timely submissions. Riqzora coordinates with licensed customs clearance partners to facilitate smooth import and export processing.",
    image: "/images/port-environment.jpg",
    iconName: "FileCheck",
    requirements: [
      "Commercial invoice, packing list, and bill of lading / AWB",
      "Harmonized System (HS) tariff classifications",
      "Importer/exporter registration and permits",
      "Certificates of origin or inspection certificates",
    ],
    capabilities: [
      "Import and export declaration coordination",
      "Document pre-verification prior to cargo arrival",
      "Duty and tax assessment coordination via brokers",
      "Port release and delivery order handoff",
    ],
    relatedSlugs: ["import-export", "sea-freight", "air-freight"],
  },
  {
    slug: "warehousing",
    title: "Warehousing",
    shortTitle: "Warehousing",
    summary:
      "Short- and medium-term storage, consolidation, and distribution arranged through partner warehouse facilities.",
    intro:
      "Storage, staging, and cargo handling coordinated through vetted warehouse partners.",
    description:
      "Whether you need cargo consolidation before export or temporary storage near port hubs, Riqzora coordinates access to partner warehousing, palletization, and inventory staging services.",
    image: "/images/warehousing.jpg",
    iconName: "Warehouse",
    requirements: [
      "Storage duration and expected inbound/outbound dates",
      "Pallet count, volume (CBM), or floor space needed",
      "Ambient vs. temperature-controlled requirements",
      "Value-added needs such as labeling or repacking",
    ],
    capabilities: [
      "Cargo consolidation and deconsolidation coordination",
      "Palletization, lashing, and export packing",
      "Port-adjacent staging and cross-docking",
      "Last-mile dispatch coordination",
    ],
    relatedSlugs: ["container-shipping", "freight-forwarding", "import-export"],
  },
  {
    slug: "project-cargo",
    title: "Project Cargo",
    shortTitle: "Project Cargo",
    summary:
      "Specialized coordination for oversized, heavy-lift, and out-of-gauge industrial cargo movements.",
    intro:
      "Engineered logistics coordination for heavy, oversized, and complex industrial freight.",
    description:
      "Project cargo demands careful planning. Riqzora works with heavy-lift maritime, road transport, and rigging partners to coordinate out-of-gauge (OOG) equipment, machinery, and industrial components.",
    image: "/images/project-cargo.jpg",
    iconName: "Boxes",
    requirements: [
      "Detailed technical drawings, center of gravity, and lifting points",
      "Exact length, width, height, and unit weight",
      "Site access constraints at origin and destination",
      "Project timeline and phasing requirements",
    ],
    capabilities: [
      "Out-of-gauge (OOG) and heavy-lift coordination",
      "Flat-rack, open-top, and breakbulk vessel planning",
      "Route survey and permit coordination via partners",
      "Port-to-site heavy haulage alignment",
    ],
    relatedSlugs: ["ship-chartering", "sea-freight", "customs-clearance"],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
