"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import EditorSidebar from "../../../components/EditorSidebar";

type Lang = "en" | "ur";

const sections: { lang: Lang; title: string; placeholder: string }[] = [
  { lang: "en", title: "English breaking news", placeholder: "Type breaking news text..." },
  { lang: "ur", title: "Urdu breaking news", placeholder: "فوری خبر یہاں لکھیں..." },
];

export default function BreakingNewsManager() {
  const router = useRouter();
  const API = process.env.NEXT_PUBLIC_API_URL;
  const [news, setNews] = useState<Record<Lang, any[]>>({ en: [], ur: [] });
  const [texts, setTexts] = useState<Record<Lang, string>>({ en: "", ur: "" });
  const [loading, setLoading] = useState<Lang | null>(null);
  const [error, setError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const [en, ur] = await Promise.all([
        fetch(`${API}/api/breaking?lang=en`).then((r) => r.json()),
        fetch(`${API}/api/breaking?lang=ur`).then((r) => r.json()),
      ]);
      setNews({
        en: Array.isArray(en) ? en : [],
        ur: Array.isArray(ur) ? ur : [],
      });
    } catch {
      setError("Failed to load breaking news");
    }
  };

  const handleAdd = async (lang: Lang) => {
    const text = texts[lang].trim();
    if (!text) return;
    setLoading(lang);
    setError("");
    try {
      const res = await fetch(`${API}/api/breaking`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ text, lang }),
      });
      if (res.status === 401) {
        router.push("/editor/login");
        return;
      }
      if (!res.ok) {
        const data = await res.json();
        setError(data.message || "Failed to add");
        return;
      }
      setTexts({ ...texts, [lang]: "" });
      fetchNews();
    } catch {
      setError("Failed to add");
    } finally {
      setLoading(null);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Remove this breaking news?")) return;
    try {
      const res = await fetch(`${API}/api/breaking/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (res.status === 401) {
        router.push("/editor/login");
        return;
      }
      fetchNews();
    } catch {
      setError("Failed to delete");
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#f9f9f9" }}>
      <EditorSidebar onToggle={(open) => setSidebarOpen(open)} />

      <div style={{ flex: 1, padding: "32px", marginLeft: sidebarOpen ? "220px" : "56px", transition: "margin-left 0.2s" }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", color: "#1a1a1a", marginBottom: "24px" }}>Breaking News</h1>

        {error && (
          <p style={{ backgroundColor: "#fef2f2", color: "#c0392b", padding: "10px", fontFamily: "system-ui", fontSize: "13px", marginBottom: "16px", border: "1px solid #fecaca" }}>{error}</p>
        )}

        {sections.map(({ lang, title, placeholder }) => {
          const isUrdu = lang === "ur";
          const urduFont = isUrdu ? { fontFamily: "'Noto Nastaliq Urdu', serif", lineHeight: "2" } : {};

          return (
            <div key={lang} style={{ marginBottom: "40px" }}>
              <h2 style={{ fontFamily: "system-ui", fontSize: "16px", fontWeight: "700", color: "#1a1a1a", marginBottom: "12px" }}>{title}</h2>

              <div style={{ backgroundColor: "#ffffff", padding: "24px", border: "1px solid #e0e0e0", marginBottom: "16px" }}>
                <div style={{ display: "flex", gap: "12px" }}>
                  <input
                    type="text"
                    dir={isUrdu ? "rtl" : "ltr"}
                    value={texts[lang]}
                    onChange={(e) => setTexts({ ...texts, [lang]: e.target.value })}
                    onKeyDown={(e) => e.key === "Enter" && handleAdd(lang)}
                    placeholder={placeholder}
                    style={{ flex: 1, minWidth: 0, padding: "10px", border: "1px solid #e0e0e0", fontFamily: "system-ui", fontSize: "14px", outline: "none", ...urduFont }}
                  />
                  <button
                    onClick={() => handleAdd(lang)}
                    disabled={loading === lang}
                    style={{ padding: "10px 20px", backgroundColor: "#c0392b", color: "#ffffff", border: "none", fontFamily: "system-ui", fontSize: "14px", cursor: "pointer" }}
                  >
                    {loading === lang ? "Adding..." : "Add"}
                  </button>
                </div>
              </div>

              <div style={{ backgroundColor: "#ffffff", border: "1px solid #e0e0e0" }}>
                {news[lang].length === 0 ? (
                  <p style={{ padding: "24px", fontFamily: "system-ui", color: "#555555", fontSize: "14px" }}>No {isUrdu ? "Urdu" : "English"} breaking news yet.</p>
                ) : (
                  news[lang].map((item) => (
                    <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", padding: "16px 20px", borderBottom: "1px solid #e0e0e0" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "12px", minWidth: 0 }}>
                        <div style={{ width: "8px", height: "8px", backgroundColor: "#c0392b", borderRadius: "50%", flexShrink: 0 }} />
                        <span dir={isUrdu ? "rtl" : "ltr"} style={{ fontFamily: "system-ui", fontSize: "14px", color: "#1a1a1a", ...urduFont }}>{item.text}</span>
                      </div>
                      <button
                        onClick={() => handleDelete(item.id)}
                        style={{ color: "#c0392b", background: "none", border: "none", cursor: "pointer", fontFamily: "system-ui", fontSize: "13px", flexShrink: 0 }}
                      >
                        Remove
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}