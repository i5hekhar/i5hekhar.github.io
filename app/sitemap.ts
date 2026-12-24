import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://i5hekhar.github.io/",
      lastModified: new Date("2026-12-25"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
