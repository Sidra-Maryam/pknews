"use client";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import EditorSidebar from "../../../../components/EditorSidebar";
import RichTextEditor from "../../../../components/RichTextEditor";
import ImageUpload from "../../../../components/ImageUpload";

export default function EditArticle() {
  const router = useRouter();
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [isPublished, setIsPublished] = useState(false);
  const [categories, setCategories] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [imageUrl, setImageUrl] = useState("");
  const [tags, setTags] = useState("");
  const [placement, setPlacement] = useState("grid");
  const [lang, setLang] = useState("en");

  const rtl = lang === "ur";

  useEffect(() => {
    fetch(process.env.NEXT_PUBLIC_API_URL + "/api/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data));

    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/editor/articles/${id}`, { credentials: "include" })
      .then((res) => {
        if (res.status === 401) {
          router.push("/editor/login");
          return null;
        }
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => {
        if (!data) return;
        setTitle(data.title || "");
        setContent(data.content || "");
        setExcerpt(data.excerpt || "");
        setCategoryId(data.category_id ? String(data.category_id) : "");
        setIsPublished(!!data.is_published);
        setImageUrl(data.image_url || "");
        setTags(data.tags || "");
        setPlacement(data.placement || "grid");
        setLang(data.lang || "en");
        setLoaded(true);
      })
      .catch(() => setError("Failed to load article"));
  }, [id]);

  const handleSubmit = async () => {
    if (!title || !content) {
      setError("Title and content are required");
      return;
    }
    setLoading(true);
    setError("");

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/editor/articles/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ title, content, excerpt, category_id: categoryId, is_published: isPublished, image_url: imageUrl, tags, placement, lang }),
      });
      const data = await res.json();

      if (res.ok) {
        router.push("/editor/dashboard");
      } else {
        setError(data.message || "Something went wrong");
      }
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const label = { display: "block", fontFamily: "system-ui", fontSize: "13px", color: "#1a1a1a", marginBottom: "6px" } as const;
  const input = { width: "100%", padding: "10px", border: "1px solid #e0e0e0", fontFamily: "system-ui", fontSize: "14px", outline: "none" } as const;

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#f9f9f9" }}>
      <EditorSidebar onToggle={(open) => setSidebarOpen(open)} />

      <div style={{ flex: 1, padding: "32px", marginLeft: sidebarOpen ? "220px" : "56px", transition: "margin-left 0.2s" }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", color: "#1a1a1a", marginBottom: "24px" }}>Edit Article</h1>

        {error && (
          <p style={{ backgroundColor: "#fef2f2", color: "#c0392b", padding: "10px", fontFamily: "system-ui", fontSize: "13px", marginBottom: "16px", border: "1px solid #fecaca" }}>{error}</p>
        )}

        {!loaded ? (
          <p style={{ fontFamily: "system-ui", color: "#555555" }}>Loading...</p>
        ) : (
          <div style={{ backgroundColor: "#ffffff", padding: "32px", border: "1px solid #e0e0e0" }}>
            <div style={{ marginBottom: "20px" }}>
              <label style={label}>Language</label>
              <select value={lang} onChange={(e) => setLang(e.target.value)} style={{ ...input, backgroundColor: "#ffffff" }}>
                <option value="en">English</option>
                <option value="ur">Urdu</option>
              </select>
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label style={label}>Title</label>
              <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} dir={rtl ? "rtl" : "ltr"} style={rtl ? { ...input, fontFamily: "'Noto Nastaliq Urdu', serif" } : input} />
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label style={label}>Excerpt (short summary)</label>
              <input type="text" value={excerpt} onChange={(e) => setExcerpt(e.target.value)} dir={rtl ? "rtl" : "ltr"} style={rtl ? { ...input, fontFamily: "'Noto Nastaliq Urdu', serif" } : input} />
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label style={label}>Tags (hidden, used for search only)</label>
              <input
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                dir="auto"
                placeholder="#election #pakistan #politics"
                style={input}
              />
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label style={label}>Category</label>
              <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} style={{ ...input, backgroundColor: "#ffffff" }}>
                <option value="">Select category</option>
                {categories.map((cat: any) => (
                  <option key={cat.id} value={String(cat.id)}>{rtl && cat.name_ur ? cat.name_ur : cat.name}</option>
                ))}
              </select>
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label style={label}>Position on homepage</label>
              <select value={placement} onChange={(e) => setPlacement(e.target.value)} style={{ ...input, backgroundColor: "#ffffff" }}>
                <option value="hero">Hero (main story)</option>
                <option value="featured">Featured (up to 2)</option>
                <option value="sidebar">Sidebar (up to 3)</option>
                <option value="grid">Grid (default)</option>
              </select>
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label style={label}>Featured Image</label>
              <ImageUpload value={imageUrl} onChange={setImageUrl} />
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label style={label}>Content</label>
              <RichTextEditor content={content} onChange={setContent} rtl={rtl} />
            </div>

            <div style={{ marginBottom: "24px", display: "flex", alignItems: "center", gap: "10px" }}>
              <input type="checkbox" id="publish" checked={isPublished} onChange={(e) => setIsPublished(e.target.checked)} />
              <label htmlFor="publish" style={{ fontFamily: "system-ui", fontSize: "14px", color: "#1a1a1a" }}>Published</label>
            </div>

            <div style={{ display: "flex", gap: "12px" }}>
              <button onClick={handleSubmit} disabled={loading} style={{ padding: "12px 24px", backgroundColor: "#c0392b", color: "#ffffff", border: "none", fontFamily: "system-ui", fontSize: "14px", cursor: "pointer" }}>
                {loading ? "Saving..." : "Update Article"}
              </button>
              <Link href="/editor/dashboard" style={{ padding: "12px 24px", border: "1px solid #e0e0e0", fontFamily: "system-ui", fontSize: "14px", color: "#555555", textDecoration: "none" }}>
                Cancel
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}