import HumanPhoto from "@/components/public/HumanPhoto.jsx";
import { sitePhotos } from "@/data/sitePhotos.js";

// The contact page loads this lazily (see Contact.jsx).
export default function ContactPhoto() {
  return <HumanPhoto photo={sitePhotos.videoCall} className="hp-photo--contact" sizes="(min-width: 900px) 22rem, 92vw" />;
}
