import { BookOpen, CalendarDays, Camera, ClipboardCheck, FileText, Laptop, ListChecks, Mail,
  MapPin, MousePointer2, ShieldCheck, Sparkles, Smartphone } from "lucide-react";

const moduleIcons = [Smartphone,FileText,CalendarDays,MapPin,ShieldCheck,Camera,Mail,ListChecks,Sparkles,MousePointer2];

export function AcademyModuleMark({ index }) {
  const Icon = moduleIcons[index] || BookOpen;
  return <span className="academy-module-mark" aria-hidden="true"><Icon size={24} /></span>;
}

export default function AcademyCourseArtwork() {
  return <span className="academy-course-artwork" aria-hidden="true">
    <span className="academy-course-artwork-device"><Laptop size={44} strokeWidth={1.35} /></span>
    <span className="academy-course-artwork-apps"><FileText size={18} /><ClipboardCheck size={18} /><Sparkles size={18} /></span>
  </span>;
}
