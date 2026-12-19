import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { allServicePages } from "@/lib/service-pages";

const SITE_URL = "https://www.designpav.in";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/about`, changeFrequency: "yearly", priority: 0.6 },
    ...allServicePages.map(({ slug }) => ({
      url: `${SITE_URL}/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...projects.map(({ slug }) => ({
      url: `${SITE_URL}/work/${slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
