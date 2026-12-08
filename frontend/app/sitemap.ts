import type { MetadataRoute } from "next";
import { categories } from "../lib/i18n";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

async function getArticles(lang: "en" | "ur") {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/articles?lang=${lang}`, {
      next: { revalidate: 3600 },
    });
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [en, ur] = await Promise.all([getArticles("en"), getArticles("ur")]);

  const staticPaths = ["", "/about", "/contact", "/privacy", ...categories.map((c) => `/category/${c.slug}`)];
  const pages: MetadataRoute.Sitemap = staticPaths.flatMap((p) => [
    { url: `${siteUrl}${p}` },
    { url: `${siteUrl}/ur${p}` },
  ]);

  const articles: MetadataRoute.Sitemap = [
    ...en.map((a: any) => ({
      url: `${siteUrl}/article/${a.slug}`,
      lastModified: a.published_at ? new Date(a.published_at) : undefined,
    })),
    ...ur.map((a: any) => ({
      url: `${siteUrl}/ur/article/${a.slug}`,
      lastModified: a.published_at ? new Date(a.published_at) : undefined,
    })),
  ];

  return [...pages, ...articles];
}