import Link from "next/link";
import ArticleCard, { Meta, TextCard } from "../ArticleCard";
import { Lang, text, withLang, categoryLabel } from "../../lib/i18n";

async function getArticles(slug: string, lang: Lang) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/articles/category/${encodeURIComponent(slug)}?lang=${lang}`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export default async function CategoryPage({ slug, lang }: { slug: string; lang: Lang }) {
  const t = text[lang];
  const articles = await getArticles(slug, lang);
  const title = articles[0]?.category || categoryLabel(slug, lang);

  const lead = articles[0];
  const side = articles.slice(1, 5);
  const more = articles.slice(5);

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 20px" }}>
      <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px, 5vw, 44px)", textAlign: "center", margin: "28px 0 36px", color: "#1a1a1a" }}>
        {title}
      </h1>

      {!lead ? (
        <p style={{ fontFamily: "system-ui", color: "#555555", padding: "20px 0 60px", textAlign: "center" }}>
          {t.noCategoryArticles}
        </p>
      ) : (
        <div className={`cat-layout${side.length === 0 ? " no-side" : ""}`}>

          <div>
            <div className={`cat-lead${lead.image_url ? "" : " no-image"}`}>
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <Link href={withLang(lang, `/article/${lead.slug}`)} className="card-title">
                  <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 3vw, 36px)", lineHeight: "1.2", marginBottom: "14px" }}>
                    {lead.title}
                  </h2>
                </Link>
                {lead.excerpt && (
                  <p style={{ fontFamily: "'Merriweather', serif", fontSize: "15px", color: "#555555", lineHeight: "1.7" }}>
                    {lead.excerpt}
                  </p>
                )}
                <Meta article={lead} lang={lang} />
              </div>

              {lead.image_url && (
                <Link href={withLang(lang, `/article/${lead.slug}`)} className="cat-lead-image" style={{ display: "block" }}>
                  <img
                    src={lead.image_url}
                    alt={lead.title}
                    style={{ width: "100%", height: "auto", aspectRatio: "16 / 10", objectFit: "cover", display: "block" }}
                  />
                </Link>
              )}
            </div>

            {more.length > 0 && (
              <div className="cat-cards">
                {more.map((article: any) => (
                  <ArticleCard key={article.id} article={article} lang={lang} />
                ))}
              </div>
            )}
          </div>

          {side.length > 0 && (
            <div>
              {side.map((article: any, i: number) =>
                i === 0 ? (
                  <ArticleCard key={article.id} article={article} lang={lang} />
                ) : (
                  <TextCard key={article.id} article={article} lang={lang} />
                )
              )}
            </div>
          )}
        </div>
      )}

      <style>{`
        .cat-layout { display: grid; grid-template-columns: minmax(0, 3fr) minmax(0, 1fr); gap: 24px; margin-bottom: 60px; }
        .cat-layout.no-side { grid-template-columns: 1fr; }
        .cat-lead { display: grid; grid-template-columns: 1fr 2fr; gap: 24px; margin-bottom: 40px; }
        .cat-lead.no-image { grid-template-columns: 1fr; }
        .cat-cards { display: grid; grid-template-columns: repeat(4, 1fr); gap: 32px 24px; }
        @media (max-width: 1023px) {
          .cat-layout { grid-template-columns: 1fr; }
          .cat-lead { grid-template-columns: 1fr; }
          .cat-lead-image { order: -1; }
          .cat-cards { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 600px) {
          .cat-cards { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}