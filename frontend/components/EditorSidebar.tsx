"use client";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";

export default function EditorSidebar({ onToggle }: { onToggle?: (open: boolean) => void }) {
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    // Check if logged in
    fetch(process.env.NEXT_PUBLIC_API_URL + "/api/editor/me", { credentials: "include" })
      .then((res) => {
        if (res.status === 401) {
          router.push("/editor/login");
        } else {
          setChecking(false);
        }
      })
      .catch(() => router.push("/editor/login"));
  }, []);

  const handleLogout = async () => {
    await fetch(process.env.NEXT_PUBLIC_API_URL + "/api/editor/logout", {
      method: "POST",
      credentials: "include",
    });
    router.push("/editor/login");
  };

  const links = [
    {
      href: "/editor/dashboard",
      label: "Articles",
      icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
    },
    {
      href: "/editor/new",
      label: "New Article",
      icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
    },
    {
      href: "/editor/breaking",
      label: "Breaking News",
      icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>,
    },
  ];

  if (checking) return (
    <div style={{ width: "220px", backgroundColor: "#111111", height: "100vh", position: "fixed", top: 0, left: 0 }} />
  );

  return (
    <div style={{
      width: sidebarOpen ? "220px" : "56px",
      backgroundColor: "#111111",
      padding: sidebarOpen ? "32px 20px" : "32px 0",
      display: "flex",
      flexDirection: "column",
      gap: "8px",
      flexShrink: 0,
      position: "fixed",
      top: 0,
      left: 0,
      height: "100vh",
      transition: "width 0.2s",
      overflowX: "hidden",
      zIndex: 100,
    }}>
      {/* Toggle */}
      <button onClick={() => { const next = !sidebarOpen; setSidebarOpen(next); onToggle?.(next); }} style={{ background: "none", border: "none", cursor: "pointer", padding: "0 0 24px 0", display: "flex", alignItems: "center", justifyContent: sidebarOpen ? "flex-start" : "center", gap: "10px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "4px", flexShrink: 0 }}>
          <div style={{ width: "18px", height: "2px", backgroundColor: "#ffffff" }} />
          <div style={{ width: "18px", height: "2px", backgroundColor: "#ffffff" }} />
          <div style={{ width: "18px", height: "2px", backgroundColor: "#ffffff" }} />
        </div>
        {sidebarOpen && <span style={{ fontFamily: "'Playfair Display', serif", color: "#ffffff", fontSize: "18px", whiteSpace: "nowrap" }}>PKNews</span>}
      </button>

      {/* Links */}
      {links.map((link) => {
        const active = pathname === link.href;
        return (
          <Link key={link.href} href={link.href} style={{
            color: active ? "#ffffff" : "#cccccc",
            textDecoration: "none",
            fontFamily: "system-ui",
            fontSize: "14px",
            padding: sidebarOpen ? "8px 12px" : "8px 0",
            backgroundColor: active ? "#c0392b" : "transparent",
            display: "flex",
            alignItems: "center",
            justifyContent: sidebarOpen ? "flex-start" : "center",
            gap: "10px",
            whiteSpace: "nowrap",
          }}>
            <span style={{ flexShrink: 0 }}>{link.icon}</span>
            {sidebarOpen && link.label}
          </Link>
        );
      })}

      {/* Logout */}
      <button onClick={handleLogout} style={{
        marginTop: "auto",
        background: "none",
        border: "1px solid #555555",
        color: "#cccccc",
        padding: sidebarOpen ? "8px 12px" : "8px 0",
        cursor: "pointer",
        fontFamily: "system-ui",
        fontSize: "14px",
        display: "flex",
        alignItems: "center",
        justifyContent: sidebarOpen ? "flex-start" : "center",
        gap: "10px",
        whiteSpace: "nowrap",
      }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#cccccc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
        {sidebarOpen && "Logout"}
      </button>
    </div>
  );
}