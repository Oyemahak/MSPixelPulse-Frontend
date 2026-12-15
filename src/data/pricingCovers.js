// Cover art for the /pricing cards: one small, original vector drawing per
// card, shown as a short band at the top of the card. Each card names its
// cover in src/data/pricingCatalog.js (`cover: "<key>"`);
// src/components/pricing/PricingCover.jsx draws it.
//
// The drawings are plain data (no JSX) so the tests can check them in Node:
// - every shape uses a class from `pricingCoverClasses`, styled with the site
//   tokens in src/styles/pricing-simple.css, so light and dark themes both
//   work without hard-coded colours here;
// - no third-party brand marks, device makers' shapes or fake results: the
//   only words are the "Ad" and "Sponsored" labels, and there are no digits.
//
// Shapes, in a 320 x 128 box:
//   ["r", x, y, width, height, radius, class]   rectangle
//   ["c", cx, cy, radius, class]                 circle
//   ["p", d, class]                              path
//   ["t", x, y, text, class, anchor?]            text label
//   ["g", transform, [shapes]]                   group

export const pricingCoverViewBox = { width: 320, height: 128 };

// Allowed classes (see the .pc-cover rules in pricing-simple.css).
export const pricingCoverClasses = [
  "pa", // paper card with a hairline border
  "pb", // paper sheet behind another one
  "ik", // grey text line
  "ik2", // darker grey heading line
  "cl", // empty calendar or list cell
  "a", // accent
  "a2", // second accent
  "as", // soft accent
  "a2s", // soft second accent
  "a3", // mid accent
  "ok", // done / checked
  "wm", // warm (hearts)
  "on", // white, drawn on an accent shape
  "vd", // video frame
  "sl", // hairline stroke
  "sa", // accent stroke
  "sd", // dashed connector
  "so", // white stroke on an accent shape
  "si", // grey icon stroke
  "cu", // pointer
  "lb", // label pill
  "tx", // label text
];

const R = (x, y, w, h, rx, cls) => ["r", x, y, w, h, rx, cls];
const C = (cx, cy, r, cls) => ["c", cx, cy, r, cls];
const P = (d, cls) => ["p", d, cls];
const T = (x, y, text, cls, anchor) => (anchor ? ["t", x, y, text, cls, anchor] : ["t", x, y, text, cls]);
const G = (x, y, shapes, scale = 1) => ["g", `translate(${x} ${y})${scale === 1 ? "" : ` scale(${scale})`}`, shapes];
const round = (value) => Math.round(value * 10) / 10;

/* ── Building blocks ─────────────────────────────────────────────────── */

// Grey text lines, one per width.
const lines = (x, y, widths, gap = 7, cls = "ik") => widths.map((w, i) => R(x, y + i * gap, w, 3, 1.5, cls));

// A browser window with a toolbar; content starts at y + 22.
const browser = (x, y, w, h) => [
  R(x, y, w, h, 8, "pa"),
  C(x + 9, y + 8, 2, "ik"),
  C(x + 16, y + 8, 2, "ik"),
  C(x + 23, y + 8, 2, "ik"),
  R(x + 32, y + 5.5, Math.min(w * 0.42, 72), 5, 2.5, "ik"),
  P(`M${x} ${y + 16}h${w}`, "sl"),
];

// A generic phone: rounded frame and a small speaker slot.
const phone = (x, y, w, h) => [R(x, y, w, h, 10, "pa"), R(x + w / 2 - 6, y + 5, 12, 2.5, 1.25, "ik")];

// Page hero: soft panel, heading, sub line and a button.
const hero = (x, y, w, h) => [
  R(x, y, w, h, 5, "as"),
  R(x + 8, y + h / 2 - 9, w * 0.45, 5, 2.5, "ik2"),
  R(x + 8, y + h / 2 - 1, w * 0.3, 3, 1.5, "ik"),
  R(x + 8, y + h / 2 + 5, 22, 6, 3, "a"),
  C(x + w - 18, y + h / 2, Math.min(10, h / 2 - 5), "a2s"),
];

// Icons, drawn around (0, 0).
const check = (s = 1, cls = "so") => P(`M${round(-4 * s)} 0l${round(2.8 * s)} ${round(2.8 * s)} ${round(5.2 * s)}-${round(5.6 * s)}`, cls);
const okDot = (x, y, r = 5) => G(x, y, [C(0, 0, r, "ok"), check(r / 5)]);
const heart = (x, y, s = 1, cls = "wm") => G(x, y, [P("M0 4.5C-6.5-.5-5.5-6 -2.6-6 -1.3-6 -.4-5.2 0-4.2.4-5.2 1.3-6 2.6-6 5.5-6 6.5-.5 0 4.5z", cls)], s);
const bubble = (x, y, cls = "si") => G(x, y, [P("M-5-4.5h10a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 1-1.5 1.5h-6l-3 2.5v-2.5h-1a1.5 1.5 0 0 1-1.5-1.5v-5a1.5 1.5 0 0 1 1.5-1.5z", cls)]);
const magnifier = (x, y, cls = "si") => G(x, y, [C(-1, -1, 3.2, cls), P("M1.4 1.4l2.6 2.6", cls)]);
const pointer = (x, y) => P(`M${x} ${y}v13l3.4-3.1 2.5 5.4 2.4-1.1-2.5-5.3 4.7-.4z`, "cu");
const handset = (x, y, r = 9) => G(x, y, [
  C(0, 0, r, "a"),
  P("M-4.6-3.8c.2-.9 1-1.5 1.8-1.4l1.2.2.9 2.6-1.3 1.1c.6 1.4 1.7 2.5 3.1 3.1l1.1-1.3 2.6.9.2 1.2c.1.8-.5 1.6-1.4 1.8-4.6.6-8.8-3.6-8.2-8.2z", "on"),
], r / 9);
const cart = (x, y) => G(x, y, [
  C(0, 0, 15, "a"),
  P("M-8-6h3l2.6 8.5h8.6l2-6H-4.2", "so"),
  C(-1.5, 6.5, 1.6, "on"),
  C(5, 6.5, 1.6, "on"),
]);
const shield = (x, y, s = 1) => G(x, y, [P("M0-16l14 5v8.5C14 6.5 8 12.5 0 16-8 12.5-14 6.5-14-2.5V-11z", "a"), check(1.3)], s);
const lock = (x, y) => G(x, y, [C(0, 0, 11, "a"), P("M-2.8-1.5v-2a2.8 2.8 0 0 1 5.6 0v2", "so"), R(-4.5, -1.5, 9, 7, 1.5, "on")]);
const play = (x, y, r, frame = "a", mark = "on") => G(x, y, [C(0, 0, r, frame), P(`M${round(-r * 0.3)} ${round(-r * 0.42)}l${round(r * 0.75)} ${round(r * 0.42)}-${round(r * 0.75)} ${round(r * 0.42)}z`, mark)]);
const sparkle = (x, y, s = 1, cls = "a2") => G(x, y, [P("M0-6c.6 3.4 2.6 5.4 6 6-3.4.6-5.4 2.6-6 6-.6-3.4-2.6-5.4-6-6 3.4-.6 5.4-2.6 6-6z", cls)], s);
const adLabel = (x, y, text = "Ad", w = 16) => [R(x, y, w, 9, 4.5, "lb"), T(x + w / 2, y + 6.6, text, "tx")];

function gear(r = 9, teeth = 8) {
  const points = [];
  for (let i = 0; i < teeth; i += 1) {
    const a = (i / teeth) * Math.PI * 2;
    const step = Math.PI / teeth;
    for (const [angle, radius] of [[a - step * 0.62, r * 0.76], [a - step * 0.34, r], [a + step * 0.34, r], [a + step * 0.62, r * 0.76]]) {
      points.push(`${round(Math.cos(angle) * radius)} ${round(Math.sin(angle) * radius)}`);
    }
  }
  return P(`M${points.join("L")}z`, "on");
}

// A small card on the side with up to five campaign rows.
function campaignCard(rows) {
  const widths = [38, 28, 42, 24, 34];
  return [
    R(220, 18, 70, 92, 8, "pa"),
    R(230, 28, 32, 4, 2, "ik2"),
    ...widths.flatMap((w, i) => (i < rows
      ? [C(233, 46 + i * 12, 2.5, i % 2 ? "a2" : "a"), R(240, 44 + i * 12, w, 4, 2, i % 2 ? "a2s" : "as")]
      : [C(233, 46 + i * 12, 2.5, "cl"), R(240, 44 + i * 12, w, 4, 2, "cl")])),
  ];
}

// A search results page whose top result is an ad.
function searchPage(x = 34, y = 12, w = 170, h = 104) {
  return [
    ...browser(x, y, w, h),
    R(x + 12, y + 24, 120, 11, 5.5, "pa"),
    magnifier(x + 20, y + 29.5),
    R(x + 28, y + 28, 52, 3, 1.5, "ik"),
    R(x + 8, y + 42, w - 16, 23, 5, "as"),
    ...adLabel(x + 14, y + 47),
    R(x + 34, y + 49, 70, 4, 2, "a"),
    R(x + 14, y + 59, 112, 3, 1.5, "ik"),
    R(x + 14, y + 72, 64, 4, 2, "ik2"),
    R(x + 14, y + 79, 122, 3, 1.5, "ik"),
    R(x + 14, y + 90, 56, 4, 2, "ik2"),
    R(x + 14, y + 97, 100, 3, 1.5, "ik"),
  ];
}

function searchAds(rows) {
  return [...searchPage(), pointer(128, 61), ...campaignCard(rows), handset(204, 98, 10)];
}

// A phone showing one social post. `sponsored` adds the label and a button.
function socialPost(x, y, { sponsored = false } = {}) {
  const w = 64;
  return [
    ...phone(x, y, w, 112),
    C(x + 12, y + 20, 5, "a2s"),
    R(x + 21, y + 16, 28, 3, 1.5, "ik2"),
    sponsored ? T(x + 21, y + 26.5, "Sponsored", "tx", "start") : R(x + 21, y + 22, 18, 2.5, 1.25, "ik"),
    R(x + 6, y + 30, w - 12, 44, 4, "as"),
    C(x + w - 18, y + 41, 5, "a2s"),
    P(`M${x + 6} ${y + 74}l16-19 10 11 7-6 15 14z`, "a3"),
    ...(sponsored
      ? [R(x + 6, y + 79, w - 12, 9, 4.5, "a"), R(x + 18, y + 82.5, w - 36, 2, 1, "on"), heart(x + 12, y + 97, 0.9), bubble(x + 27, y + 97)]
      : [heart(x + 12, y + 83, 0.9), bubble(x + 27, y + 83), ...lines(x + 6, y + 93, [44, 30])]),
  ];
}

// A month as a 4 x 7 grid. Posts fill cells; videos show a play mark.
const postOrder = [1, 3, 5, 8, 10, 12, 15, 17, 19, 22, 24, 26, 2, 9, 16, 23, 4, 11, 18, 25];
const videoOrder = [3, 10, 17, 24, 5, 19];
function calendar(posts, videos) {
  const filled = new Set(postOrder.slice(0, posts));
  const video = new Set(videoOrder.slice(0, videos));
  const cells = [];
  for (let i = 0; i < 28; i += 1) {
    const cx = 186 + (i % 7) * 14;
    const cy = 38 + Math.floor(i / 7) * 17;
    if (video.has(i)) cells.push(R(cx, cy, 12, 14, 3, "a2s"), P(`M${cx + 4.5} ${cy + 4}l4 3-4 3z`, "a2"));
    else if (filled.has(i)) cells.push(R(cx, cy, 12, 14, 3, "as"), C(cx + 6, cy + 7, 2, "a"));
    else cells.push(R(cx, cy, 12, 14, 3, "cl"));
  }
  return [
    R(176, 18, 116, 94, 8, "pa"),
    R(186, 26, 34, 4, 2, "ik2"),
    R(196, 14, 3, 8, 1.5, "ik2"),
    R(270, 14, 3, 8, 1.5, "ik2"),
    ...cells,
  ];
}

function social(posts, videos) {
  return [
    ...socialPost(72, 8),
    R(142, 20, 26, 14, 7, "pa"),
    heart(155, 27.5, 0.8),
    ...calendar(posts, videos),
  ];
}

// A small website card used in the package covers.
const miniSite = (x, y, w, h) => [...browser(x, y, w, h), ...hero(x + 8, y + 23, w - 16, 30), ...lines(x + 8, y + 60, [w * 0.6, w * 0.75, w * 0.45])];

// A small phone with a profile and a post grid.
const miniProfile = (x, y) => [
  ...phone(x, y, 48, 84),
  C(x + 24, y + 22, 8, "a2s"),
  R(x + 14, y + 34, 20, 3, 1.5, "ik2"),
  ...[0, 1, 2, 3, 4, 5].map((i) => R(x + 7 + (i % 3) * 12, y + 44 + Math.floor(i / 3) * 12, 10, 10, 2, i % 2 ? "a2s" : "as")),
  ...lines(x + 7, y + 72, [34]),
];

// A small phone with one post.
const miniPost = (x, y) => [
  ...phone(x, y, 48, 88),
  C(x + 10, y + 18, 4, "a2s"),
  R(x + 17, y + 16.5, 22, 3, 1.5, "ik2"),
  R(x + 5, y + 26, 38, 34, 3, "as"),
  P(`M${x + 5} ${y + 60}l12-14 8 8 5-4 13 10z`, "a3"),
  heart(x + 11, y + 68, 0.75),
  bubble(x + 23, y + 68),
  ...lines(x + 5, y + 76, [30]),
];

// A small ad result card.
const miniAd = (x, y, w = 64, h = 50) => [
  R(x, y, w, h, 8, "pa"),
  R(x + 7, y + 7, w - 14, 9, 4.5, "pa"),
  magnifier(x + 13, y + 11.5),
  R(x + 19, y + 10, w - 34, 3, 1.5, "ik"),
  ...adLabel(x + 7, y + 22),
  R(x + 26, y + 24, w - 34, 4, 2, "a"),
  ...lines(x + 7, y + 36, [w - 20, w - 30]),
];

// A small report card with a bar chart (no figures).
const miniReport = (x, y, w = 64, h = 46) => [
  R(x, y, w, h, 8, "pa"),
  R(x + 8, y + 8, 26, 4, 2, "ik2"),
  ...[10, 15, 13, 20].map((bar, i) => R(x + 10 + i * 12, y + h - 9 - bar, 7, bar, 2, i === 3 ? "a" : "as")),
  P(`M${x + 8} ${y + h - 8.5}h${w - 16}`, "sl"),
];

/* ── Covers ──────────────────────────────────────────────────────────── */

export const pricingCoverArt = {
  // Websites: one page, several pages, many pages, before and after.
  "site-one-page": [
    ...browser(84, 12, 152, 104),
    ...hero(94, 36, 132, 42),
    ...lines(94, 86, [92, 112, 70]),
    sparkle(254, 34, 1),
    sparkle(66, 92, 0.7, "a3"),
  ],
  "site-starter": [
    R(110, 6, 140, 96, 8, "pb"),
    R(101, 10, 140, 98, 8, "pb"),
    ...browser(92, 14, 140, 102),
    C(102, 41, 3, "a"),
    ...[0, 1, 2, 3, 4].map((i) => R(152 + i * 15, 39.5, 11, 3, 1.5, "ik")),
    ...hero(100, 50, 124, 30),
    ...[0, 1, 2].map((i) => R(100 + i * 42, 86, 38, 22, 4, i === 1 ? "a2s" : "as")),
  ],
  "site-growth": [
    ...browser(28, 14, 140, 100),
    C(38, 41, 3, "a"),
    ...[0, 1, 2, 3, 4].map((i) => R(86 + i * 15, 39.5, 11, 3, 1.5, "ik")),
    ...hero(36, 50, 124, 30),
    ...[0, 1, 2].map((i) => R(36 + i * 42, 86, 38, 20, 4, "as")),
    P("M240 38v8M208 46h64M208 46v8M240 46v8M272 46v8M208 76v8M240 76v8M272 76v8", "sd"),
    R(220, 14, 40, 24, 5, "pa"),
    R(226, 20, 28, 6, 3, "a"),
    R(226, 30, 18, 3, 1.5, "ik"),
    ...[0, 1, 2, 3, 4, 5].flatMap((i) => {
      const x = 196 + (i % 3) * 32;
      const y = 54 + Math.floor(i / 3) * 30;
      return [R(x, y, 24, 22, 4, "pa"), R(x + 4, y + 4, 16, 7, 2, i % 2 ? "a2s" : "as"), R(x + 4, y + 14, 12, 3, 1.5, "ik")];
    }),
  ],
  "site-redesign": [
    ...browser(26, 24, 116, 86),
    R(36, 48, 40, 26, 2, "ik"),
    R(82, 48, 50, 5, 0, "ik2"),
    R(82, 57, 30, 3, 0, "ik"),
    R(82, 63, 44, 3, 0, "ik"),
    R(36, 80, 28, 20, 0, "cl"),
    R(70, 84, 62, 3, 0, "ik"),
    R(70, 91, 40, 3, 0, "ik"),
    P("M152 67h18m-6-6 6 6-6 6", "sa"),
    ...browser(180, 14, 116, 100),
    ...hero(188, 38, 100, 34),
    ...[0, 1, 2].map((i) => R(188 + i * 34, 80, 30, 26, 4, i === 1 ? "a2s" : "as")),
    sparkle(296, 14, 1),
  ],

  // Online store: a product grid and a cart.
  store: [
    ...browser(52, 12, 180, 104),
    C(62, 39, 3, "a"),
    R(150, 36, 72, 7, 3.5, "cl"),
    ...[0, 1, 2].flatMap((i) => {
      const x = 62 + i * 54;
      return [
        R(x, 50, 48, 58, 5, "pa"),
        R(x + 4, 54, 40, 28, 3, i === 1 ? "a2s" : "as"),
        i === 0 ? C(x + 24, 68, 8, "a3") : i === 1 ? R(x + 17, 61, 14, 14, 3, "a2") : P(`M${x + 24} 59l9 16h-18z`, "a3"),
        R(x + 4, 87, 26, 3, 1.5, "ik2"),
        R(x + 4, 95, 40, 7, 3.5, i === 1 ? "a" : "cl"),
      ];
    }),
    cart(256, 40),
    C(267, 28, 5, "a2"),
    ...lines(242, 66, [34, 26]),
    R(242, 82, 40, 10, 5, "a"),
  ],

  // Website updates and support: checks, a shield and a short list.
  support: [
    ...browser(30, 18, 144, 96),
    ...hero(38, 42, 128, 30),
    ...lines(38, 80, [96, 116, 74]),
    shield(170, 84, 1),
    R(204, 22, 86, 84, 8, "pa"),
    R(214, 32, 36, 4, 2, "ik2"),
    ...[0, 1, 2, 3].flatMap((i) => [okDot(220, 50 + i * 15, 4.5), R(230, 48.5 + i * 15, [44, 36, 48, 30][i], 3, 1.5, "ik")]),
  ],

  // Search ads: a results page with an "Ad" label; rows for 1, 3 and 5 campaigns.
  "search-ads-1": searchAds(1),
  "search-ads-3": searchAds(3),
  "search-ads-5": searchAds(5),

  // Social media: a post and a month of scheduled posts (videos marked).
  "social-12": social(12, 0),
  "social-16": social(16, 4),
  "social-20": social(20, 6),
  "social-sponsored": [
    ...socialPost(84, 8, { sponsored: true }),
    pointer(126, 93),
    C(224, 64, 34, "cl"),
    C(224, 64, 24, "as"),
    C(224, 64, 14, "a3"),
    C(224, 64, 5, "a"),
    P("M266 26l-36 32", "sa"),
    P("M258 24l9 1-1 9", "sa"),
  ],

  // Growth packages: website + search + social, more pieces each tier.
  "package-launch": [
    R(28, 42, 60, 18, 9, "pa"),
    magnifier(40, 51),
    R(47, 49.5, 32, 3, 1.5, "ik"),
    P("M88 51h12M220 64h16", "sd"),
    ...miniSite(100, 14, 120, 100),
    ...miniProfile(236, 22),
    sparkle(48, 88, 1),
  ],
  "package-growth": [
    ...miniAd(22, 22),
    handset(78, 84, 9),
    P("M86 46h14M220 64h12", "sd"),
    ...miniSite(100, 14, 120, 100),
    ...miniPost(232, 20),
  ],
  "package-partnership": [
    ...miniAd(22, 8, 64, 50),
    ...miniReport(22, 66, 64, 48),
    P("M86 34h14M86 90h14M220 64h12", "sd"),
    ...miniSite(100, 14, 120, 100),
    shield(212, 100, 0.72),
    ...miniPost(232, 20),
  ],

  // Custom solutions.
  portal: [
    ...browser(40, 12, 240, 104),
    R(48, 34, 34, 74, 5, "as"),
    R(54, 42, 22, 5, 2.5, "a"),
    ...lines(54, 54, [22, 18, 22, 16], 9),
    R(92, 36, 64, 5, 2.5, "ik2"),
    C(264, 39, 6, "a2s"),
    ...[0, 1, 2].flatMap((i) => [R(92 + i * 60, 50, 54, 26, 5, "pa"), R(98 + i * 60, 56, 10, 10, 3, i === 1 ? "a2" : "a"), R(112 + i * 60, 57, 30, 3, 1.5, "ik2"), R(112 + i * 60, 63, 22, 3, 1.5, "ik")]),
    ...[0, 1, 2].map((i) => R(92, 84 + i * 9, 172, 6, 3, "cl")),
    lock(280, 104),
  ],
  automation: [
    R(26, 42, 46, 46, 10, "pa"),
    R(35, 52, 28, 5, 2.5, "ik2"),
    R(35, 61, 28, 6, 3, "cl"),
    R(35, 71, 18, 6, 3, "a"),
    R(100, 42, 46, 46, 10, "a"),
    G(123, 65, [gear(11), C(0, 0, 4, "a")]),
    R(174, 42, 46, 46, 10, "pa"),
    R(185, 55, 24, 18, 3, "as"),
    P("M185 56l12 9 12-9", "sa"),
    R(248, 42, 46, 46, 10, "pa"),
    okDot(271, 65, 11),
    ...[72, 146, 220].flatMap((x) => [P(`M${x + 5} 65h18`, "sa"), P(`M${x + 18} 60l5 5-5 5`, "sa")]),
    P("M123 42V28h148v14", "sd"),
    C(123, 28, 2.5, "a3"),
    C(271, 28, 2.5, "a3"),
  ],
  "online-courses": [
    ...browser(36, 12, 248, 104),
    R(46, 36, 128, 70, 6, "as"),
    play(110, 66, 13),
    R(56, 96, 108, 3, 1.5, "cl"),
    R(56, 96, 48, 3, 1.5, "a"),
    R(186, 36, 60, 5, 2.5, "ik2"),
    ...[0, 1, 2, 3].flatMap((i) => [
      i < 2 ? okDot(191, 53 + i * 12, 4.5) : C(191, 53 + i * 12, 4, "cl"),
      R(200, 51.5 + i * 12, [56, 46, 60, 40][i], 3, 1.5, i < 2 ? "ik2" : "ik"),
    ]),
    R(186, 100, 86, 5, 2.5, "cl"),
    R(186, 100, 43, 5, 2.5, "a"),
    G(284, 18, [C(0, 0, 13, "a2"), P("M0-6.5 9-2 0 2.5-9-2z", "on"), P("M-5.5 0.5v4c3.5 2.5 7.5 2.5 11 0v-4", "so")]),
  ],
  video: [
    R(36, 14, 176, 100, 10, "vd"),
    play(124, 54, 16),
    R(84, 80, 80, 8, 4, "on"),
    R(92, 82.5, 64, 3, 1.5, "a3"),
    R(50, 100, 148, 3, 1.5, "a3"),
    R(50, 100, 62, 3, 1.5, "a"),
    C(112, 101.5, 3.5, "on"),
    R(230, 16, 52, 96, 10, "vd"),
    play(256, 56, 10),
    R(238, 84, 36, 6, 3, "on"),
    R(242, 86, 28, 2, 1, "a3"),
    sparkle(296, 22, 0.9),
  ],
};

export const pricingCoverKeys = Object.keys(pricingCoverArt);
