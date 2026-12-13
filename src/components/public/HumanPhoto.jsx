import { useEffect, useRef, useState } from "react";
import { PHOTO_BASE, PHOTO_WIDTHS } from "@/data/sitePhotos.js";
import "@/styles/human-photos.css";

const srcSet = (file, ext) => PHOTO_WIDTHS.map((width) => `${PHOTO_BASE}/${file}-${width}.${ext} ${width}w`).join(", ");

// A licensed stock photo of people (see src/data/sitePhotos.js). The small
// "Stock photo" label keeps it from reading as a client, a team member or a
// testimonial.
//
// Always below the fold, so it must never compete with the page's first
// paint: the <picture> is attached only once the frame comes within 400px of
// the viewport. (Native lazy loading alone starts the download up to ~2500px
// early, which slowed the LCP of service pages on throttled mobile.) The
// frame keeps its aspect ratio meanwhile, so nothing shifts. A frame hidden
// with display: none never loads.
export default function HumanPhoto({ photo, sizes = "(min-width: 1024px) 32rem, 92vw", className = "" }) {
  const frameRef = useRef(null);
  const [near, setNear] = useState(() => typeof window !== "undefined" && !("IntersectionObserver" in window));

  useEffect(() => {
    const frame = frameRef.current;
    if (near || !frame) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: "400px 0px" },
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, [near]);

  if (!photo) return null;
  return (
    <figure className={`hp-photo ${className}`.trim()}>
      <span ref={frameRef} className="hp-photo-frame">
        {near && (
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
        )}
      </span>
      <figcaption className="hp-photo-label">Stock photo</figcaption>
    </figure>
  );
}
