import { useEffect, useId, useRef, useState } from "react";
import { FileCheck2, FolderOpen, Upload } from "lucide-react";

export default function AcademyFilePicker({ label, hint, onFileChange, ...inputProps }) {
  const id = useId();
  const field = useRef(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const form = field.current?.form;
    const reset = () => setSelected(null);
    form?.addEventListener("reset", reset);
    return () => form?.removeEventListener("reset", reset);
  }, []);

  return <div className="academy-picker">
    <input {...inputProps} id={id} ref={field} type="file" className="academy-picker-input"
      aria-label={label} aria-describedby={id + "-hint"} onChange={(event) => {
        const file = event.currentTarget.files?.[0] ?? null;
        setSelected(file);
        onFileChange?.(file);
      }} />
    <label htmlFor={id} className="academy-picker-card">
      <span className="academy-picker-icon" aria-hidden="true">{selected ? <FileCheck2 size={21} /> : <Upload size={21} />}</span>
      <span className="academy-picker-copy">
        <span className="academy-picker-title">{selected?.name || label}</span>
        <small id={id + "-hint"}>{hint}</small>
      </span>
      <span className="academy-picker-action" aria-hidden="true"><FolderOpen size={16} />{selected ? "Change file" : "Browse"}</span>
    </label>
  </div>;
}
