"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import EditorSidebar from "../../../components/EditorSidebar";

export default function Dashboard() {
  const router = useRouter();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      const res = await fetch(process.env.NEXT_PUBLIC_API_URL + "/api/editor/articles", {
        credentials: "include",
      });
      if (res.status === 401) {
        router.push("/editor/login");
        return;
      }
      const data = await res.json();
      setArticles(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this article?")) return;
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/editor/articles/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      fetchArticles();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#f9f9f9" }}>
      <EditorSidebar onToggle={(open) => setSidebarOpen(open)} />

      <div style={{ flex: 1, padding: "32px", marginLeft: sidebarOpen ? "220px" : "56px", transition: "margin-left 0.2s" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", color: "#1a1a1a" }}>All Articles</h1>
          <Link href="/editor/new" style={{ backgroundColor: "#c0392b", color: "#ffffff", padding: "10px 20px", textDecoration: "none", fontFamily: "system-ui", fontSize: "14px" }}>+ New Article</Link>
        </div>

        {loading ? (
          <p style={{ fontFamily: "system-ui", color: "#555555" }}>Loading...</p>
        ) : articles.length === 0 ? (
          <p style={{ fontFamily: "system-ui", color: "#555555" }}>No articles yet. Create your first one!</p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse", backgroundColor: "#ffffff" }}>
            <thead>
              <tr style={{ borderBottom: "2px solid #e0e0e0" }}>
                {["Title", "Category", "Status", "Date", "Actions"].map((h) => (
                  <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontFamily: "system-ui", fontSize: "13px", color: "#555555" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {articles.map((article: any) => (
                <tr key={article.id} style={{ borderBottom: "1px solid #e0e0e0" }}>
                  <td style={{ padding: "12px 16px", fontFamily: "system-ui", fontSize: "14px", color: "#1a1a1a" }}>{article.title}</td>
                  <td style={{ padding: "12px 16px", fontFamily: "system-ui", fontSize: "13px", color: "#555555" }}>{article.category}</td>
                  <td style={{ padding: "12px 16px" }}>
                    <span style={{ padding: "3px 8px", fontSize: "12px", fontFamily: "system-ui", backgroundColor: article.is_published ? "#dcfce7" : "#fef9c3", color: article.is_published ? "#166534" : "#854d0e" }}>
                      {article.is_published ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td style={{ padding: "12px 16px", fontFamily: "system-ui", fontSize: "13px", color: "#555555" }}>
                    {article.created_at ? new Date(article.created_at).toLocaleDateString() : ""}
                  </td>
                  <td style={{ padding: "12px 16px", display: "flex", gap: "8px" }}>
                    <Link href={`/editor/edit/${article.id}`} style={{ color: "#1a1a1a", fontFamily: "system-ui", fontSize: "13px" }}>Edit</Link>
                    <button onClick={() => handleDelete(article.id)} style={{ color: "#c0392b", background: "none", border: "none", cursor: "pointer", fontFamily: "system-ui", fontSize: "13px" }}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}