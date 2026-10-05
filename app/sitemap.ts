import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { INDUSTRIES } from "@/content/industries";
import { POSTS } from "@/content/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE.url, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE.url}/industries`, lastModified: now, priority: 0.8 },
    ...INDUSTRIES.map((i) => ({ url: `${SITE.url}/industries/${i.slug}`, lastModified: now, priority: 0.8 })),
    { url: `${SITE.url}/blog`, lastModified: now, priority: 0.6 },
    ...POSTS.map((p) => ({ url: `${SITE.url}/blog/${p.slug}`, lastModified: new Date(p.date), priority: 0.6 })),
    { url: `${SITE.url}/privacy`, lastModified: now, priority: 0.2 },
    { url: `${SITE.url}/terms`, lastModified: now, priority: 0.2 },
  ];
}
