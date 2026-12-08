"use client";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import Placeholder from "@tiptap/extension-placeholder";
import Image from "@tiptap/extension-image";

export default function RichTextEditor({
  content,
  onChange,
  rtl = false,
}: {
  content: string;
  onChange: (val: string) => void;
  rtl?: boolean;
}) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Placeholder.configure({ placeholder: "Write your article here..." }),
    ],
    content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  if (!editor) return null;

  const btn = (active: boolean) => ({
    padding: "5px 10px",
    border: "1px solid #e0e0e0",
    backgroundColor: active ? "#1a1a1a" : "#ffffff",
    color: active ? "#ffffff" : "#1a1a1a",
    cursor: "pointer",
    fontFamily: "system-ui",
    fontSize: "13px",
    borderRadius: "2px",
    minWidth: "32px",
  });

  const insertText = (text: string) => {
    editor.chain().focus().insertContent(text).run();
  };
  const addImage = () => {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = "image/jpeg,image/png,image/webp";
  input.onchange = async () => {
    const file = input.files?.[0];
    if (!file) return;
    const form = new FormData();
    form.append("image", file);
    const res = await fetch(process.env.NEXT_PUBLIC_API_URL + "/api/editor/upload", {
      method: "POST",
      credentials: "include",
      body: form,
    });
    const data = await res.json();
    if (res.ok) editor.chain().focus().setImage({ src: data.url }).run();
    else alert(data.message || "Upload failed");
  };
  input.click();
};
  return (
    <div style={{ border: "1px solid #e0e0e0", backgroundColor: "#ffffff" }}>

      {/* Toolbar */}
      <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "4px",
        padding: "10px",
        borderBottom: "1px solid #e0e0e0",
        backgroundColor: "#f9f9f9",
      }}>
        {/* Text formatting */}
        <button type="button" onClick={() => editor.chain().focus().toggleBold().run()} style={btn(editor.isActive("bold"))}><b>B</b></button>
        <button type="button" onClick={() => editor.chain().focus().toggleItalic().run()} style={btn(editor.isActive("italic"))}><i>I</i></button>
        <button type="button" onClick={() => editor.chain().focus().toggleUnderline().run()} style={btn(editor.isActive("underline"))}><u>U</u></button>

        <div style={{ width: "1px", backgroundColor: "#e0e0e0", margin: "0 2px" }} />

        {/* Headings */}
        <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} style={btn(editor.isActive("heading", { level: 2 }))}>H2</button>
        <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} style={btn(editor.isActive("heading", { level: 3 }))}>H3</button>

        <div style={{ width: "1px", backgroundColor: "#e0e0e0", margin: "0 2px" }} />

        {/* Quote marks — insert characters */}
        <button type="button" onClick={() => insertText("\u201C")} style={btn(false)} title="Opening quote">&ldquo;</button>
        <button type="button" onClick={() => insertText("\u201D")} style={btn(false)} title="Closing quote">&rdquo;</button>

        {/* Block quote */}
        <button type="button" onClick={() => editor.chain().focus().toggleBlockquote().run()} style={btn(editor.isActive("blockquote"))} title="Block quote">❝ Block</button>

        <div style={{ width: "1px", backgroundColor: "#e0e0e0", margin: "0 2px" }} />

        {/* Lists */}
        <button type="button" onClick={() => editor.chain().focus().toggleBulletList().run()} style={btn(editor.isActive("bulletList"))}>• List</button>
        <button type="button" onClick={() => editor.chain().focus().toggleOrderedList().run()} style={btn(editor.isActive("orderedList"))}>1. List</button>

        <div style={{ width: "1px", backgroundColor: "#e0e0e0", margin: "0 2px" }} />
        {/* Image */}
        <button type="button" onClick={addImage} style={btn(false)}>Image</button>
        <div style={{ width: "1px", backgroundColor: "#e0e0e0", margin: "0 2px" }} />
        {/* Alignment */}
        <button type="button" onClick={() => editor.chain().focus().setTextAlign("left").run()} style={btn(editor.isActive({ textAlign: "left" }))}>Left</button>
        <button type="button" onClick={() => editor.chain().focus().setTextAlign("center").run()} style={btn(editor.isActive({ textAlign: "center" }))}>Center</button>
        <button type="button" onClick={() => editor.chain().focus().setTextAlign("right").run()} style={btn(editor.isActive({ textAlign: "right" }))}>Right</button>

        <div style={{ width: "1px", backgroundColor: "#e0e0e0", margin: "0 2px" }} />

        {/* Undo/Redo */}
        <button type="button" onClick={() => editor.chain().focus().undo().run()} style={btn(false)}>↩ Undo</button>
        <button type="button" onClick={() => editor.chain().focus().redo().run()} style={btn(false)}>↪ Redo</button>
      </div>

      {/* Editor area */}
      <div dir={rtl ? "rtl" : "ltr"}>
        <EditorContent
          editor={editor}
            style={{
              padding: "20px",
              minHeight: "400px",
              fontFamily: rtl ? "'Noto Nastaliq Urdu', serif" : "'Merriweather', serif",
              fontSize: "15px",
              lineHeight: rtl ? "2.2" : "1.8",
            }}
        />
      </div>

      <style>{`
        .tiptap { outline: none; }
        .tiptap p { margin-bottom: 16px; }
        .tiptap h2 { font-family: 'Playfair Display', serif; font-size: 26px; margin: 24px 0 12px; }
        .tiptap h3 { font-family: 'Playfair Display', serif; font-size: 20px; margin: 20px 0 10px; }
        .tiptap blockquote { border-left: 3px solid #c0392b; margin: 20px 0; padding: 12px 20px; color: #555555; font-style: italic; }
        .tiptap ul { padding-left: 24px; margin-bottom: 16px; }
        .tiptap ol { padding-left: 24px; margin-bottom: 16px; }
        .tiptap img { max-width: 100%; height: auto; }
        .tiptap p.is-editor-empty:first-child::before { color: #aaaaaa; content: attr(data-placeholder); float:  inline-start; height: 0; pointer-events: none; }
      `}</style>
    </div>
  );
}