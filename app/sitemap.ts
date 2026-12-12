import type { MetadataRoute } from "next";
import { SERVICES } from "@/lib/data/services";

const BASE_URL = "https://www.riqzorashipping.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about-us",
    "/services",
    "/global-network",
    "/industries",
    "/contact",
    "/request-a-quote",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  const serviceRoutes = SERVICES.map((s) => `/${s.slug}`);
  const allRoutes = [...staticRoutes, ...serviceRoutes];

  return allRoutes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date("2026-12-09T00:00:00.000Z"),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
