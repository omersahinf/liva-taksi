import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/havalimani-transferi", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/sehirler-arasi", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/iletisim", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/gizlilik", priority: 0.2, changeFrequency: "yearly" as const },
    { path: "/kullanim-kosullari", priority: 0.2, changeFrequency: "yearly" as const },
  ];

  return routes.map((r) => ({
    url: `${SITE.url}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
