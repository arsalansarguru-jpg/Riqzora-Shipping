export interface GlobeHub {
  id: string;
  name: string;
  country: string;
  category: "priority" | "illustrative";
}

export const GLOBE_HUBS: GlobeHub[] = [
  {
    id: "dubai",
    name: "Dubai",
    country: "United Arab Emirates",
    category: "priority",
  },
  {
    id: "mumbai",
    name: "Mumbai",
    country: "India",
    category: "priority",
  },
  {
    id: "mundra",
    name: "Mundra",
    country: "India",
    category: "priority",
  },
  {
    id: "singapore",
    name: "Singapore",
    country: "Singapore (Illustrative)",
    category: "illustrative",
  },
  {
    id: "rotterdam",
    name: "Rotterdam",
    country: "Netherlands (Illustrative)",
    category: "illustrative",
  },
  {
    id: "shanghai",
    name: "Shanghai",
    country: "China (Illustrative)",
    category: "illustrative",
  },
];
