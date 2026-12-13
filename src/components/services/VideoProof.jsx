import { Link } from "react-router-dom";
import { LuArrowRight, LuCirclePlay, LuClapperboard } from "react-icons/lu";
import VideoPlayer from "@/components/public/VideoPlayer.jsx";
import { SectionHead } from "@/components/services/ServiceBlocks.jsx";
import { adminPortalVideo, agencyPromoVideo, portalPromoVideo } from "@/data/media.js";
import { projectShowcaseVideos } from "@/data/showcaseVideos.js";

// /services/video-production: the videos MSPixelPulse has actually produced,
// with honest labels. Loaded after the page (it sits well below the fold), so
// no poster or player code competes with the hero. The shared click-to-play
// player never autoplays and never starts sound on its own; each keeps its
// captions, transcript and synthetic-narration note.
const promos = [
  { video: agencyPromoVideo, label: "Agency promo", tags: ["Synthetic narration", "Stock actors"] },
  { video: portalPromoVideo, label: "Product tour", tags: ["Synthetic narration", "Fictional demo data"] },
  { video: adminPortalVideo, label: "Product tour", tags: ["Synthetic narration", "Sample data"] },
];

const walkthroughProjects = [
  "nexus-education-private-school",
  "unity-and-hope-home-care",
  "wedding-and-events",
  "aurel-immigration-legal",
  "aurel-frame",
  "savora-kitchen-table",
];

// One card per project page (SAVORA has two walkthroughs on its page).
const walkthroughs = walkthroughProjects
  .map((slug) => {
    const videos = projectShowcaseVideos[slug] || [];
    return videos.length ? { ...videos[0], projectSlug: slug, durations: videos.map((video) => video.duration) } : null;
  })
  .filter(Boolean);

function shortTitle(title) {
  return title.replace(/\s+—\s+project walkthrough$/, "");
}

export default function VideoProof({ headingId = "service-videos-title" }) {
  return (
    <section id="our-videos" className="svc-section vp-section" aria-labelledby={headingId}>
      <SectionHead
        eyebrow="Our own videos"
        icon={LuClapperboard}
        title="Videos we have produced, labelled honestly"
        titleId={headingId}
        lead="Each of these was produced remotely by MSPixelPulse for its own website, from screen recordings, licensed stock and motion graphics. The narration is synthetic (AI text-to-speech), not a human voice. People on screen are licensed stock footage of actors, not MSPixelPulse clients."
      />

      <ul className="vp-promos">
        {promos.map(({ video, label, tags }) => (
          <li key={video.id} className="vp-promo">
            <p className="vp-tags">
              <span className="vp-tag vp-tag--kind">{label}</span>
              {tags.map((tag) => <span key={tag} className="vp-tag">{tag}</span>)}
            </p>
            <VideoPlayer {...video} posterLoading="lazy" />
          </li>
        ))}
      </ul>

      <div className="vp-walkthroughs">
        <h3>Project walkthroughs</h3>
        <p>
          Short narrated tours of real websites, recorded from public pages and demo data, each labelled on screen as a live
          client website or a demo website. They play on each project page, with captions and a transcript.
        </p>
        <ul className="vp-walk-grid">
          {walkthroughs.map((video) => {
            const live = video.label === "Live website";
            return (
              <li key={video.id}>
                <Link
                  className="vp-walk-card"
                  to={`/projects/${video.projectSlug}#project-video`}
                  data-analytics-cta="view_video_walkthrough"
                  data-analytics-placement="service_video_proof"
                >
                  <span className="vp-walk-thumb">
                    <img src={video.poster} alt="" width="1280" height="720" loading="lazy" decoding="async" />
                    <span className="vp-walk-play" aria-hidden="true"><LuCirclePlay /></span>
                  </span>
                  <span className="vp-walk-body">
                    <span className={`vp-tag ${live ? "vp-tag--live" : "vp-tag--demo"}`}>{live ? "Live client website" : "Demo website"}</span>
                    <strong>{shortTitle(video.title)}</strong>
                    <span className="vp-walk-meta">
                      {video.durations.length > 1 ? `${video.durations.length} videos (${video.durations.join(" and ")})` : video.duration} · synthetic narration
                    </span>
                    <span className="vp-walk-link">Watch on the project page <LuArrowRight aria-hidden="true" /></span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
