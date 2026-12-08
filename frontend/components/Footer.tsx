"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { categories, text, withLang, Lang } from "../lib/i18n";

const infoPaths = ["/about", "/contact", "/privacy"];

export default function Footer() {
  const pathname = usePathname() || "/";
  const lang: Lang = pathname === "/ur" || pathname.startsWith("/ur/") ? "ur" : "en";
  const t = text[lang];

  return (
    <footer className="site-footer" style={{ backgroundColor: "#111111", color: "#cccccc", marginTop: "60px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 20px" }}>

        <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "40px", marginBottom: "40px" }}>
          <div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", color: "#ffffff", fontSize: "22px", marginBottom: "12px" }}>{t.siteName}</h3>
            <p style={{ fontFamily: "system-ui", fontSize: "13px", lineHeight: "1.7", color: "#aaaaaa" }}>
              {t.footerTagline}
            </p>
          </div>

          <div>
            <h4 style={{ fontFamily: "system-ui", color: "#ffffff", fontSize: "14px", marginBottom: "12px", textTransform: "uppercase" }}>{t.footerCategories}</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {categories.map((cat) => (
                <Link key={cat.slug} href={withLang(lang, `/category/${cat.slug}`)} style={{ color: "#aaaaaa", textDecoration: "none", fontFamily: "system-ui", fontSize: "13px" }}>
                  {cat[lang]}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ fontFamily: "system-ui", color: "#ffffff", fontSize: "14px", marginBottom: "12px", textTransform: "uppercase" }}>{t.footerCompany}</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {t.footerLinks.map((item, i) => (
                <Link key={item} href={withLang(lang, infoPaths[i])} style={{ color: "#aaaaaa", textDecoration: "none", fontFamily: "system-ui", fontSize: "13px" }}>
                  {item}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-copy" style={{ borderTop: "1px solid #333333", paddingTop: "20px", fontFamily: "system-ui", fontSize: "12px", color: "#777777" }}>
          {t.copyright}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}