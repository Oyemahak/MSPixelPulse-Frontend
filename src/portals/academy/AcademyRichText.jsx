import { useEffect, useId, useRef, useState } from "react";
import { EditorContent, Mark, useEditor, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import { TableKit } from "@tiptap/extension-table";
import TextAlign from "@tiptap/extension-text-align";
import DOMPurify from "dompurify";
import {
  AlignCenter, AlignLeft, AlignRight, Bold, CodeXml, Ellipsis, Eye, ImagePlus, Italic,
  Link2, List, ListOrdered, Pencil, Redo2, Sparkles, Table2, Underline, Undo2,
} from "lucide-react";
import AcademyDraftAction from "./AcademyDraftAction.jsx";
import "./academy-editor.css";

const tones = ["teal", "blue", "plum", "amber"];
const toneLabels = { teal: "Teal", blue: "Blue", plum: "Plum", amber: "Amber" };
const toneAttributes = { academyColor: "data-academy-color", academyHighlight: "data-academy-highlight" };
const alignments = ["left", "center", "right", "justify"];
const textBlocks = ["P", "H2", "H3", "H4"];

function toneMark(name, attribute) {
  return Mark.create({
    name,
    addAttributes: () => ({
      tone: {
        default: null,
        parseHTML: (element) => element.getAttribute(attribute),
        renderHTML: ({ tone }) => tones.includes(tone) ? { [attribute]: tone } : {},
      },
    }),
    parseHTML: () => [{ tag: `span[${attribute}]`, getAttrs: (element) => tones.includes(element.getAttribute(attribute)) ? null : false }],
    renderHTML: ({ HTMLAttributes }) => ["span", HTMLAttributes, 0],
  });
}

const paletteMarks = Object.entries(toneAttributes).map(([name, attribute]) => toneMark(name, attribute));

function textDocument(text) {
  return { type: "doc", content: text.split(/\n/).map((line) => ({
    type: "paragraph", ...(line && { content: [{ type: "text", text: line }] }),
  })) };
}

function httpsAddress(value) {
  const input = value?.trim();
  if (!input || input.length > 2048 || !/^https:\/\//i.test(input)) return null;
  try {
    const url = new URL(input);
    return url.protocol === "https:" && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}

function clean(html, images) {
  const safe = DOMPurify.sanitize(html || "", {
    ALLOWED_TAGS: ["p", "br", "h2", "h3", "h4", "strong", "b", "em", "i", "u", "s", "ol", "ul", "li", "blockquote", "pre", "code", "hr", "a", "span", "table", "thead", "tbody", "tr", "td", "th", ...(images ? ["img"] : [])],
    ALLOWED_ATTR: ["href", "src", "alt", "title", "colspan", "rowspan", "style", ...Object.values(toneAttributes)],
    ALLOW_DATA_ATTR: false,
  });
  const document = new DOMParser().parseFromString(safe, "text/html");
  for (const element of document.body.querySelectorAll("*")) {
    const alignment = element.style.textAlign;
    element.removeAttribute("style");
    if (textBlocks.includes(element.tagName) && alignments.includes(alignment)) element.style.textAlign = alignment;
    for (const attribute of Object.values(toneAttributes)) {
      if (element.tagName !== "SPAN" || !tones.includes(element.getAttribute(attribute))) element.removeAttribute(attribute);
    }
  }
  for (const link of document.body.querySelectorAll("a")) {
    const href = httpsAddress(link.getAttribute("href"));
    if (href) {
      link.setAttribute("href", href);
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    } else link.replaceWith(...link.childNodes);
  }
  for (const image of document.body.querySelectorAll("img")) {
    const src = httpsAddress(image.getAttribute("src"));
    if (!src) image.remove();
    else {
      image.setAttribute("src", src);
      image.setAttribute("loading", "lazy");
      image.setAttribute("referrerpolicy", "no-referrer");
    }
  }
  return document.body.innerHTML;
}

export function AcademyFormatted({ html, text, images = true }) {
  if (!html) return text ? <div className="academy-formatted whitespace-pre-wrap break-words">{text}</div> : null;
  return <div className="academy-formatted" dangerouslySetInnerHTML={{ __html: clean(html, images) }} />;
}

function Tool({ icon, label, active, onClick, disabled, extraClass = "", shortcut, ...props }) {
  const Icon = icon;
  return <button type="button" aria-label={label} title={shortcut ? `${label} (${shortcut})` : label} aria-pressed={active}
    aria-keyshortcuts={shortcut} disabled={disabled} className={"academy-rich-tool " + extraClass} onClick={onClick} {...props}>
    <Icon size={17} aria-hidden="true" />
  </button>;
}

function BlockSelect({ className, value, onChange }) {
  return <select className={className} aria-label="Text style" value={value}
    onChange={(event) => onChange(Number(event.target.value))}>
    <option value={0}>Paragraph</option><option value={2}>Heading</option>
    <option value={3}>Subheading</option><option value={4}>Small heading</option>
  </select>;
}

function ToneSelect({ label, value, onChange }) {
  return <label className="academy-rich-option">{label}
    <select aria-label={label} value={value} onChange={(event) => onChange(event.target.value)}>
      <option value="">Default</option>
      {tones.map((tone) => <option value={tone} key={tone}>{toneLabels[tone]}</option>)}
    </select>
  </label>;
}

function EditorTools({ editor, mode, changeMode, setPrompt, simple, hasDraft, draftOpen, setDraftOpen, draftId }) {
  const more = useRef(null);
  const state = useEditorState({ editor, selector: ({ editor: current }) => ({
    bold: current.isActive("bold"), italic: current.isActive("italic"), underline: current.isActive("underline"),
    bullets: current.isActive("bulletList"), numbers: current.isActive("orderedList"), link: current.isActive("link"),
    code: current.isActive("codeBlock"), quote: current.isActive("blockquote"), table: current.isActive("table"),
    heading: current.isActive("heading") ? current.getAttributes("heading").level : 0,
    alignment: current.getAttributes("paragraph").textAlign || current.getAttributes("heading").textAlign || "left",
    color: current.getAttributes("academyColor").tone || "", highlight: current.getAttributes("academyHighlight").tone || "",
    undo: current.can().undo(), redo: current.can().redo(),
  }) });
  const chain = () => editor.chain().focus();
  const underline = () => chain().toggleUnderline().run();
  const bulletList = () => chain().toggleBulletList().run();
  const numberedList = () => chain().toggleOrderedList().run();
  const updateTone = (mark, tone) => tone ? chain().setMark(mark, { tone }).run() : chain().unsetMark(mark).run();
  const insertTable = () => chain().insertTable({ rows: 3, cols: 2, withHeaderRow: true }).run();
  const changeHeading = (level) => level ? chain().setHeading({ level }).run() : chain().setParagraph().run();

  function advanced(action) {
    more.current.open = false;
    action();
  }

  function closeMore(event) {
    if (event.key !== "Escape" || !more.current.open) return;
    event.stopPropagation();
    more.current.open = false;
    more.current.querySelector("summary").focus();
  }

  return <div className="academy-rich-toolbar" role="group" aria-label="Editor controls">
    {mode === "edit" && <>
      {!simple && <BlockSelect className="academy-rich-block" value={state.heading} onChange={changeHeading} />}
      <Tool icon={Bold} label="Bold" shortcut="Control+B Meta+B" active={state.bold} onClick={() => chain().toggleBold().run()} />
      <Tool icon={Italic} label="Italic" shortcut="Control+I Meta+I" active={state.italic} onClick={() => chain().toggleItalic().run()} />
      <Tool icon={Underline} label="Underline" shortcut="Control+U Meta+U" active={state.underline} onClick={underline} extraClass="academy-rich-wide" />
      <Tool icon={List} label="Bullet list" active={state.bullets} onClick={bulletList} extraClass="academy-rich-wide" />
      <Tool icon={ListOrdered} label="Numbered list" active={state.numbers} onClick={numberedList} extraClass="academy-rich-wide" />
      <Tool icon={Link2} label="Insert or edit link" active={state.link} onClick={() => setPrompt("link")} extraClass="academy-rich-wide" />
      {!simple && <>
        <Tool icon={ImagePlus} label="Insert image" onClick={() => setPrompt("image")} extraClass="academy-rich-wide" />
        <Tool icon={Table2} label="Insert table" onClick={insertTable} extraClass="academy-rich-wide" />
        <Tool icon={AlignLeft} label="Align left" active={state.alignment === "left"}
          onClick={() => chain().setTextAlign("left").run()} extraClass="academy-rich-extra-wide" />
        <Tool icon={AlignCenter} label="Align center" active={state.alignment === "center"}
          onClick={() => chain().setTextAlign("center").run()} extraClass="academy-rich-extra-wide" />
        <Tool icon={AlignRight} label="Align right" active={state.alignment === "right"}
          onClick={() => chain().setTextAlign("right").run()} extraClass="academy-rich-extra-wide" />
      </>}
      <Tool icon={Undo2} label="Undo" shortcut="Control+Z Meta+Z" disabled={!state.undo} onClick={() => chain().undo().run()} extraClass="academy-rich-wide" />
      <Tool icon={Redo2} label="Redo" shortcut="Control+Shift+Z Meta+Shift+Z" disabled={!state.redo} onClick={() => chain().redo().run()} extraClass="academy-rich-wide" />
      <details className="academy-rich-more" ref={more} onKeyDown={closeMore}>
        <summary className="academy-rich-tool" aria-label="More formatting" title="More formatting"><Ellipsis size={18} aria-hidden="true" /></summary>
        <div className="academy-rich-menu">
          <div className="academy-rich-narrow-tools">
            <Tool icon={Underline} label="Underline" active={state.underline} onClick={() => advanced(underline)} />
            <Tool icon={List} label="Bullet list" active={state.bullets} onClick={() => advanced(bulletList)} />
            <Tool icon={ListOrdered} label="Numbered list" active={state.numbers} onClick={() => advanced(numberedList)} />
            <Tool icon={Link2} label="Insert or edit link" active={state.link} onClick={() => advanced(() => setPrompt("link"))} />
            {!simple && <Tool icon={ImagePlus} label="Insert image" onClick={() => advanced(() => setPrompt("image"))} />}
            {!simple && <Tool icon={Table2} label="Insert table" onClick={() => advanced(insertTable)} />}
            <Tool icon={Undo2} label="Undo" disabled={!state.undo} onClick={() => advanced(() => chain().undo().run())} />
            <Tool icon={Redo2} label="Redo" disabled={!state.redo} onClick={() => advanced(() => chain().redo().run())} />
          </div>
          {!simple && <>
            <label className="academy-rich-option academy-rich-mobile-block">Text style
              <BlockSelect value={state.heading} onChange={(level) => advanced(() => changeHeading(level))} />
            </label>
            <label className="academy-rich-option">Alignment<select value={state.alignment}
              onChange={(event) => advanced(() => chain().setTextAlign(event.target.value).run())}>
              <option value="left">Left</option><option value="center">Center</option>
              <option value="right">Right</option><option value="justify">Justified</option>
            </select></label>
            <ToneSelect label="Text color" value={state.color} onChange={(tone) => advanced(() => updateTone("academyColor", tone))} />
            <ToneSelect label="Highlight" value={state.highlight} onChange={(tone) => advanced(() => updateTone("academyHighlight", tone))} />
            <button type="button" aria-pressed={state.quote} onClick={() => advanced(() => chain().toggleBlockquote().run())}>Block quote</button>
            <button type="button" aria-pressed={state.code} onClick={() => advanced(() => chain().toggleCodeBlock().run())}>Code block</button>
            {state.table && <>
              <button type="button" onClick={() => advanced(() => chain().addRowAfter().run())}>Add table row</button>
              <button type="button" onClick={() => advanced(() => chain().addColumnAfter().run())}>Add table column</button>
              <button type="button" onClick={() => advanced(() => chain().deleteRow().run())}>Delete table row</button>
              <button type="button" onClick={() => advanced(() => chain().deleteColumn().run())}>Delete table column</button>
              <button type="button" onClick={() => advanced(() => chain().toggleHeaderRow().run())}>Toggle header row</button>
            </>}
            <button type="button" onClick={() => advanced(() => changeMode("source"))}><CodeXml size={16} aria-hidden="true" /> HTML source</button>
          </>}
          {simple && <button type="button" onClick={() => advanced(() => chain().unsetAllMarks().run())}>Clear formatting</button>}
        </div>
      </details>
    </>}
    {mode !== "edit" && <Tool icon={Pencil} label="Edit text" onClick={() => changeMode("edit")} />}
    {mode !== "preview" && <Tool icon={Eye} label="Preview text" onClick={() => changeMode("preview")} />}
    {hasDraft && <Tool icon={Sparkles} label="Draft with Claude" aria-expanded={draftOpen}
      aria-controls={draftId} onClick={() => setDraftOpen(!draftOpen)} />}
  </div>;
}

function ResourcePrompt({ type, editor, close }) {
  const image = type === "image";
  const [address, setAddress] = useState(() => image ? "" : editor.getAttributes("link").href || "");
  const [alt, setAlt] = useState("");
  const [error, setError] = useState("");
  const input = useRef(null);
  useEffect(() => { input.current?.focus(); }, []);

  function insert() {
    const url = httpsAddress(address);
    if (!url || (image && !alt.trim())) {
      setError(image && !alt.trim() ? "Describe the image for learners using a screen reader." : "Enter a valid HTTPS address.");
      return;
    }
    const chain = editor.chain().focus();
    if (image) chain.setImage({ src: url, alt: alt.trim() }).run();
    else if (editor.isActive("link")) chain.extendMarkRange("link").setLink({ href: url }).run();
    else if (editor.state.selection.empty) chain.insertContent({ type: "text", text: url, marks: [{ type: "link", attrs: { href: url } }] }).run();
    else chain.setLink({ href: url }).run();
    close();
  }

  return <div className="academy-rich-resource" onKeyDown={(event) => {
    if (event.key === "Escape") { close(); editor.commands.focus(); }
    if (event.key === "Enter" && event.target.tagName === "INPUT") { event.preventDefault(); insert(); }
  }}>
    <label className="form-field"><span className="form-label">{image ? "Image address" : "Link address"}</span>
      <input ref={input} className="form-input" type="url" placeholder="https://" value={address}
        onChange={(event) => setAddress(event.target.value)} />
    </label>
    {image && <label className="form-field"><span className="form-label">Image description</span>
      <input className="form-input" value={alt} maxLength={256} onChange={(event) => setAlt(event.target.value)} />
    </label>}
    <div className="flex flex-wrap gap-2">
      <button type="button" className="btn btn-primary" onClick={insert}>{image ? "Insert image" : "Apply link"}</button>
      {!image && editor.isActive("link") && <button type="button" className="btn btn-outline" onClick={() => {
        editor.chain().focus().extendMarkRange("link").unsetLink().run();
        close();
      }}>Remove link</button>}
      <button type="button" className="btn btn-outline" onClick={() => { close(); editor.commands.focus(); }}>Cancel</button>
    </div>
    {error && <p role="alert" className="text-error">{error}</p>}
  </div>;
}

export default function AcademyRichText({ label, name, initialHtml, initialText, simple = false, draft, onChange }) {
  const labelId = useId();
  const draftId = useId();
  const [mode, setMode] = useState("edit");
  const [value, setValue] = useState(() => initialHtml ? clean(initialHtml, !simple) : "");
  const [prompt, setPrompt] = useState(null);
  const [draftOpen, setDraftOpen] = useState(false);
  const editor = useEditor({
    extensions: [
      StarterKit.configure({ heading: { levels: [2, 3, 4] }, link: { openOnClick: false } }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      ...paletteMarks,
      ...(simple ? [] : [TableKit, Image.configure({ allowBase64: false })]),
    ],
    content: initialHtml ? clean(initialHtml, !simple) : initialText ? textDocument(initialText) : undefined,
    editorProps: {
      attributes: { role: "textbox", "aria-multiline": "true", "aria-labelledby": labelId, class: "academy-rich-area" },
      transformPastedHTML: (html) => clean(html, !simple),
    },
    onCreate({ editor: instance }) { if (initialText && !initialHtml) setValue(instance.getHTML()); },
    onUpdate({ editor: instance }) {
      setValue(instance.getHTML());
      onChange?.();
    },
  });

  function changeMode(next) {
    if (mode === "source") {
      const safe = clean(value, !simple);
      editor.commands.setContent(safe, { emitUpdate: false });
      setValue(safe);
    }
    setPrompt(null);
    setMode(next);
  }

  function insertDraft(text, replace) {
    if (replace && value !== "<p></p>" && value && !window.confirm("Replace the current text with this draft?")) return;
    if (mode === "source") changeMode("edit");
    const content = textDocument(text);
    if (replace || editor.isEmpty) editor.chain().focus().setContent(content).run();
    else editor.chain().focus("end").insertContent(content.content).run();
    setMode("edit");
    setDraftOpen(false);
  }

  return <div className="academy-rich-editor">
    <span className="form-label" id={labelId}>{label}</span>
    <input type="hidden" name={name} value={value} />
    <div className="academy-rich-frame">
      {editor && <EditorTools editor={editor} mode={mode} changeMode={changeMode} setPrompt={setPrompt} simple={simple}
        hasDraft={Boolean(draft)} draftOpen={draftOpen} setDraftOpen={setDraftOpen} draftId={draftId} />}
      {draft && editor && <div id={draftId} hidden={!draftOpen} className="academy-rich-draft">
        <AcademyDraftAction {...draft} onUse={insertDraft} embedded />
      </div>}
      {prompt && mode === "edit" && <ResourcePrompt key={prompt} type={prompt} editor={editor} close={() => setPrompt(null)} />}
      <div hidden={mode !== "edit"}><EditorContent editor={editor} /></div>
      {mode === "source" && <textarea className="form-input academy-rich-source" aria-label={label + " HTML"}
        rows={8} value={value} onChange={(event) => { setValue(event.target.value); onChange?.(); }} />}
      {mode === "preview" && <div className="academy-rich-preview"><AcademyFormatted html={value} images={!simple} />
        {!value && <span className="text-muted">Nothing to preview yet.</span>}</div>}
    </div>
  </div>;
}
