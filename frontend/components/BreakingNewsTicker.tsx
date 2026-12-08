"use client";
import { useEffect, useState } from "react";
import { Lang } from "../lib/i18n";

export default function BreakingNewsTicker({ lang = "en" }: { lang?: Lang }) {
  const [news, setNews] = useState<any[]>([]);
  const isUrdu = lang === "ur";

  useEffect(() => {
    setNews([]);
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/breaking?lang=${lang}`)
      .then((res) => res.json())
      .then((data) => setNews(Array.isArray(data) ? data : []))
      .catch(() => {});
  }, [lang]);

  if (news.length === 0) return null;

  const tickerText = news.map((n) => n.text).join("   •   ");

  return (
    <div style={{
      backgroundColor: "#c0392b",
      color: "#ffffff",
      display: "flex",
      alignItems: "center",
      height: isUrdu ? "48px" : "36px",
      overflow: "hidden",
    }}>
      {/* Label */}
      <div style={{
        backgroundColor: "#1a1a1a",
        padding: "0 16px",
        height: "100%",
        display: "flex",
        alignItems: "center",
        flexShrink: 0,
        fontFamily: "system-ui",
        fontSize: isUrdu ? "13px" : "12px",
        fontWeight: "700",
        letterSpacing: isUrdu ? "0" : "1px",
        textTransform: "uppercase",
        whiteSpace: "nowrap",
      }}>
        {isUrdu ? "فوری خبر" : "Breaking"}
      </div>

      {/* Scrolling text */}
      <div style={{ overflow: "hidden", flex: 1, height: "100%", display: "flex", alignItems: "center", direction: "ltr" }}>
        <div
          dir={isUrdu ? "rtl" : "ltr"}
          style={{
            display: "inline-block",
            whiteSpace: "nowrap",
            fontFamily: "system-ui",
            fontSize: "13px",
            lineHeight: isUrdu ? "2" : "normal",
            animation: `${isUrdu ? "ticker-ur" : "ticker"} 60s linear infinite`,
          }}
        >
          {tickerText}
        </div>
      </div>

      <style>{`
        @keyframes ticker {
          0% { transform: translateX(100vw); }
          100% { transform: translateX(-100%); }
        }
        @keyframes ticker-ur {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100vw); }
        }
      `}</style>
    </div>
  );
}