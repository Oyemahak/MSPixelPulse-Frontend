import {
  LuAccessibility,
  LuBadgeCheck,
  LuFileText,
  LuLayoutDashboard,
  LuLifeBuoy,
  LuMapPin,
  LuMessagesSquare,
  LuSearchCheck,
  LuShieldCheck,
  LuSmartphone,
  LuSparkles,
} from "react-icons/lu";
import { trustPointItems, trustPointPlacements } from "@/data/trustPoints.js";
import "@/styles/trust-points.css";

const icons = {
  accessibility: LuAccessibility,
  check: LuBadgeCheck,
  dashboard: LuLayoutDashboard,
  file: LuFileText,
  lifebuoy: LuLifeBuoy,
  map: LuMapPin,
  messages: LuMessagesSquare,
  search: LuSearchCheck,
  shield: LuShieldCheck,
  smartphone: LuSmartphone,
  sparkles: LuSparkles,
};

// An understated row of verifiable reasons to work with MSPixelPulse.
// `placement` picks the 4–6 items for a page (src/data/trustPoints.js).
export default function TrustPoints({
  placement,
  heading = "Working with MSPixelPulse",
  headingLevel = "h2",
  className = "",
}) {
  const keys = trustPointPlacements[placement] || [];
  const items = keys.map((key) => ({ key, ...trustPointItems[key] })).filter((item) => item.title);
  if (!items.length) return null;
  const Heading = headingLevel;
  const headingId = `trust-points-${placement}`;

  return (
    <section className={`trust-points ${className}`.trim()} aria-labelledby={headingId}>
      <Heading id={headingId} className="trust-points-title">{heading}</Heading>
      <ul className="trust-points-list" data-count={items.length}>
        {items.map((item) => {
          const Icon = icons[item.icon] || LuBadgeCheck;
          return (
            <li key={item.key} className="trust-point">
              <span className="trust-point-icon" aria-hidden="true"><Icon /></span>
              <span className="trust-point-copy">
                <strong>{item.title}</strong>
                <span>{item.body}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
