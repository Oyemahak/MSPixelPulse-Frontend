// The Academy visual asset library, drawn from icon sets bundled with the portal.
// Keys match Academy-Backend/src/features/academy/visualAssets.js.
// Brand marks identify the product being taught. Symbols are Academy instructional icons and are
// not the official app artwork.
import {
  BellRing, CalendarDays, Camera, Check, Cloud, Download, FileText, FileType2, Folder, FolderOpen, Globe,
  Image, Images, Keyboard, KeyRound, Laptop, Lightbulb, Lock, Mail, MapPin, MessagesSquare,
  NotebookText, Pencil, Presentation, ScanLine, Search, Settings, Share, ShieldCheck, Smartphone, SquareDashedMousePointer,
  Sparkles, StickyNote, Table2, Tablet, TriangleAlert, User, Video, Wifi,
} from "lucide-react";
import {
  SiApple, SiBluetooth, SiCanva, SiClaude, SiGmail, SiGooglecalendar, SiGooglechrome, SiGoogledocs, SiGoogledrive,
  SiGooglegemini, SiGooglemaps, SiGooglemeet, SiGooglephotos, SiGooglesheets, SiGoogleslides, SiIcloud, SiImessage,
  SiOpenai, SiSafari, SiWhatsapp, SiYoutube, SiZoom,
} from "react-icons/si";
import { useAcademyImages } from "./academyImages.js";

function AirDrop({ size }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 18a9 9 0 1 1 14 0M8 15.5a5.5 5.5 0 1 1 8 0M10.2 13a2.3 2.3 0 1 1 3.6 0M8 21l4-5 4 5z" />
  </svg>;
}

// [component, name, tone]. Tones are semantic accents defined in academy-blocks.css.
const library = {
  mac: [Laptop, "Mac", "slate"], iphone: [Smartphone, "iPhone", "slate"], ipad: [Tablet, "iPad", "slate"],
  apple: [SiApple, "Apple", "slate"], finder: [FolderOpen, "Finder", "blue"], airdrop: [AirDrop, "AirDrop", "blue"],
  "iphone-mirroring": [Smartphone, "iPhone Mirroring", "slate"],
  bluetooth: [SiBluetooth, "Bluetooth", "blue"], wifi: [Wifi, "Wi-Fi", "blue"], safari: [SiSafari, "Safari", "blue"],
  photos: [Images, "Photos", "rose"], files: [Folder, "Files", "blue"], icloud: [SiIcloud, "iCloud", "blue"],
  settings: [Settings, "System Settings", "slate"], calendar: [CalendarDays, "Calendar", "rose"],
  reminders: [BellRing, "Reminders", "amber"], notes: [StickyNote, "Notes", "amber"], mail: [Mail, "Mail", "blue"],
  facetime: [Video, "FaceTime", "green"], messages: [SiImessage, "Messages", "green"], share: [Share, "Share", "blue"],
  downloads: [Download, "Downloads", "blue"], screenshot: [SquareDashedMousePointer, "Screenshot", "slate"],
  camera: [Camera, "Camera", "slate"], maps: [MapPin, "Maps", "green"], passwords: [KeyRound, "Passwords", "amber"],
  "google-drive": [SiGoogledrive, "Google Drive", "green"], gmail: [SiGmail, "Gmail", "rose"],
  "google-calendar": [SiGooglecalendar, "Google Calendar", "blue"], "google-docs": [SiGoogledocs, "Google Docs", "blue"],
  "google-sheets": [SiGooglesheets, "Google Sheets", "green"], "google-maps": [SiGooglemaps, "Google Maps", "green"],
  "google-photos": [SiGooglephotos, "Google Photos", "amber"], "google-slides": [SiGoogleslides, "Google Slides", "amber"],
  chrome: [SiGooglechrome, "Chrome", "blue"], youtube: [SiYoutube, "YouTube", "rose"],
  whatsapp: [SiWhatsapp, "WhatsApp", "green"], zoom: [SiZoom, "Zoom", "blue"], "google-meet": [SiGooglemeet, "Google Meet", "green"],
  canva: [SiCanva, "Canva", "violet"], powerpoint: [Presentation, "PowerPoint", "rose"],
  chatgpt: [SiOpenai, "ChatGPT", "slate"], claude: [SiClaude, "Claude", "amber"], gemini: [SiGooglegemini, "Gemini", "blue"],
  notebooklm: [NotebookText, "NotebookLM", "violet"],
  folder: [Folder, "Folder", "blue"], document: [FileText, "Document", "slate"], pdf: [FileType2, "PDF", "rose"],
  scan: [ScanLine, "Scan", "slate"], cloud: [Cloud, "Cloud storage", "blue"], shield: [ShieldCheck, "Safety", "green"],
  lock: [Lock, "Password", "amber"], warning: [TriangleAlert, "Warning", "amber"], email: [Mail, "Email", "blue"],
  "video-call": [Video, "Video call", "green"], chat: [MessagesSquare, "Conversation", "violet"],
  prompt: [Sparkles, "AI prompt", "violet"], spreadsheet: [Table2, "Spreadsheet", "green"], image: [Image, "Picture", "rose"],
  edit: [Pencil, "Edit", "slate"], search: [Search, "Search", "slate"], globe: [Globe, "Website", "blue"],
  person: [User, "Person", "slate"], check: [Check, "Done", "green"], idea: [Lightbulb, "Tip", "amber"],
  location: [MapPin, "Location", "rose"], keyboard: [Keyboard, "Keyboard", "slate"],
};


// decorative: the visible label next to the tile already names it, so the tile is hidden from screen readers.
// When the private library holds a picture for the key (the real app icon), it replaces the drawn symbol.
export function AcademyIcon({ name, size = 22, decorative = true, className = "" }) {
  const picture = useAcademyImages()[name];
  const entry = library[name];
  if (!entry) return null;
  const [Icon, label, tone] = entry;
  if (picture) return <img className={"academy-icon-picture " + className} src={picture} width={Math.round(size * 1.75)}
    height={Math.round(size * 1.75)} alt={decorative ? "" : label} draggable="false" />;
  return <span className={"academy-icon-tile " + className} data-tone={tone}
    {...(decorative ? { "aria-hidden": "true" } : { role: "img", "aria-label": label })}>
    <Icon size={size} aria-hidden="true" />
  </span>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const academyIconKeys = Object.keys(library);
// eslint-disable-next-line react-refresh/only-export-components
export const academyIconName = (key) => library[key]?.[1] ?? "";

export default AcademyIcon;
