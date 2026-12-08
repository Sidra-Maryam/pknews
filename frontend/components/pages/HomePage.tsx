import Link from "next/link";
import ArticleCard, { Meta, TextCard } from "../ArticleCard";
import { Lang, text, withLang } from "../../lib/i18n";

async function getArticles(lang: Lang) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/articles?lang=${lang}`, {
      next: { revalidate: 60 },
    });
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export default async function HomePage({ lang }: { lang: Lang }) {
  const t = text[lang];
  const articles = await getArticles(lang);

  const hero = articles.find((a: any) => a.placement === "hero") || articles[0];
  const rest = articles.filter((a: any) => a.id !== hero?.id);
  const featured = rest.filter((a: any) => a.placement === "featured").slice(0, 2);
  const sideArticles = rest.filter((a: any) => a.placement === "sidebar").slice(0, 3);
  const shownIds = new Set([...featured, ...sideArticles].map((a: any) => a.id));
  const gridArticles = rest.filter((a: any) => !shownIds.has(a.id));

  const columns = [featured.length > 0 && "1fr", "2fr", sideArticles.length > 0 && "1fr"]
    .filter(Boolean)
    .join(" ");

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 20px" }}>
      {articles.length === 0 ? (
        <p style={{ fontFamily: "system-ui", color: "#555555", padding: "60px 0" }}>{t.noArticles}</p>
      ) : (
        <>
          <div className="top-grid" style={{ display: "grid", gridTemplateColumns: columns, gap: "24px", margin: "32px 0 40px" }}>

            {featured.length > 0 && (
              <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                {featured.map((article: any) => (
                  <ArticleCard key={article.id} article={article} lang={lang} titleSize={22} />
                ))}
              </div>
            )}

            {hero && (
              <div className="col-hero">
                {hero.image_url && (
                  <Link href={withLang(lang, `/article/${hero.slug}`)} style={{ display: "block", marginBottom: "16px" }}>
                    <img
                      src={hero.image_url}
                      alt={hero.title}
                      style={{ width: "100%", height: "auto", aspectRatio: "16 / 9", objectFit: "cover", display: "block" }}
                    />
                  </Link>
                )}
                <Link href={withLang(lang, `/article/${hero.slug}`)} className="card-title">
                  <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(26px, 4vw, 40px)", lineHeight: "1.2", marginBottom: "12px" }}>
                    {hero.title}
                  </h1>
                </Link>
                {hero.excerpt && (
                  <p style={{ fontFamily: "'Merriweather', serif", fontSize: "16px", color: "#555555", lineHeight: "1.7" }}>
                    {hero.excerpt}
                  </p>
                )}
                <Meta article={hero} lang={lang} />
              </div>
            )}

            {sideArticles.length > 0 && (
              <div>
                {sideArticles.map((article: any, i: number) => (
                  <TextCard key={article.id} article={article} lang={lang} noTop={i === 0} />
                ))}
              </div>
            )}
          </div>

          {gridArticles.length > 0 && (
            <div style={{ borderTop: "2px solid #1a1a1a", paddingTop: "16px", marginBottom: "60px" }}>
              <h2 style={{ fontFamily: "system-ui", fontSize: "16px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", color: "#1a1a1a", marginBottom: "24px" }}>
                {t.moreNews}
              </h2>
              <div className="news-grid">
                {gridArticles.map((article: any) => (
                  <ArticleCard key={article.id} article={article} lang={lang} />
                ))}
              </div>
            </div>
          )}
        </>
      )}

      <style>{`
        .card-title { color: #1a1a1a; text-decoration: none; display: block; }
        .card-title:hover { color: #c0392b; }
        .news-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 32px 24px; }
        @media (max-width: 1023px) {
          .top-grid { grid-template-columns: 1fr !important; }
          .col-hero { order: -1; }
          .news-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 600px) {
          .news-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}