import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: "", priority: 1 },
    { path: "/ko", priority: 0.8 },
    { path: "/zh", priority: 0.8 },
    { path: "/zh-tw", priority: 0.8 },
    { path: "/es", priority: 0.8 },
    { path: "/order", priority: 0.9 },
    { path: "/contact", priority: 0.9 },
    { path: "/about", priority: 0.7 },
    { path: "/privacy", priority: 0.2 },
    { path: "/terms", priority: 0.2 },
    { path: "/accessibility", priority: 0.2 },
  ];
  return pages.map(({ path, priority }) => ({ url: `${SITE_URL}${path}`, priority }));
}
