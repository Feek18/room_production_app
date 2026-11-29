import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const alternates = {
    languages: {
      id: siteConfig.domain,
      en: `${siteConfig.domain}/en`,
    },
  };

  return [
    {
      url: siteConfig.domain,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      alternates,
    },
    {
      url: `${siteConfig.domain}/en`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates,
    },
  ];
}
