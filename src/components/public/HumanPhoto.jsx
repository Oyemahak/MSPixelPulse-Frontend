import { PHOTO_BASE, PHOTO_WIDTHS } from "@/data/sitePhotos.js";
import "@/styles/human-photos.css";

const srcSet = (file, ext) => PHOTO_WIDTHS.map((width) => `${PHOTO_BASE}/${file}-${width}.${ext} ${width}w`).join(", ");

// A licensed stock photo of people (see src/data/sitePhotos.js). Always below
// the fold, so it is lazy and never the LCP element. The small "Stock photo"
// label keeps it from reading as a client, a team member or a testimonial.
export default function HumanPhoto({ photo, sizes = "(min-width: 1024px) 32rem, 92vw", className = "" }) {
  if (!photo) return null;
  return (
    <figure className={`hp-photo ${className}`.trim()}>
      <picture>
        <source type="image/avif" srcSet={srcSet(photo.file, "avif")} sizes={sizes} />
        <source type="image/webp" srcSet={srcSet(photo.file, "webp")} sizes={sizes} />
        <img
          src={`${PHOTO_BASE}/${photo.file}-800.webp`}
          alt={photo.alt}
          width="1200"
          height="800"
          loading="lazy"
          decoding="async"
        />
      </picture>
      <figcaption className="hp-photo-label">Stock photo</figcaption>
    </figure>
  );
}
