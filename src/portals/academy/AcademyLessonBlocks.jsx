import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, CalendarDays, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, ClipboardCheck, Clock3, Copy, Crop, FileText, FolderOpen, Image, Lightbulb, ListChecks, Mail, MapPin, MessageSquare, Navigation2, Paperclip, Plus, ScanLine, Share, ShieldCheck, Sparkles, Table2, Trash2, TriangleAlert } from "lucide-react";
import { academyRequest, portalErrorMessage } from "@/lib/api.js";
import { AcademyIcon, academyIconKeys, academyIconName } from "./AcademyIcon.jsx";
import "./academy-blocks.css";

const types = {
  heading: "Section heading", summary: "What you will learn", walkthrough: "Visual steps", icons: "App icons",
  diagram: "Diagram", shortcuts: "Keyboard shortcuts", checklist: "Checklist", comparison: "Before and after",
  text: "Short text", image: "Image with caption", illustration: "Annotated image",
  tip: "Tip", warning: "Safety note", example: "Example", reveal: "Reveal answer", practice: "Optional practice", link: "Helpful link",
};
const listTypes = ["walkthrough", "checklist", "comparison", "summary", "icons", "diagram", "shortcuts"];
const iconTypes = ["icons", "diagram"];
const itemRange = { comparison: [2, 2], diagram: [2, 6], icons: [2, 12] };
const diagramLayouts = { flow: "Steps in order", transfer: "Send between devices", hub: "One idea and its parts", compare: "Two options" };
const keySymbols = { command: "⌘", cmd: "⌘", shift: "⇧", option: "⌥", control: "⌃", ctrl: "⌃", return: "↩", enter: "↩", delete: "⌫", escape: "esc", space: "space" };
const imageTypes = ["image", "illustration"];
const blankItem = { label: "", detail: "" };
const blankMarker = { x: 20, y: 20, label: "" };

function IconAction({ icon, label, disabled, onClick }) {
  const Icon = icon;
  return <button className={"btn btn-outline academy-block-icon" + (icon === Trash2 ? " academy-action-danger" : "")} type="button" aria-label={label}
    title={label} disabled={disabled} onClick={onClick}><Icon size={16} aria-hidden="true" /></button>;
}

function AirDropIcon({ size, className }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 18a9 9 0 1 1 14 0M8 15.5a5.5 5.5 0 1 1 8 0M10.2 13a2.3 2.3 0 1 1 3.6 0M8 21l4-5 4 5z" />
  </svg>;
}

const stepIcons = [
  [/\bairdrop\b/i, AirDropIcon], [/\bshare\b/i, Share], [/\b(finder|downloads|folder)\b/i, FolderOpen],
  [/\b(calendar|event)\b/i, CalendarDays], [/\b(reminder|reminders)\b/i, ListChecks], [/\b(travel time|due|routes?)\b/i, Clock3],
  [/\bpublic start\b/i, Navigation2], [/\b(destination|maps?)\b/i, MapPin],
  [/\bscan\b/i, ScanLine], [/\bcrop\b/i, Crop], [/\battachment\b/i, Paperclip],
  [/\b(subject|mail)\b/i, Mail], [/\b(message|response)\b/i, MessageSquare],
  [/\b(prompt|ai)\b/i, Sparkles], [/\b(safety|trusted route|sender|spam)\b/i, ShieldCheck],
  [/\b(spreadsheet|tracker|headings)\b/i, Table2], [/\b(done|check|review)\b/i, CheckCircle2],
  [/\b(photo|photos)\b/i, Image], [/\b(paper|page|pdf|draft)\b/i, FileText],
];

function Walkthrough({ items }) {
  const [step, setStep] = useState(0);
  const current = Math.min(step, items.length - 1);
  return <>
    <ol className="academy-step-list" aria-label="Walkthrough steps">{items.map(({ label }, index) => {
      const Icon = !items[index].icon && stepIcons.find(([pattern]) => pattern.test(label))?.[1];
      return <li key={index}><button type="button" aria-current={current === index ? "step" : undefined} onClick={() => setStep(index)}>
        <span className="academy-step-number" aria-hidden="true">{index + 1}</span>
        {items[index].icon && <AcademyIcon name={items[index].icon} size={18} />}
        {Icon && <Icon className="academy-step-icon" size={19} aria-hidden="true" />}<span className="academy-step-label">{label}</span>
      </button></li>;
    })}</ol>
    <div className="academy-block-detail" aria-live="polite">
      <p>{items[current].detail}</p>
      <div className="academy-block-actions">
        <IconAction icon={ChevronLeft} label="Previous step" disabled={current === 0} onClick={() => setStep(current - 1)} />
        <IconAction icon={ChevronRight} label="Next step" disabled={current === items.length - 1} onClick={() => setStep(current + 1)} />
      </div>
    </div>
  </>;
}

function Keys({ combination }) {
  const keys = combination.split("+").map((key) => key.trim()).filter(Boolean);
  return <span className="academy-keys" role="img" aria-label={keys.join(" plus ")}>{keys.map((key, index) => {
    const symbol = keySymbols[key.toLowerCase()];
    return <span key={index} aria-hidden="true">{index > 0 && <i>+</i>}
      <kbd>{symbol && symbol.length === 1 ? <><b>{symbol}</b><small>{key}</small></> : key}</kbd></span>;
  })}</span>;
}

function Diagram({ layout, items }) {
  const [first, ...rest] = items;
  const node = ({ label, detail, icon }, index) => <li key={index} className="academy-diagram-node">
    <AcademyIcon name={icon} size={30} /><strong>{label}</strong>{detail && <span>{detail}</span>}</li>;
  if (layout === "hub") return <div className="academy-diagram" data-layout="hub">
    <div className="academy-diagram-node academy-diagram-centre"><AcademyIcon name={first.icon} size={34} /><strong>{first.label}</strong>
      {first.detail && <span>{first.detail}</span>}</div>
    <ul>{rest.map(node)}</ul>
  </div>;
  return <ol className="academy-diagram" data-layout={layout}>{items.map(node)}</ol>;
}

export function LearningBlock({ block }) {
  const { type,title,body,items,url,alt,markers,layout } = block;
  if (type === "heading") return <header className="academy-block-heading">
    {block.icon && <AcademyIcon name={block.icon} size={24} />}<div><h3>{title}</h3>{body && <p>{body}</p>}</div></header>;
  return <section className="academy-learning-block" data-kind={type}>
    {type === "reveal" ? <details><summary>{title}<ChevronDown size={17} aria-hidden="true" /></summary><p>{body}</p></details> : <>
      <h4>{type === "tip" && <Lightbulb size={19} aria-hidden="true" />}
        {type === "warning" && <TriangleAlert size={19} aria-hidden="true" />}
        {type === "checklist" && <ClipboardCheck size={19} aria-hidden="true" />}
        {block.icon && !["tip", "warning", "checklist"].includes(type) && <AcademyIcon name={block.icon} size={18} />}{title}</h4>
      {type === "summary" && <ul className="academy-block-summary">{items.map(({ label,detail,icon }, index) =>
        <li key={index}>{icon ? <AcademyIcon name={icon} size={18} /> : <CheckCircle2 size={18} aria-hidden="true" />}
          <span>{label}{detail && <small>{detail}</small>}</span></li>)}</ul>}
      {type === "icons" && <ul className="academy-icon-grid">{items.map(({ label,detail,icon }, index) =>
        <li key={index}><AcademyIcon name={icon} size={28} /><strong>{label}</strong>{detail && <span>{detail}</span>}</li>)}</ul>}
      {type === "diagram" && <Diagram layout={layout} items={items} />}
      {type === "shortcuts" && <ul className="academy-shortcut-list">{items.map(({ label,detail }, index) =>
        <li key={index}><Keys combination={label} />{detail && <span>{detail}</span>}</li>)}</ul>}
      {type === "link" && <p><a className="academy-block-link" href={url} target="_blank" rel="noopener noreferrer">{body || url}</a></p>}
      {type === "walkthrough" && <Walkthrough items={items} />}
      {type === "checklist" && <ul className="academy-block-checklist">{items.map(({ label,detail }, index) =>
        <li key={index}><label><input type="checkbox" /> <span>{label}{detail && <small>{detail}</small>}</span></label></li>)}</ul>}
      {type === "comparison" && <div className="academy-block-comparison">{items.map(({ label,detail }, index) =>
        <div key={index}><strong>{label}</strong><p>{detail}</p></div>)}</div>}
      {imageTypes.includes(type) && <figure className="academy-block-figure">
        <div><img src={url} alt={alt} loading="lazy" referrerPolicy="no-referrer" />
          {markers?.map(({ x,y }, index) => <span key={index} aria-hidden="true" style={{ left: x + "%", top: y + "%" }}>{index + 1}</span>)}</div>
        {markers && <ol>{markers.map(({ label }, index) => <li key={index}>{label}</li>)}</ol>}
        {body && <figcaption>{body}</figcaption>}
      </figure>}
      {!imageTypes.includes(type) && type !== "link" && body && <p className={type === "diagram" ? "academy-diagram-caption" : undefined}>{body}</p>}
    </>}
  </section>;
}

function Input({ label, value, onChange, maxLength, multiline = false }) {
  return <label className="form-field"><span className="form-label">{label}</span>
    {multiline ? <textarea className="form-input" rows={2} value={value} onChange={(event) => onChange(event.target.value)} maxLength={maxLength} /> :
      <input className="form-input" value={value} onChange={(event) => onChange(event.target.value)} maxLength={maxLength} />}
  </label>;
}

export function EditBlock({ block, onChange }) {
  const put = (field) => (value) => onChange({ ...block, [field]:value });
  function editEntry(field, index, key, value) {
    put(field)(block[field].map((item, position) => position === index ? { ...item, [key]: value } : item));
  }
  return <div className="stack">
    <Input label="Title" value={block.title} onChange={put("title")} maxLength={100} />
    {block.type === "diagram" && <label className="form-field"><span className="form-label">Layout</span>
      <select className="form-input" value={block.layout} onChange={(event) => put("layout")(event.target.value)}>
        {Object.entries(diagramLayouts).map(([key,label]) => <option key={key} value={key}>{label}</option>)}</select></label>}
    {listTypes.includes(block.type) ? <>
      {block.items.map(({ label,detail,icon }, index) => <div className="academy-block-entry" key={index}>
        <Input label={block.type === "comparison" ? ["Before","After"][index] : block.type === "shortcuts" ? "Keys, for example Command + Shift + 4" : "Item " + (index + 1)}
          value={label} onChange={(value) => editEntry("items",index,"label",value)} maxLength={90} />
        <Input label="Explanation" value={detail} onChange={(value) => editEntry("items",index,"detail",value)} maxLength={400} multiline />
        {block.type !== "shortcuts" && block.type !== "comparison" && <label className="form-field academy-icon-choice"><span className="form-label">Icon</span>
          <span><AcademyIcon name={icon} size={18} />
            <select className="form-input" value={icon || ""} onChange={(event) => editEntry("items",index,"icon",event.target.value || undefined)}>
              {!iconTypes.includes(block.type) && <option value="">No icon</option>}
              {academyIconKeys.map((key) => <option key={key} value={key}>{academyIconName(key)}</option>)}</select></span></label>}
        <IconAction icon={Trash2} label={"Remove item " + (index + 1)} disabled={block.items.length <= (itemRange[block.type]?.[0] ?? 1)}
          onClick={() => put("items")(block.items.filter((_, position) => position !== index))} />
      </div>)}
      {block.items.length < (itemRange[block.type]?.[1] ?? 8) && <button className="btn btn-outline" type="button"
        onClick={() => put("items")([...block.items,iconTypes.includes(block.type) ? { ...blankItem,icon:"document" } : blankItem])}><Plus size={16} aria-hidden="true" /> Add item</button>}
      {block.type === "diagram" && <Input label="Caption" value={block.body || ""} onChange={put("body")} maxLength={300} />}
    </> : <Input label="Text" value={block.body} onChange={put("body")} maxLength={1200} multiline />}
    {block.type === "link" && <Input label="HTTPS link" value={block.url} onChange={put("url")} maxLength={2048} />}
    {imageTypes.includes(block.type) && <>
      <Input label="HTTPS image URL" value={block.url} onChange={put("url")} maxLength={2048} />
      <Input label="Describe the image" value={block.alt} onChange={put("alt")} maxLength={180} />
    </>}
    {block.markers?.map(({ x,y,label }, index) => <div className="academy-block-entry" key={index}>
      <Input label={"Annotation " + (index + 1)} value={label} onChange={(value) => editEntry("markers",index,"label",value)} maxLength={150} />
      {Object.entries({ x,y }).map(([axis, value]) => <label className="form-field" key={axis}><span className="form-label">
        {axis === "x" ? "From left (%)" : "From top (%)"}</span><input className="form-input" type="number" min={5} max={95}
          value={value} onChange={(event) => editEntry("markers",index,axis,Number(event.target.value))} /></label>)}
      <IconAction icon={Trash2} label={"Remove annotation " + (index + 1)} disabled={block.markers.length <= 1}
        onClick={() => put("markers")(block.markers.filter((_, position) => position !== index))} />
    </div>)}
    {block.markers && block.markers.length < 5 && <button className="btn btn-outline" type="button"
      onClick={() => put("markers")([...block.markers,blankMarker])}><Plus size={16} aria-hidden="true" /> Add annotation</button>}
  </div>;
}

export default function AcademyLessonBlocks({ path, canEdit }) {
  const [saved, setSaved] = useState(null);
  const [draft, setDraft] = useState(null);
  const [adding, setAdding] = useState("walkthrough");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;
    academyRequest(path).then((value) => { if (active) setSaved(value); })
      .catch((failure) => { if (active) setError(portalErrorMessage(failure,"lesson blocks")); });
    return () => { active = false; };
  }, [path,retry]);

  function move(index, offset) {
    const next = [...draft];
    [next[index], next[index + offset]] = [next[index + offset], next[index]];
    setDraft(next);
  }

  async function save() {
    setPending(true);
    setError("");
    try {
      setSaved(await academyRequest(path,{ method:"PUT", body:{ version:saved.version, blocks:draft } }));
      setDraft(null);
    } catch (failure) { setError(portalErrorMessage(failure,"save lesson blocks")); }
    finally { setPending(false); }
  }

  if (!saved) return error ? <div className="academy-block-actions"><p role="alert">{error}</p>
    <button type="button" className="btn btn-outline" onClick={() => { setError(""); setRetry(retry + 1); }}>Retry</button>
  </div> : null;
  if (!canEdit && !saved.blocks.length) return null;

  return <div className="academy-lesson-blocks stack">
    {canEdit && !draft && <div>
      <button type="button" className="btn btn-outline" onClick={() => { setError(""); setDraft(saved.blocks); }}>
        <Plus size={17} aria-hidden="true" /> {saved.blocks.length ? "Manage lesson blocks" : "Add lesson blocks"}
      </button>
    </div>}
    {draft ? <fieldset className="academy-block-editor stack" disabled={pending}>
      <legend>Lesson blocks</legend>
      {draft.map((block, index) => <details key={block.id} className="academy-learning-block">
        <summary>{block.title || types[block.type]}</summary>
        <div className="academy-block-actions">
          <IconAction icon={ArrowUp} label="Move block up" disabled={index === 0} onClick={() => move(index,-1)} />
          <IconAction icon={ArrowDown} label="Move block down" disabled={index === draft.length - 1} onClick={() => move(index,1)} />
          <IconAction icon={Copy} label="Duplicate block" disabled={draft.length === 20}
            onClick={() => setDraft([...draft.slice(0,index + 1),{ ...block,id:crypto.randomUUID() },...draft.slice(index + 1)])} />
          <IconAction icon={Trash2} label="Remove block" onClick={() => setDraft(draft.filter((_, position) => position !== index))} />
        </div>
        <EditBlock block={block} onChange={(next) => setDraft(draft.map((item) => item.id === next.id ? next : item))} />
      </details>)}
      {error && <p role="alert">{error}</p>}
      <div className="academy-block-actions">
        <label className="form-field"><span className="form-label">Block type</span>
          <select className="form-input" value={adding} onChange={(event) => setAdding(event.target.value)}>
            {Object.entries(types).map(([key,label]) => <option key={key} value={key}>{label}</option>)}
          </select>
        </label>
        <button type="button" className="btn btn-outline" disabled={draft.length === 20} onClick={() => {
          const block = { type:adding,id:crypto.randomUUID(),title:"",body:"",url:"",alt:"" };
          const starter = iconTypes.includes(adding) ? { ...blankItem,icon:"document" } : blankItem;
          if (listTypes.includes(adding)) block.items = Array.from({ length:itemRange[adding]?.[0] ?? 1 },() => starter);
          if (adding === "diagram") block.layout = "flow";
          if (adding === "illustration") block.markers = [blankMarker];
          setDraft([...draft,block]);
        }}><Plus size={16} aria-hidden="true" /> Add block</button>
      </div>
      <div className="academy-block-actions">
        <button className="btn btn-primary academy-action-success" type="button" onClick={save}>{pending ? "Saving…" : "Save blocks"}</button>
        <button className="btn btn-outline" type="button" onClick={() => { setError(""); setDraft(null); }}>Cancel</button>
      </div>
    </fieldset> : saved.blocks.map((block) => <LearningBlock key={block.id} block={block} />)}
  </div>;
}
