"use client";
import { useState } from "react";

export default function ImageUpload({ value, onChange }: { value: string; onChange: (url: string) => void }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const form = new FormData();
      form.append("image", file);
      const res = await fetch(process.env.NEXT_PUBLIC_API_URL + "/api/editor/upload", {
        method: "POST",
        credentials: "include",
        body: form,
      });
      const data = await res.json();
      if (res.ok) onChange(data.url);
      else setError(data.message || "Upload failed");
    } catch {
      setError("Upload failed");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div>
      {value && (
        <div style={{ marginBottom: "12px" }}>
          <img src={value} alt="" style={{ maxWidth: "100%", height: "auto", maxHeight: "240px", border: "1px solid #e0e0e0" }} />
          <button type="button" onClick={() => onChange("")} style={{ display: "block", marginTop: "8px", background: "none", border: "none", color: "#c0392b", cursor: "pointer", fontFamily: "system-ui", fontSize: "13px", padding: 0 }}>
            Remove image
          </button>
        </div>
      )}
      <input type="file" accept="image/jpeg,image/png,image/webp" onChange={handleFile} disabled={uploading} style={{ fontFamily: "system-ui", fontSize: "13px" }} />
      {uploading && <p style={{ fontFamily: "system-ui", fontSize: "13px", color: "#555555", marginTop: "6px" }}>Uploading...</p>}
      {error && <p style={{ fontFamily: "system-ui", fontSize: "13px", color: "#c0392b", marginTop: "6px" }}>{error}</p>}
    </div>
  );
}