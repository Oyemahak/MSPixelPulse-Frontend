import { useState } from "react";
import { ExternalLink } from "lucide-react";
import AcademyInlineMaterial from "./AcademyInlineMaterial.jsx";

export default function AcademyStudentMaterials({ path, materials, error, retry, onContinue }) {
  const [selectedId, setSelectedId] = useState("");

  if (error) return <div className="stack"><p role="alert">{error}</p>
    <div><button className="btn btn-outline" type="button" onClick={retry}>Retry materials</button></div></div>;
  if (!materials) return <p role="status">Loading slides…</p>;
  const previews = materials.filter((item) => !item.url);
  const links = materials.filter((item) => item.url);
  const selected = previews.find(({ id }) => id === selectedId) || previews[0];

  return <div className="academy-student-materials">
    {previews.length > 1 && <label className="form-field"><span className="form-label">Choose material</span>
      <select className="form-input" value={selected?.id || ""} onChange={(event) => setSelectedId(event.target.value)}>
        {previews.map(({ id, name, presentation }) => <option key={id} value={id}>{presentation ? name.replace(/-slides\.pdf$/i, ".pptx") : name}</option>)}
      </select></label>}
    {selected && <AcademyInlineMaterial path={path} key={selected.id} file={selected}
      presentation={Boolean(selected.presentation)} fitToViewport={Boolean(selected.presentation)}
      onContinue={selected.presentation ? onContinue : undefined} />}
    {links.length > 0 && <ul className="academy-learning-links">{links.map(({ id, name, url }) => <li key={id}>
      <a href={url} target="_blank" rel="noreferrer">{name} <ExternalLink size={14} aria-hidden="true" /></a>
    </li>)}</ul>}
  </div>;
}
