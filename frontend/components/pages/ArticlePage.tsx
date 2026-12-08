import Link from "next/link";
import ArticleCard from "../ArticleCard";
import { Lang, text, withLang } from "../../lib/i18n";

async function getArticle(slug: string) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/articles/${slug}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

async function getRelated(slug: string) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/articles/${slug}/related`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export default async function ArticlePage({ slug, lang }: { slug: string; lang: Lang }) {
  const t = text[lang];
  const article = await getArticle(slug);

  if (!article) {
    return (
      <div style={{ maxWidth: "800px", margin: "60px auto", padding: "0 20px" }}>
        <p style={{ fontFamily: "system-ui", color: "#555555" }}>{t.notFound}</p>
        <Link href={withLang(lang, "/")} style={{ color: "#c0392b", fontFamily: "system-ui", fontSize: "14px" }}>{t.backHome}</Link>
      </div>
    );
  }

  const related = await getRelated(slug);

  return (
    <>
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "40px 20px 40px" }}>

        <span style={{ backgroundColor: "#c0392b", color: "white", padding: "4px 10px", fontSize: "12px", fontFamily: "system-ui", textTransform: "uppercase" }}>
          {article.category || t.news}
        </span>

        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 5vw, 42px)", lineHeight: "1.2", margin: "20px 0 16px", color: "#1a1a1a" }}>
          {article.title}
        </h1>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginBottom: "32px", borderBottom: "1px solid #e0e0e0", paddingBottom: "20px" }}>
          {article.author && (
            <span style={{ fontFamily: "system-ui", fontSize: "14px", color: "#555555" }}>{t.by} {article.author}</span>
          )}
          <span style={{ fontFamily: "system-ui", fontSize: "14px", color: "#888888" }}>
            {article.published_at
              ? new Date(article.published_at).toLocaleDateString(lang === "ur" ? "ur-PK" : "en-GB", { day: "numeric", month: "long", year: "numeric" })
              : ""}
          </span>
        </div>

        {article.image_url && (
          <img
            src={article.image_url}
            alt={article.title}
            style={{ width: "100%", height: "auto", aspectRatio: "16 / 9", objectFit: "cover", display: "block", marginBottom: "32px" }}
          />
        )}

        {article.excerpt && (
          <p style={{ fontFamily: "'Merriweather', serif", fontSize: "15px", color: "#777777", lineHeight: "1.7", marginBottom: "32px", fontStyle: "italic" }}>
            &ldquo;{article.excerpt}&rdquo;
          </p>
        )}

        <div
          className="article-content"
          style={{ fontFamily: "'Merriweather', serif", fontSize: "16px", color: "#1a1a1a", lineHeight: "1.9" }}
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        <div style={{ marginTop: "48px", borderTop: "1px solid #e0e0e0", paddingTop: "24px" }}>
          <Link href={withLang(lang, "/")} style={{ color: "#c0392b", fontFamily: "system-ui", fontSize: "14px", textDecoration: "none" }}>
            {t.backHome}
          </Link>
        </div>
      </div>

      {related.length > 0 && (
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 20px" }}>
          <div style={{ borderTop: "2px solid #1a1a1a", paddingTop: "16px", marginBottom: "60px" }}>
            <h2 style={{ fontFamily: "system-ui", fontSize: "16px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", color: "#1a1a1a", marginBottom: "24px" }}>
              {t.related}
            </h2>
            <div className="news-grid">
              {related.map((item: any) => (
                <ArticleCard key={item.id} article={item} lang={lang} />
              ))}
            </div>
          </div>
        </div>
      )}

      <style>{`
        .article-content p { margin-bottom: 16px; }
        .article-content h2 { font-family: 'Playfair Display', serif; font-size: 28px; margin: 28px 0 12px; color: #1a1a1a; }
        .article-content h3 { font-family: 'Playfair Display', serif; font-size: 22px; margin: 22px 0 10px; color: #1a1a1a; }
        .article-content blockquote { border-left: 3px solid #c0392b; margin: 24px 0; padding: 12px 20px; color: #555555; font-style: italic; }
        .article-content ul { padding-left: 24px; margin-bottom: 16px; }
        .article-content ol { padding-left: 24px; margin-bottom: 16px; }
        .article-content strong { font-weight: 700; }
        .article-content em { font-style: italic; }
        .article-content img { max-width: 100%; height: auto; display: block; margin: 20px 0; }
      `}</style>
    </>
  );
}