import { useId, useState } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import { TableKit } from "@tiptap/extension-table";
import TextAlign from "@tiptap/extension-text-align";
import DOMPurify from "dompurify";
import AcademyDraftAction from "./AcademyDraftAction.jsx";

function textDocument(text) {
  return { type: "doc", content: text.split(/\n/).map((line) => ({
    type: "paragraph", ...(line && { content: [{ type: "text", text: line }] }),
  })) };
}

function clean(html, images) {
  const safe = DOMPurify.sanitize(html || "", {
    ALLOWED_TAGS: ["p", "br", "h2", "h3", "strong", "b", "em", "i", "u", "s", "ol", "ul", "li", "blockquote", "pre", "code", "a", "table", "thead", "tbody", "tr", "td", "th", ...(images ? ["img"] : [])],
    ALLOWED_ATTR: ["href", "src", "alt", "title", "colspan", "rowspan", "style"],
    ALLOW_DATA_ATTR: false,
  });
  const document = new DOMParser().parseFromString(safe, "text/html");
  for (const element of document.body.querySelectorAll("*")) {
    const alignment = element.style.textAlign;
    element.removeAttribute("style");
    if (["left","center","right","justify"].includes(alignment)) element.style.textAlign = alignment;
  }
  for (const link of document.body.querySelectorAll("a")) {
    if (!/^https:\/\//i.test(link.getAttribute("href") || "")) link.removeAttribute("href");
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
  }
  for (const image of document.body.querySelectorAll("img")) {
    if (!/^https:\/\//i.test(image.getAttribute("src") || "")) image.remove();
    else image.setAttribute("referrerpolicy", "no-referrer");
  }
  return document.body.innerHTML;
}

export function AcademyFormatted({ html, text, images = true }) {
  if (!html) return <div className="academy-formatted whitespace-pre-wrap break-words">{text}</div>;
  return <div className="academy-formatted" dangerouslySetInnerHTML={{ __html: clean(html, images) }} />;
}

export default function AcademyRichText({ label, name, initialHtml, initialText, simple = false, draft }) {
  const labelId = useId();
  const [mode, setMode] = useState("edit");
  const [value, setValue] = useState(initialHtml ? clean(initialHtml, !simple) : "");
  const [prompt, setPrompt] = useState(null);
  const editor = useEditor({
    extensions: [
      StarterKit.configure({ heading: { levels: [2,3] }, link: { openOnClick: false } }),
      TextAlign.configure({ types: ["heading","paragraph"] }),
      ...(simple ? [] : [TableKit, Image.configure({ allowBase64: false })]),
    ],
    content: initialHtml ? clean(initialHtml, !simple) : undefined,
    editorProps: {
      attributes: { role: "textbox", "aria-multiline": "true", "aria-labelledby": labelId, class: "academy-rich-area" },
      transformPastedHTML: (html) => clean(html, !simple),
    },
    onCreate({ editor: instance }) {
      if (!initialHtml && initialText) {
        instance.commands.setContent(textDocument(initialText));
        setValue(instance.getHTML());
      }
    },
    onUpdate({ editor: instance }) { setValue(instance.getHTML()); },
  });
  const commands = editor && [
    ["Bold", () => editor.chain().focus().toggleBold().run()],
    ["Italic", () => editor.chain().focus().toggleItalic().run()],
    ["Underline", () => editor.chain().focus().toggleUnderline().run()],
    ["Bullets", () => editor.chain().focus().toggleBulletList().run()],
    ["Numbered list", () => editor.chain().focus().toggleOrderedList().run()],
    ["Link", () => setPrompt("link")],
    ...(!simple ? [
      ["Heading", () => editor.chain().focus().toggleHeading({ level: 2 }).run()],
      ["Left", () => editor.chain().focus().setTextAlign("left").run()],
      ["Centre", () => editor.chain().focus().setTextAlign("center").run()],
      ["Right", () => editor.chain().focus().setTextAlign("right").run()],
      ["Quote", () => editor.chain().focus().toggleBlockquote().run()],
      ["Code", () => editor.chain().focus().toggleCodeBlock().run()],
      ["Table", () => editor.chain().focus().insertTable({ rows: 3, cols: 2, withHeaderRow: true }).run()],
      ["Image", () => setPrompt("image")],
    ] : []),
    ["Undo", () => editor.chain().focus().undo().run()],
    ["Redo", () => editor.chain().focus().redo().run()],
  ];

  function changeMode(next) {
    if (mode === "source") {
      const safe = clean(value, !simple);
      editor.commands.setContent(safe);
      setValue(safe);
    }
    setMode(next);
  }

  function insertDraft(text, replace) {
    if (replace && value !== "<p></p>" && value && !window.confirm("Replace the current text with this draft?")) return;
    if (mode === "source") changeMode("edit");
    const content = textDocument(text);
    if (replace || editor.isEmpty) editor.chain().focus().setContent(content).run();
    else editor.chain().focus("end").insertContent(content.content).run();
    setMode("edit");
  }

  return <div className="academy-rich-editor stack">
    <span className="form-label" id={labelId}>{label}</span>
    <input type="hidden" name={name} value={value} />
    {draft && editor && <AcademyDraftAction {...draft} onUse={insertDraft} />}
    {editor && <div className="academy-rich-tools" role="group" aria-label={label + " formatting"}>
      {mode === "edit" && commands.map(([text, action]) => <button type="button" className="btn btn-outline" key={text} onClick={action}>{text}</button>)}
      {!simple && mode !== "source" && <button type="button" className="btn btn-outline" onClick={() => changeMode("source")}>HTML source</button>}
      {mode !== "preview" && <button type="button" className="btn btn-outline" onClick={() => changeMode("preview")}>Preview</button>}
      {mode !== "edit" && <button type="button" className="btn btn-outline" onClick={() => changeMode("edit")}>Edit</button>}
    </div>}
    {prompt && mode === "edit" && <label className="form-field">
      <span className="form-label">{prompt === "image" ? "HTTPS image address" : "HTTPS link"}</span>
      <input className="form-input" type="url" placeholder="https://" onKeyDown={(event) => {
        if (event.key !== "Enter") return;
        event.preventDefault();
        const url = event.currentTarget.value.trim();
        if (!/^https:\/\//i.test(url)) return;
        if (prompt === "image") editor.chain().focus().setImage({ src: url, alt: "Lesson illustration" }).run();
        else editor.chain().focus().setLink({ href: url }).run();
        setPrompt(null);
      }}/>
      <small>Press Enter to insert. <button type="button" onClick={() => setPrompt(null)}>Cancel</button></small>
    </label>}
    {mode === "edit" && <EditorContent editor={editor} />}
    {mode === "source" && <textarea className="form-input" aria-label={label + " HTML"} rows={8} value={value} onChange={(event) => setValue(event.target.value)} />}
    {mode === "preview" && <AcademyFormatted html={value} images={!simple} />}
  </div>;
}
