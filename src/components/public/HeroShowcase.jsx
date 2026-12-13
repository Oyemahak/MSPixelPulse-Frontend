import { Link } from "react-router-dom";
import { LuArrowUpRight } from "react-icons/lu";
import { projectScreens } from "@/data/caseStudies/screens.js";
import { publishedProjects } from "@/data/projects.js";
import { categoryInfo, projectCategory } from "@/lib/portfolioStats.js";

// Homepage hero composition: real captures of published projects, layered as
// one desktop view and one phone view. Purely presentational; the hero copy
// carries the message.
//
// Device frames: each slot accepts an optional `frame` so realistic MacBook /
// iPhone artwork can be dropped in later without touching the layout:
//   frame: {
//     src: "/media/devices/macbook-pro-14.webp", // frame artwork, transparent screen
//     width: 2000, height: 1180,                  // intrinsic size of the artwork
//     screen: { x: 0.105, y: 0.064, w: 0.79, h: 0.79 }, // screen rect, 0–1 of the artwork
//     radius: "0.6%",                             // optional screen corner radius
//   }
// Without a frame the capture is shown frameless (rounded corners, soft shadow).
const SLOTS = [
  { slug: "nexus-education-private-school", screen: "home-desktop", role: "desktop" },
  { slug: "unity-and-hope-home-care", screen: "home-mobile", role: "phone" },
];

function resolveSlot(slot) {
  const project = publishedProjects.find((item) => item.slug === slot.slug);
  const capture = (projectScreens[slot.slug] || []).find((item) => item.id === slot.screen);
  if (!project || !capture) return null;
  const desktop = slot.role === "desktop";
  return {
    ...slot,
    title: project.title,
    label: categoryInfo(projectCategory(project)).label,
    href: `/projects/${project.slug}`,
    src: desktop && capture.srcSmall ? capture.srcSmall : capture.src,
    srcSet: desktop && capture.srcSmall ? `${capture.srcSmall} ${capture.smallWidth}w, ${capture.src} ${capture.width}w` : undefined,
    width: desktop && capture.smallWidth ? capture.smallWidth : capture.width,
    height: desktop && capture.smallHeight ? capture.smallHeight : capture.height,
    alt: capture.alt,
  };
}

function Capture({ item, sizes }) {
  const image = (
    <img
      src={item.src}
      srcSet={item.srcSet}
      sizes={item.srcSet ? sizes : undefined}
      alt={item.alt}
      width={item.width}
      height={item.height}
      loading="lazy"
      decoding="async"
    />
  );
  if (!item.frame) return <div className="hx-hero-showcase-screen">{image}</div>;
  const { screen, radius } = item.frame;
  return (
    <div className="hx-hero-showcase-device" style={{ aspectRatio: `${item.frame.width} / ${item.frame.height}` }}>
      <div
        className="hx-hero-showcase-device-screen"
        style={{
          left: `${screen.x * 100}%`,
          top: `${screen.y * 100}%`,
          width: `${screen.w * 100}%`,
          height: `${screen.h * 100}%`,
          borderRadius: radius,
        }}
      >
        {image}
      </div>
      <img className="hx-hero-showcase-device-frame" src={item.frame.src} alt="" width={item.frame.width} height={item.frame.height} loading="lazy" decoding="async" />
    </div>
  );
}

export default function HeroShowcase({ frames = {} }) {
  const items = SLOTS.map(resolveSlot).filter(Boolean).map((item) => ({ ...item, frame: frames[item.role] }));
  if (items.length < 2) return null;
  const [desktop, phone] = items;
  // One shared label ("Client project") reads as a heading for the links;
  // if the projects differ, each link carries its own.
  const shared = items.every((item) => item.label === desktop.label) ? desktop.label : "";

  // A self-contained card, set below the people in the background footage
  // (see .hx-hero-showcase-* in home-experience.css), so a project label never
  // sits beside a stock actor.
  return (
    <div className="hx-hero-showcase-stage">
      <div className="hx-hero-showcase-panel" role="group" aria-label="Recent websites by MSPixelPulse">
        <div className="hx-hero-showcase-caption">
          {shared && <p className="hx-hero-showcase-kind">{shared}s</p>}
          <ul>
            {items.map((item) => (
              <li key={item.slug}>
                <Link to={item.href} className="hx-hero-showcase-link">
                  {item.title}
                  {shared ? <span className="sr-only">, {shared.toLowerCase()}</span> : <small>{item.label}</small>}
                  <LuArrowUpRight aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="hx-hero-showcase-visual">
          <div className="hx-hero-showcase-item hx-hero-showcase-item--desktop">
            <Capture item={desktop} sizes="(min-width: 1280px) 26rem, 22rem" />
          </div>
          <div className="hx-hero-showcase-item hx-hero-showcase-item--phone">
            <Capture item={phone} />
          </div>
        </div>
      </div>
    </div>
  );
}
