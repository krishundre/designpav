import type { MetadataRoute } from "next";

const SITE_URL = "https://www.designpav.in";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/burger-builder`, changeFrequency: "monthly", priority: 0.7 },
  ];
}
