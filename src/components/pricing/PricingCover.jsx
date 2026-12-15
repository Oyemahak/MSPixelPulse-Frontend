import { useEffect, useRef, useState } from "react";
import { brandLogos } from "@/data/brandLogos.js";
import { coverLabel, coverSizes, coverSrcSet, pricingCovers } from "@/data/pricingCovers.js";

/**
 * The cover at the top of a /pricing card: a real photo or screenshot
 * (src/data/pricingCovers.js) with its honesty label ("Stock photo", "Live
 * client website", "Demo website" or "Client portal · sample data"), and the
 * platform's logo on the cards that sell it. The card's H3 still names the
 * card; the image has a short, generic alt.
 *
 * The frame's size comes from CSS (aspect ratio, capped), so nothing shifts
 * while the image loads. Every cover is below the first screen, so, as in
 * HumanPhoto, the <picture> is attached only once the frame comes within
 * 400px of the viewport (native lazy loading alone starts ~1250px early and
 * competes with the page's first paint on mobile); the image is still
 * loading="lazy". Server rendering and browsers without IntersectionObserver
 * get the image straight away.
 */
function useNearViewport() {
  const ref = useRef(null);
  const [near, setNear] = useState(() => typeof window === "undefined" || !("IntersectionObserver" in window));
  useEffect(() => {
    const frame = ref.current;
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
  return [ref, near];
}

function BrandLogo({ logo }) {
  const { title, hex, viewBox, path } = brandLogos[logo];
  return (
    <span className="pc-logo" data-logo={logo} title={title}>
      <svg viewBox={viewBox} focusable="false" aria-hidden="true">
        <path d={path} fill={hex} />
      </svg>
    </span>
  );
}

export default function PricingCover({ cover: key, count = 1 }) {
  const [ref, near] = useNearViewport();
  const cover = pricingCovers[key];
  if (!cover) return null;
  const sizes = coverSizes(count);
  return (
    <figure ref={ref} className="pc-cover" data-cover={key} data-kind={cover.kind}>
      {near ? (
        <picture>
          <source type="image/avif" srcSet={coverSrcSet(cover, "avif")} sizes={sizes} />
          <source type="image/webp" srcSet={coverSrcSet(cover, "webp")} sizes={sizes} />
          <img
            src={`${cover.src}-800.webp`}
            alt={cover.alt}
            width="800"
            height="533"
            loading="lazy"
            decoding="async"
            style={cover.position ? { objectPosition: cover.position } : undefined}
          />
        </picture>
      ) : null}
      <figcaption className="pc-cover-label">{coverLabel(cover)}</figcaption>
      {cover.logos?.length ? (
        <span className="pc-cover-logos" aria-hidden="true">
          {cover.logos.map((logo) => <BrandLogo key={logo} logo={logo} />)}
        </span>
      ) : null}
    </figure>
  );
}
