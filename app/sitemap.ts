import type { MetadataRoute } from "next";
import { cityPages } from "@/lib/cities";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-18");
  const cityLastModified = new Date("2026-12-24");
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
    {
      url: `${site.url}/areas-we-buy`,
      lastModified: new Date("2026-12-28"),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    ...cityPages.map((city) => ({
      url: `${site.url}${city.path}`,
      lastModified: cityLastModified,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
