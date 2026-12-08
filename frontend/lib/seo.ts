import type { Metadata } from "next";
import { Lang, categoryLabel, withLang } from "./i18n";
import { pages, PageKey } from "./pages";

export async function articleMetadata(slug: string, lang: Lang): Promise<Metadata> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/articles/${slug}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return {};
    const a = await res.json();

    const fromContent = (a.content || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, 160);
    const description = (a.excerpt || "").toString().slice(0, 200) || fromContent || undefined;
    const path = withLang(lang, `/article/${slug}`);
    const images = a.image_url ? [a.image_url] : undefined;

    return {
      title: a.title,
      description,
      alternates: { canonical: path },
      openGraph: {
        type: "article",
        title: a.title,
        description,
        url: path,
        publishedTime: a.published_at || undefined,
        images,
        locale: lang === "ur" ? "ur_PK" : "en_GB",
      },
      twitter: {
        card: images ? "summary_large_image" : "summary",
        title: a.title,
        description,
        images,
      },
    };
  } catch {
    return {};
  }
}

export function categoryMetadata(slug: string, lang: Lang): Metadata {
  return {
    title: categoryLabel(slug, lang),
    alternates: { canonical: withLang(lang, `/category/${slug}`) },
  };
}

export function infoMetadata(page: PageKey, lang: Lang): Metadata {
  return {
    title: pages[lang][page].title,
    alternates: { canonical: withLang(lang, `/${page}`) },
  };
}