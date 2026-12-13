import { Link } from "react-router-dom";
import { projectScreens } from "@/data/caseStudies/screens.js";
import { publishedProjects } from "@/data/projects.js";
import { categoryInfo, projectCategory } from "@/lib/portfolioStats.js";
import "@/styles/hero-showcase.css";

// Homepage hero: real captures of two published projects in a laptop and a
// phone that float over the footage. No card, caption or visible label: each
// device is one link, named from the project data ("Nexus Education Private
// School, live website").
//
// Placement (see hero-showcase.css, loaded with this chunk): on laptops and
// up, bottom right of the hero, below every face in the footage; on phones and
// tablets, under the hero copy, clear of the footage band and the buttons. The
// stage keeps its size from the first render (Home.jsx renders the same empty
// stage while this chunk loads), so nothing moves when the devices appear.
//
// The laptop and phone are drawn in CSS (no frame images). Each slot can still
// take frame artwork through the `frames` prop:
//   frame: {
//     src: "/media/devices/laptop.webp",              // frame artwork, transparent screen
//     width: 2000, height: 1180,                       // intrinsic size of the artwork
//     screen: { x: 0.105, y: 0.064, w: 0.79, h: 0.79 }, // screen rect, 0–1 of the artwork
//     radius: "0.6%",                                  // optional screen corner radius
//   }
const SLOTS = [
  { slug: "nexus-education-private-school", screen: "home-desktop", role: "desktop" },
  // `bar`: the phone's status strip takes the page's top colour, as in a
  // mobile browser, so the camera never sits over the capture.
  { slug: "unity-and-hope-home-care", screen: "home-mobile", role: "phone", bar: "#ffffff" },
];

// "Live Website Work" -> "live website"; other labels as written.
function kindOf(project) {
  const label = project.label || categoryInfo(projectCategory(project)).label;
  return label.replace(/\s+work$/i, "").toLowerCase();
}

function resolveSlot(slot) {
  const project = publishedProjects.find((item) => item.slug === slot.slug);
  const capture = (projectScreens[slot.slug] || []).find((item) => item.id === slot.screen);
  if (!project || !capture) return null;
  const desktop = slot.role === "desktop";
  const kind = kindOf(project);
  return {
    ...slot,
    kind,
    name: `${project.title}, ${kind}`,
    href: `/projects/${project.slug}`,
    src: desktop && capture.srcSmall ? capture.srcSmall : capture.src,
    srcSet: desktop && capture.srcSmall ? `${capture.srcSmall} ${capture.smallWidth}w, ${capture.src} ${capture.width}w` : undefined,
    width: desktop && capture.smallWidth ? capture.smallWidth : capture.width,
    height: desktop && capture.smallHeight ? capture.smallHeight : capture.height,
  };
}

// The capture is decorative inside its link (the link carries the name), and
// always keeps its own aspect ratio: the screen box matches it exactly.
function Screenshot({ item, sizes }) {
  return (
    <img
      src={item.src}
      srcSet={item.srcSet}
      sizes={item.srcSet ? sizes : undefined}
      alt=""
      width={item.width}
      height={item.height}
      loading="lazy"
      decoding="async"
      fetchPriority="low"
    />
  );
}

function ArtworkDevice({ item, sizes }) {
  const { screen, radius } = item.frame;
  return (
    <span className="hx-hero-showcase-device" style={{ aspectRatio: `${item.frame.width} / ${item.frame.height}` }}>
      <span
        className="hx-hero-showcase-device-screen"
        style={{
          left: `${screen.x * 100}%`,
          top: `${screen.y * 100}%`,
          width: `${screen.w * 100}%`,
          height: `${screen.h * 100}%`,
          borderRadius: radius,
        }}
      >
        <Screenshot item={item} sizes={sizes} />
      </span>
      <img className="hx-hero-showcase-device-frame" src={item.frame.src} alt="" width={item.frame.width} height={item.frame.height} loading="lazy" decoding="async" />
    </span>
  );
}

function Laptop({ item, sizes }) {
  if (item.frame) return <ArtworkDevice item={item} sizes={sizes} />;
  return (
    <span className="hx-hero-showcase-laptop">
      <span className="hx-hero-showcase-laptop-lid">
        <span className="hx-hero-showcase-laptop-screen" style={{ aspectRatio: `${item.width} / ${item.height}` }}>
          <Screenshot item={item} sizes={sizes} />
        </span>
      </span>
      <span className="hx-hero-showcase-laptop-base" />
    </span>
  );
}

function Phone({ item }) {
  if (item.frame) return <ArtworkDevice item={item} />;
  return (
    <span className="hx-hero-showcase-phone">
      <span className="hx-hero-showcase-phone-screen">
        <span className="hx-hero-showcase-phone-bar" style={item.bar ? { background: item.bar } : undefined} />
        <span className="hx-hero-showcase-phone-page" style={{ aspectRatio: `${item.width} / ${item.height}` }}>
          <Screenshot item={item} />
        </span>
      </span>
    </span>
  );
}

export default function HeroShowcase({ frames = {} }) {
  const items = SLOTS.map(resolveSlot).filter(Boolean).map((item) => ({ ...item, frame: frames[item.role] }));
  if (items.length < 2) return null;
  const [desktop, phone] = items;
  const kinds = new Set(items.map((item) => item.kind));
  const groupLabel = kinds.size === 1 ? `Featured ${desktop.kind}s` : "Featured websites";

  return (
    <div className="hx-hero-showcase-stage">
      <div className="hx-hero-showcase-devices" role="group" aria-label={groupLabel}>
        <div className="hx-hero-showcase-item hx-hero-showcase-item--desktop">
          <Link to={desktop.href} className="hx-hero-showcase-link">
            <span className="sr-only">{desktop.name}</span>
            <Laptop item={desktop} sizes="(min-width: 1024px) 17rem, (min-width: 640px) 21rem, 17rem" />
          </Link>
        </div>
        <div className="hx-hero-showcase-item hx-hero-showcase-item--phone">
          <Link to={phone.href} className="hx-hero-showcase-link">
            <span className="sr-only">{phone.name}</span>
            <Phone item={phone} />
          </Link>
        </div>
      </div>
    </div>
  );
}
