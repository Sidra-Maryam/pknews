import Link from "next/link";
import { Lang, text, withLang } from "../../lib/i18n";
import { pages, PageKey, CONTACT_EMAIL } from "../../lib/pages";

export default function InfoPage({ page, lang }: { page: PageKey; lang: Lang }) {
  const content = pages[lang][page];
  const t = text[lang];

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "40px 20px 60px" }}>
      <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 5vw, 40px)", lineHeight: "1.2", color: "#1a1a1a", marginBottom: "12px" }}>
        {content.title}
      </h1>

      {content.updated && (
        <p style={{ fontFamily: "system-ui", fontSize: "13px", color: "#777777", marginBottom: "12px" }}>
          {content.updated}
        </p>
      )}

      <div style={{ borderTop: "1px solid #e0e0e0", margin: "20px 0 28px" }} />

      {content.intro && (
        <p style={{ fontFamily: "'Merriweather', serif", fontSize: "16px", color: "#333333", lineHeight: "1.9", marginBottom: "28px" }}>
          {content.intro}
        </p>
      )}

      {content.sections.map((section) => (
        <div key={section.heading} style={{ marginBottom: "28px" }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", color: "#1a1a1a", marginBottom: "10px" }}>
            {section.heading}
          </h2>
          {section.body.map((paragraph, i) => (
            <p key={i} style={{ fontFamily: "'Merriweather', serif", fontSize: "15px", color: "#333333", lineHeight: "1.9", marginBottom: "10px" }}>
              {paragraph}
            </p>
          ))}
        </div>
      ))}

      {content.emailLabel && (
        <p style={{ fontFamily: "system-ui", fontSize: "15px", color: "#1a1a1a", marginBottom: "28px" }}>
          {content.emailLabel}:{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} dir="ltr" style={{ color: "#c0392b", textDecoration: "none" }}>
            {CONTACT_EMAIL}
          </a>
        </p>
      )}

      <div style={{ marginTop: "40px", borderTop: "1px solid #e0e0e0", paddingTop: "24px" }}>
        <Link href={withLang(lang, "/")} style={{ color: "#c0392b", fontFamily: "system-ui", fontSize: "14px", textDecoration: "none" }}>
          {t.backHome}
        </Link>
      </div>
    </div>
  );
}