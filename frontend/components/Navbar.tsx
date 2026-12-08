"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { categories, text, withLang, Lang } from "../lib/i18n";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname() || "/";
  const lang: Lang = pathname === "/ur" || pathname.startsWith("/ur/") ? "ur" : "en";
  const t = text[lang];
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  // where the language button goes: same category page if on one, else the other home page
  const rest = lang === "ur" ? pathname.slice(3) || "/" : pathname;
  const samePage =
    rest.startsWith("/category/") || ["/about", "/contact", "/privacy"].includes(rest);
  const switchHref =
    lang === "ur" ? (samePage ? rest : "/") : samePage ? `/ur${rest}` : "/ur";

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    setMenuOpen(false);
    router.push(`${withLang(lang, "/search")}?q=${encodeURIComponent(q)}`);
  };

  const searchForm = (
    <form onSubmit={handleSearch} style={{ display: "flex" }}>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={t.search}
        style={{
          padding: "8px 10px",
          border: "1px solid #444444",
          backgroundColor: "#1a1a1a",
          color: "#ffffff",
          fontFamily: "system-ui",
          fontSize: "13px",
          outline: "none",
          width: "100%",
          minWidth: 0,
        }}
      />
      <button
        type="submit"
        style={{
          padding: "8px 14px",
          backgroundColor: "#c0392b",
          color: "#ffffff",
          border: "none",
          fontFamily: "system-ui",
          fontSize: "13px",
          cursor: "pointer",
        }}
      >
        {t.go}
      </button>
    </form>
  );

  return (
    <nav style={{ backgroundColor: "#111111" }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "0 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: "60px",
        gap: "20px",
      }}>
        <Link href={withLang(lang, "/")} style={{
          color: "#ffffff",
          textDecoration: "none",
          fontFamily: "'Playfair Display', serif",
          fontSize: "22px",
          fontWeight: "700",
          whiteSpace: "nowrap",
        }}>
          {t.siteName}
        </Link>

        {/* Desktop menu */}
        <div style={{ display: "flex", gap: "24px" }} className="desktop-menu">
          {categories.map((cat) => (
            <Link key={cat.slug} href={withLang(lang, `/category/${cat.slug}`)} style={{
              color: "#cccccc",
              textDecoration: "none",
              fontFamily: "system-ui, sans-serif",
              fontSize: "14px",
            }}>
              {cat[lang]}
            </Link>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {/* Desktop search */}
          <div className="desktop-search" style={{ width: "220px" }}>
            {searchForm}
          </div>

          {/* Language button */}
          <Link
            href={switchHref}
            className="lang-switch"
            style={{
              color: "#ffffff",
              border: "1px solid #555555",
              padding: "10px 14px",
              textDecoration: "none",
              fontFamily: lang === "en" ? "'Noto Nastaliq Urdu', serif" : "system-ui, sans-serif",
              fontSize: lang === "en" ? "15px" : "13px",
              lineHeight: "1.2",
              whiteSpace: "nowrap",
            }}
          >
            {t.switchLabel}
          </Link>

          {/* Hamburger button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="hamburger"
            aria-label="Menu"
            style={{
              display: "none",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "4px",
            }}
          >
            <div style={{ width: "22px", height: "2px", backgroundColor: "#ffffff", margin: "5px 0" }} />
            <div style={{ width: "22px", height: "2px", backgroundColor: "#ffffff", margin: "5px 0" }} />
            <div style={{ width: "22px", height: "2px", backgroundColor: "#ffffff", margin: "5px 0" }} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          backgroundColor: "#1a1a1a",
          padding: "16px 20px",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }} className="mobile-menu">
          {searchForm}
          {categories.map((cat) => (
            <Link key={cat.slug} href={withLang(lang, `/category/${cat.slug}`)}
              onClick={() => setMenuOpen(false)}
              style={{
                color: "#cccccc",
                textDecoration: "none",
                fontFamily: "system-ui",
                fontSize: "15px",
              }}>
              {cat[lang]}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 1023px) {
          .desktop-menu { display: none !important; }
          .desktop-search { display: none !important; }
          .hamburger { display: block !important; }
        }
      `}</style>
    </nav>
  );
}