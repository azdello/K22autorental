import type { MetadataRoute } from "next";
import { AREAS } from "./lib/areas";

const siteUrl = "https://k22autorentals.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const core = ["", "/fleet", "/choose-us", "/enquiry", "/car-rental", "/taxi-car-rental", "/delivery-car-rental"];
  const now = new Date();
  return [
    ...core.map((route) => ({
      url: `${siteUrl}${route}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.8,
    })),
    ...AREAS.map((a) => ({
      url: `${siteUrl}/car-rental/${a.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: a.slug === "cairnlea" ? 0.9 : 0.7,
    })),
  ];
}
