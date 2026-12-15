import { pricingCoverArt, pricingCoverViewBox } from "@/data/pricingCovers.js";

/**
 * The decorative cover band at the top of a /pricing card. The drawing is
 * plain data from src/data/pricingCovers.js; colours come from the site
 * tokens in pricing-simple.css, so it follows the light and dark themes.
 * Hidden from assistive technology: the card's heading names the card.
 */
function Shape({ shape }) {
  const [type, ...a] = shape;
  switch (type) {
    case "r":
      return <rect x={a[0]} y={a[1]} width={a[2]} height={a[3]} rx={a[4] || undefined} className={a[5]} />;
    case "c":
      return <circle cx={a[0]} cy={a[1]} r={a[2]} className={a[3]} />;
    case "p":
      return <path d={a[0]} className={a[1]} />;
    case "t":
      return <text x={a[0]} y={a[1]} className={a[3]} textAnchor={a[4] || "middle"}>{a[2]}</text>;
    case "g":
      return <g transform={a[0]}>{a[1].map((child, index) => <Shape key={index} shape={child} />)}</g>;
    default:
      return null;
  }
}

export default function PricingCover({ cover }) {
  const art = pricingCoverArt[cover];
  if (!art) return null;
  const { width, height } = pricingCoverViewBox;
  return (
    <div className="pc-cover" data-cover={cover} aria-hidden="true">
      <svg viewBox={`0 0 ${width} ${height}`} focusable="false" preserveAspectRatio="xMidYMid meet">
        {art.map((shape, index) => <Shape key={index} shape={shape} />)}
      </svg>
    </div>
  );
}
