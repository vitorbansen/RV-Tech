import type { MetadataRoute } from "next";
import { empresa } from "@/data/empresa";
import { nichos } from "@/data/nichos";

export default function sitemap(): MetadataRoute.Sitemap {
  const agora = new Date();
  return [
    { url: `${empresa.url}/`, lastModified: agora, changeFrequency: "monthly", priority: 1 },
    ...nichos.map((n) => ({
      url: `${empresa.url}/${n.slug}`,
      lastModified: agora,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${empresa.url}/privacidade`, lastModified: agora, changeFrequency: "yearly", priority: 0.3 },
  ];
}
