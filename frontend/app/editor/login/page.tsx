"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function EditorLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch(process.env.NEXT_PUBLIC_API_URL + "/api/editor/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        router.push("/editor/dashboard");
      } else {
        setError(data.message || "Login failed");
      }
    } catch (err) {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#f5f5f0",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}>
      <div style={{
        backgroundColor: "#ffffff",
        padding: "40px",
        width: "100%",
        maxWidth: "400px",
        border: "1px solid #e0e0e0",
      }}>
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "28px",
          marginBottom: "8px",
          color: "#1a1a1a",
        }}>Editor Login</h1>
        <p style={{
          fontFamily: "system-ui",
          fontSize: "14px",
          color: "#555555",
          marginBottom: "32px",
        }}>PKNews Editor Panel</p>

        {error && (
          <p style={{
            backgroundColor: "#fef2f2",
            color: "#c0392b",
            padding: "10px",
            fontFamily: "system-ui",
            fontSize: "13px",
            marginBottom: "16px",
            border: "1px solid #fecaca",
          }}>{error}</p>
        )}

        <div style={{ marginBottom: "16px" }}>
          <label style={{
            display: "block",
            fontFamily: "system-ui",
            fontSize: "13px",
            color: "#1a1a1a",
            marginBottom: "6px",
          }}>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              border: "1px solid #e0e0e0",
              fontFamily: "system-ui",
              fontSize: "14px",
              outline: "none",
            }}
          />
        </div>

        <div style={{ marginBottom: "24px" }}>
          <label style={{
            display: "block",
            fontFamily: "system-ui",
            fontSize: "13px",
            color: "#1a1a1a",
            marginBottom: "6px",
          }}>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              border: "1px solid #e0e0e0",
              fontFamily: "system-ui",
              fontSize: "14px",
              outline: "none",
            }}
          />
        </div>

        <button
          onClick={handleLogin}
          disabled={loading}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#c0392b",
            color: "#ffffff",
            border: "none",
            fontFamily: "system-ui",
            fontSize: "14px",
            cursor: loading ? "not-allowed" : "pointer",
            opacity: loading ? 0.7 : 1,
          }}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </div>
    </div>
  );
}