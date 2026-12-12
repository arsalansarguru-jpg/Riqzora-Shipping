export const BRAND = {
  name: "RIQZORA SHIPPING",
  shortName: "RIQZORA",
  descriptor: "SHIPPING & LOGISTICS",
  tagline: "MOVING TRADE. CONNECTING MARKETS.",
  concept: "RIQZORA — BEYOND BOUNDARIES",
  location: "Dubai, United Arab Emirates",
  email: "assist@riqzorashipping.com",
  domain: "https://www.riqzorashipping.com",
  websiteDisplay: "www.riqzorashipping.com",
  markets: ["UAE", "India", "International Markets"],
  businessModelNote:
    "Riqzora Shipping coordinates shipping and logistics services through external shipping and logistics partners.",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Services", href: "/services" },
  { label: "Global Network", href: "/global-network" },
  { label: "Industries", href: "/industries" },
  { label: "Contact", href: "/contact" },
] as const;

export const PROCESS_STAGES = [
  {
    step: "01",
    title: "Customer Requirement",
    description:
      "The customer submits their cargo specifications, origin, destination, and logistics requirements.",
  },
  {
    step: "02",
    title: "Partner Coordination",
    description:
      "Riqzora coordinates with relevant shipping and logistics partners to align capacity, routing, and schedule.",
  },
  {
    step: "03",
    title: "Shipment Execution",
    description:
      "The selected logistics partner carries out the agreed transportation and related cargo handling services.",
  },
  {
    step: "04",
    title: "Delivery Coordination",
    description:
      "Riqzora maintains clear communication and coordinates the agreed delivery process through to destination.",
  },
] as const;
