export interface IndustryItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  focusAreas: string[];
  image: string;
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "importers-exporters",
    title: "Importers & Exporters",
    subtitle: "Cross-Border Commercial Trade",
    description:
      "Coordinated sea, air, and customs solutions helping importers and exporters maintain predictable cross-border supply chains.",
    focusAreas: [
      "FCL & LCL ocean bookings",
      "Customs documentation alignment",
      "Port-to-door delivery coordination",
    ],
    image: "/images/port-environment.jpg",
  },
  {
    id: "manufacturers",
    title: "Manufacturers",
    subtitle: "Raw Materials & Finished Goods",
    description:
      "Reliable inbound component sourcing and outbound finished-goods distribution coordinated with vetted carrier partners.",
    focusAreas: [
      "Scheduled container allocations",
      "Warehousing & staging support",
      "Air freight for urgent production parts",
    ],
    image: "/images/warehousing.jpg",
  },
  {
    id: "distributors",
    title: "Distributors",
    subtitle: "Regional & International Fulfilment",
    description:
      "Structured freight forwarding and warehouse coordination supporting multi-market inventory replenishment.",
    focusAreas: [
      "Cargo consolidation & deconsolidation",
      "Multi-modal transit planning",
      "Consistent shipment visibility",
    ],
    image: "/images/warehousing.jpg",
  },
  {
    id: "trading-companies",
    title: "Trading Companies",
    subtitle: "Agile Multi-Origin Trade",
    description:
      "Responsive logistics coordination for commodity and general trading firms operating across UAE, India, and global hubs.",
    focusAreas: [
      "Cross-trade shipment coordination",
      "Flexible Incoterms execution",
      "Rapid quotation turnaround",
    ],
    image: "/images/hero-fallback.jpg",
  },
  {
    id: "industrial-businesses",
    title: "Industrial Businesses",
    subtitle: "Equipment & Plant Operations",
    description:
      "Dependable transport coordination for industrial machinery, spare parts, and operational supplies.",
    focusAreas: [
      "Specialized container equipment",
      "Time-sensitive air spares",
      "Heavy haulage partner alignment",
    ],
    image: "/images/project-cargo.jpg",
  },
  {
    id: "project-cargo-customers",
    title: "Project Cargo Customers",
    subtitle: "Oversized & Heavy-Lift Logistics",
    description:
      "Tailored coordination for out-of-gauge structures, energy components, and infrastructure shipments.",
    focusAreas: [
      "Breakbulk & charter coordination",
      "Flat-rack & open-top planning",
      "Port-to-site heavy transport",
    ],
    image: "/images/project-cargo.jpg",
  },
  {
    id: "freight-shipping-partners",
    title: "Freight & Shipping Partners",
    subtitle: "Collaborative Logistics Ecosystem",
    description:
      "Co-operation with carriers, NVOCCs, customs brokers, and regional logistics operators to deliver seamless client outcomes.",
    focusAreas: [
      "Agent-to-agent coordination",
      "Destination clearance handoffs",
      "Shared operational standards",
    ],
    image: "/images/air-freight.jpg",
  },
];
