import ArticleCard from "../ArticleCard";
import { Lang, text } from "../../lib/i18n";

async function searchArticles(q: string, lang: Lang) {
  if (!q) return [];
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/articles/search?q=${encodeURIComponent(q)}&lang=${lang}`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export default async function SearchPage({ query, lang }: { query: string; lang: Lang }) {
  const t = text[lang];
  const articles = await searchArticles(query, lang);

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "32px 20px 0" }}>
      <div style={{ borderTop: "2px solid #1a1a1a", paddingTop: "16px", marginBottom: "60px" }}>
        <h1 style={{ fontFamily: "system-ui", fontSize: "16px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", color: "#1a1a1a", marginBottom: "8px" }}>
          {query ? t.resultsFor(query) : t.search}
        </h1>
        {query && (
          <p style={{ fontFamily: "system-ui", fontSize: "13px", color: "#777777", marginBottom: "24px" }}>
            {t.found(articles.length)}
          </p>
        )}

        {!query ? (
          <p style={{ fontFamily: "system-ui", color: "#555555", padding: "20px 0 40px" }}>{t.searchPrompt}</p>
        ) : articles.length === 0 ? (
          <p style={{ fontFamily: "system-ui", color: "#555555", padding: "20px 0 40px" }}>{t.noResults}</p>
        ) : (
          <div className="news-grid">
            {articles.map((article: any) => (
              <ArticleCard key={article.id} article={article} lang={lang} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}