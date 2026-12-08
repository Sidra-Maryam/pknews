import Link from "next/link";
import { Lang, text, withLang } from "../lib/i18n";

function timeAgo(date: string, lang: Lang) {
  if (!date) return "";
  const t = text[lang];
  const mins = Math.floor((Date.now() - new Date(date).getTime()) / 60000);
  if (mins < 1) return t.justNow;
  if (mins < 60) return t.minsAgo(mins);
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return t.hrsAgo(hrs);
  const days = Math.floor(hrs / 24);
  if (days < 7) return t.daysAgo(days);
  return new Date(date).toLocaleDateString(lang === "ur" ? "ur-PK" : "en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export function Meta({ article, lang = "en" }: { article: any; lang?: Lang }) {
  return (
    <div className="meta" style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "12px", fontFamily: "system-ui", fontSize: "10px", color: "#777777" }}>      <span>{timeAgo(article.published_at, lang)}</span>
      {article.category && (
        <>
          <span style={{ width: "1px", height: "16px", backgroundColor: "#999999" }} />
          <span>{article.category}</span>
        </>
      )}
    </div>
  );
}

export function TextCard({ article, lang = "en", noTop = false }: { article: any; lang?: Lang; noTop?: boolean }) {
  return (
    <div style={{ borderBottom: "1px solid #e0e0e0", paddingBottom: "20px", marginTop: noTop ? 0 : "20px" }}>
      <Link href={withLang(lang, `/article/${article.slug}`)} className="card-title">
        <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", lineHeight: "1.3", marginBottom: "8px" }}>
          {article.title}
        </h3>
      </Link>
      {article.excerpt && (
        <p style={{ fontFamily: "'Merriweather', serif", fontSize: "14px", color: "#555555", lineHeight: "1.6" }}>
          {article.excerpt}
        </p>
      )}
      <Meta article={article} lang={lang} />
    </div>
  );
}

export default function ArticleCard({ article, lang = "en", titleSize = 20 }: { article: any; lang?: Lang; titleSize?: number }) {
  const href = withLang(lang, `/article/${article.slug}`);
  return (
    <div style={{ borderBottom: "1px solid #e0e0e0", paddingBottom: "20px" }}>
      {article.image_url && (
        <Link href={href} style={{ display: "block", marginBottom: "14px" }}>
          <img
            src={article.image_url}
            alt={article.title}
            style={{ width: "100%", height: "auto", aspectRatio: "3 / 2", objectFit: "cover", display: "block" }}
          />
        </Link>
      )}
      <Link href={href} className="card-title">
        <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: `${titleSize}px`, lineHeight: "1.3", marginBottom: "8px" }}>
          {article.title}
        </h3>
      </Link>
      {article.excerpt && (
        <p style={{ fontFamily: "'Merriweather', serif", fontSize: "14px", color: "#555555", lineHeight: "1.6" }}>
          {article.excerpt}
        </p>
      )}
      <Meta article={article} lang={lang} />
    </div>
  );
}