import { Link } from "react-router-dom";
import { mockupImageProps } from "@/lib/projectImage.js";

/**
 * Hero composition built from real project captures. `shots` is
 * [{ src, alt, label, title, to }]; the first is the large capture and the
 * second overlaps its lower-left corner. Dimensions are fixed so the block
 * never shifts when the images arrive.
 */
export default function ServiceShowcase({ shots = [] }) {
  const [main, side] = shots;
  if (!main) return null;

  return (
    <div className={`svc-showcase${side ? "" : " svc-showcase--single"}`}>
      <figure className="svc-shot svc-shot--main">
        <span className="svc-shot-frame">
          <img src={main.src} {...mockupImageProps(main.src, "(min-width: 1024px) 560px, 92vw")} alt={main.alt} width="1200" height="750" decoding="async" fetchPriority="high" />
        </span>
        <ShotCaption shot={main} />
      </figure>
      {side ? (
        <figure className="svc-shot svc-shot--side">
          <span className="svc-shot-frame">
            <img src={side.src} {...mockupImageProps(side.src, "(min-width: 1024px) 360px, 60vw")} alt={side.alt} width="1200" height="750" decoding="async" />
          </span>
          <ShotCaption shot={side} />
        </figure>
      ) : null}
    </div>
  );
}

function ShotCaption({ shot }) {
  return (
    <figcaption>
      <span className="svc-label">{shot.label}</span>
      {shot.to ? <Link to={shot.to}>{shot.title}</Link> : <span>{shot.title}</span>}
    </figcaption>
  );
}
