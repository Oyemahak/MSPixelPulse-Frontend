// Narrated project walkthroughs (V2 showcase, 2026-12-13), shown on the
// matching /projects/<slug> page and described there with VideoObject JSON-LD.
//
// Files live in /public/media/showcase/<media slug>/ and are loaded on demand:
// web MP4 only (H.264/AAC, faststart, 1280x720), a WebP poster and the
// original caption file. Masters, WebM copies and 9:16 verticals stay with the
// source project files, outside this repository.
//
// The honesty label shown in every frame ("Live client website" / "Demo
// website") is repeated beside the player as `label`. Narration is a synthetic
// (text-to-speech) voice and is never described as a human recording; the
// walkthroughs show public pages and fictional demo data only.

const uploadDate = "2026-12-13T00:00:00-05:00";
const narration = "Narration is synthetic (text-to-speech).";
const liveNote = `Live client website, public pages only. ${narration}`;
const demoNote = `Fictional demo website by MSPixelPulse. ${narration}`;

// `splitCaptions`: the original .vtt has a cue that needs three lines in the
// caption bar at a 320px viewport, so the player uses a .display.vtt copy with
// those cues split at a phrase break (same words; the original stays the
// linked text alternative).
function showcaseVideo({ media, splitCaptions = false, ...video }) {
  const base = `/media/showcase/${media}/${media}`;
  return {
    media,
    sources: [{ src: `${base}-web-1280x720.mp4`, type: "video/mp4" }],
    poster: `${base}-poster-1280x720.webp`,
    captions: `${base}.vtt`,
    ...(splitCaptions ? { captionsDisplay: `${base}.display.vtt` } : {}),
    orientation: "landscape",
    uploadDate,
    ...video,
  };
}

// Project slug -> its walkthroughs, in page order. SAVORA is one public
// project (storefront and operations dashboard), so both of its videos sit on
// /projects/savora-kitchen-table.
export const projectShowcaseVideos = {
  "nexus-education-private-school": [
    showcaseVideo({
      media: "nexus-education",
      splitCaptions: true,
      id: "showcase-nexus-education",
      title: "Nexus Education Private School — project walkthrough",
      label: "Live website",
      description:
        "A short narrated walkthrough of the Nexus Education Private School website, a live client website for an Ontario online high school: instant course search, consistent course pages built from structured data and a clear admissions path. Public pages only.",
      posterAlt:
        "Nexus Education Private School home page shown on a laptop and a phone, labelled Live client website, MSPixelPulse project showcase",
      transcript: [
        "Nexus Education Private School is a live client website for an Ontario online high school. Its challenge was a large course catalogue that could overwhelm families.",
        "So we built instant course search. Type a subject or a course code, and matching courses appear right away.",
        "Every course opens on a consistent detail page, built from reusable structured data.",
        "A clear admissions path guides the next step. Separately, we set up a Moodle learning platform for the school as a technical project. No login areas are shown here.",
        "Want a website like this? Request your free website demo at mspixelpulse.com.",
      ],
      duration: "0:44",
      isoDuration: "PT44S",
      note: liveNote,
    }),
  ],
  "unity-and-hope-home-care": [
    showcaseVideo({
      media: "unity-hope-home-care",
      id: "showcase-unity-hope-home-care",
      title: "Unity & Hope Home Care — project walkthrough",
      label: "Live website",
      description:
        "A short narrated walkthrough of the Unity & Hope Home Care website, a live client website for a non-medical home-care provider: services explained in plain language, a page for every service and a layout that stays easy to use on a phone. Public pages only.",
      posterAlt:
        "Unity & Hope Home Care home page shown on a laptop and a phone, labelled Live client website, MSPixelPulse project showcase",
      transcript: [
        "Unity & Hope Home Care is a live client website for a non-medical home-care provider.",
        "Families looking for care are often worried and short on time. So every service is explained in calm, plain language.",
        "Each service has its own page, with a clear path to request care or ask a question.",
        "And on a phone, everything stays readable, with call and get-started buttons always within reach.",
        "Want a website like this? Request your free website demo at mspixelpulse.com.",
      ],
      duration: "0:36",
      isoDuration: "PT36S",
      note: liveNote,
    }),
  ],
  "wedding-and-events": [
    showcaseVideo({
      media: "luma-weddings",
      id: "showcase-luma-weddings",
      title: "LUMA Weddings & Events — project walkthrough",
      label: "Demo website",
      description:
        "A short narrated walkthrough of LUMA Weddings & Events, a demo website for a fictional Toronto planning studio: search from the first screen, menus that map every service, portfolio filters, local videos, a clear planning process and a three-step inquiry.",
      posterAlt:
        "LUMA Weddings & Events demo home page shown on a laptop and a phone, labelled Demo website, MSPixelPulse project showcase",
      transcript: [
        "LUMA Weddings & Events is a demo website for a fictional Toronto planning studio. Right from the hero, visitors can search weddings, events, services and locations.",
        "Clear menus group every kind of support, on a laptop and in a full-screen phone menu.",
        "Concept stories can be filtered by feeling, format or setting, so couples find their style quickly.",
        "Short videos explore Toronto and Ontario, and a five-step process explains how planning works, from discover to celebrate.",
        "When a couple is ready, a short three-step inquiry form keeps the first message simple.",
        "Want a website like this? Request your free website demo at mspixelpulse.com.",
      ],
      duration: "0:49",
      isoDuration: "PT49S",
      note: demoNote,
    }),
  ],
  "aurel-immigration-legal": [
    showcaseVideo({
      media: "northstead-immigration",
      splitCaptions: true,
      id: "showcase-northstead-immigration",
      title: "Northstead Immigration — project walkthrough",
      label: "Demo website",
      description:
        "A short narrated walkthrough of Northstead Immigration, a demo website for a fictional Canadian immigration consultancy: a search-first home page, an educational pathway explorer, plain-language service pages, a consultation preview and a hub for international students.",
      posterAlt:
        "Northstead Immigration demo home page shown on a laptop and a phone, labelled Demo website, MSPixelPulse project showcase",
      transcript: [
        "Northstead Immigration is a demo website for a fictional Canadian immigration consultancy. Visitors can search from the home page, or start from a popular pathway.",
        "A pathway explorer suggests a relevant service and official reading. It is an educational guide, not an eligibility assessment.",
        "Service pages explain each stage in plain language, with official government resources and common questions.",
        "A consultation preview shows how booking could work, and says clearly that nothing is sent, stored or booked.",
        "And international students get their own hub, from study permits to work after graduation.",
        "Want a website like this? Request your free website demo at mspixelpulse.com.",
      ],
      duration: "0:50",
      isoDuration: "PT50S",
      note: demoNote,
    }),
  ],
  "aurel-frame": [
    showcaseVideo({
      media: "aurel-frame",
      splitCaptions: true,
      id: "showcase-aurel-frame",
      title: "AUREL FRAME Photography — project walkthrough",
      label: "Demo website",
      description:
        "A short narrated walkthrough of AUREL FRAME, a demo website for a fictional wedding and event photography studio: an editorial, image-led design, portfolio stories, sample prices in CAD or USD, a full-screen phone menu and how a shoot works.",
      posterAlt:
        "AUREL FRAME Photography demo home page shown on a laptop and a phone, labelled Demo website, MSPixelPulse project showcase",
      transcript: [
        "AUREL FRAME is a demo website for a fictional wedding and event photography studio. A full-bleed editorial hero lets the pictures lead.",
        "Portfolio stories, like The Garden Edit, unfold as large image sequences, using licensed stock as a mood board.",
        "Sample collections can be shown in Canadian or US dollars with one switch, so expectations are clear before anyone sends an inquiry.",
        "On a phone, a full-screen menu puts every page one tap away, with the currency switch at the top.",
        "And the experience page walks couples through every step, from the first hello to the final delivery.",
        "Want a website like this? Request your free website demo at mspixelpulse.com.",
      ],
      duration: "0:50",
      isoDuration: "PT50S",
      note: demoNote,
    }),
  ],
  "savora-kitchen-table": [
    showcaseVideo({
      media: "savora-restaurant",
      id: "showcase-savora-restaurant",
      title: "SAVORA — Kitchen & Table — project walkthrough",
      label: "Demo website",
      description:
        "A short narrated walkthrough of the SAVORA restaurant storefront, a fictional demo: dish search, menu search and categories, a page for every dish, a phone-friendly tab bar and the demo order flow through checkout, tracking and the kitchen. No real food or payments.",
      posterAlt:
        "SAVORA — Kitchen & Table demo storefront shown on a laptop and a phone, labelled Demo website, MSPixelPulse project showcase",
      transcript: [
        "SAVORA is a demo restaurant platform, built to show a complete ordering experience. It is fictional, so no real food or payments are involved. Guests can search dishes right from the hero.",
        "The full menu can be searched and filtered by category, so guests find a dish in seconds.",
        "Each dish has its own page, with clear pricing and a button to make it yours.",
        "On phones, a bottom tab bar keeps the menu, search, saved dishes and the bag within reach.",
        "And behind the storefront, the same demo order can be followed through checkout, tracking and a connected kitchen workspace.",
        "Want a website like this? Request your free website demo at mspixelpulse.com.",
      ],
      duration: "0:47",
      isoDuration: "PT47S",
      note: demoNote,
    }),
    showcaseVideo({
      media: "savora-operations-demo",
      splitCaptions: true,
      id: "showcase-savora-operations-demo",
      title: "SAVORA Operations Dashboard — project walkthrough",
      label: "Demo website",
      description:
        "A short narrated walkthrough of the SAVORA operations dashboard demo, running in an isolated workspace with sample data only: every order in one list, a live kitchen display, menu management and reports on demo data.",
      posterAlt:
        "SAVORA Operations Dashboard demo with sample data shown on a laptop, labelled Demo website, MSPixelPulse project showcase",
      transcript: [
        "This is the operations side of the SAVORA restaurant demo: a staff dashboard running in an isolated demo workspace, with sample data only.",
        "Orders placed on the storefront arrive here, each with its status, type and value.",
        "The kitchen display moves every ticket from new, to accepted, to preparing, to ready for pickup.",
        "Menu management keeps the storefront current, one dish at a time.",
        "And reports show the rhythm of service. Every figure is demo data, not real revenue.",
        "Need a client portal or dashboard like this? Request your free website demo at mspixelpulse.com.",
      ],
      duration: "0:43",
      isoDuration: "PT43S",
      note: `Fictional demo website by MSPixelPulse, sample data only. ${narration}`,
    }),
  ],
};

// An older, optional per-project field:
//   video: { mp4, webm, poster, captions, title, description, duration, uploadDate }
function legacyProjectVideo(project = {}) {
  const video = project.video;
  if (!video) return null;
  const sources = [
    video.webm && { src: video.webm, type: "video/webm" },
    video.mp4 && { src: video.mp4, type: "video/mp4" },
  ].filter(Boolean);
  if (!video.poster || !video.title || !sources.length) return null;
  return {
    id: `project-${project.slug || video.title}`,
    title: video.title,
    sources,
    poster: video.poster,
    posterAlt: `${project.title} video poster`,
    captions: video.captions,
    duration: video.duration,
    note: video.description,
    description: video.description,
    uploadDate: video.uploadDate,
  };
}

/** The walkthrough videos for a project page, as VideoPlayer props (plus SEO fields). */
export function projectVideosFor(project = {}) {
  const showcase = projectShowcaseVideos[project.slug];
  if (showcase?.length) return showcase;
  const legacy = legacyProjectVideo(project);
  return legacy ? [legacy] : [];
}

/** The newest upload date (YYYY-MM-DD) among a project's videos, if any. */
export function latestVideoDate(project) {
  return projectVideosFor(project)
    .map((video) => String(video.uploadDate || "").slice(0, 10))
    .filter(Boolean)
    .sort()
    .at(-1);
}

/**
 * VideoObject JSON-LD for one walkthrough. Only videos with the fields Google
 * requires (name, description, thumbnail, upload date) and a file to play are
 * described; anything else returns null.
 */
export function videoObjectJsonLd(video, { pageUrl, absolute, about, publisher }) {
  const mp4 = video?.sources?.find((source) => source.type === "video/mp4") || video?.sources?.[0];
  if (!video?.title || !video.description || !video.poster || !video.uploadDate || !mp4) return null;
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": `${pageUrl}#${video.id || "video"}`,
    name: video.title,
    description: video.description,
    thumbnailUrl: [absolute(video.poster)],
    uploadDate: video.uploadDate,
    ...(video.isoDuration ? { duration: video.isoDuration } : {}),
    contentUrl: absolute(mp4.src),
    inLanguage: "en",
    ...(video.transcript?.length ? { transcript: video.transcript.join(" ") } : {}),
    ...(about ? { about } : {}),
    ...(publisher ? { publisher } : {}),
  };
}
