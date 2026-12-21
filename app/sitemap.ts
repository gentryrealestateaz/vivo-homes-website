import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-18");
  return [
    { url: site.url, lastModified, changeFrequency: "weekly", priority: 1 },
    {
      url: `${site.url}/for-agents`,
      lastModified: new Date("2026-12-21"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${site.url}/sell-my-house-fast-arizona`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];
}
