import VideoPlayer from "@/components/public/VideoPlayer.jsx";

// One case-study walkthrough (props from projectVideosFor in
// src/data/showcaseVideos.js). VideoPlayer shows only the lazy poster until the
// visitor presses play: no video bytes are requested before that, nothing
// autoplays, and captions are off until the visitor turns them on.
export default function ProjectVideo({ video, className = "" }) {
  if (!video) return null;

  return (
    <VideoPlayer
      id={video.id}
      title={video.title}
      sources={video.sources}
      poster={video.poster}
      posterAlt={video.posterAlt}
      posterLoading="lazy"
      captions={video.captions}
      captionsDisplay={video.captionsDisplay}
      transcript={video.transcript}
      duration={video.duration}
      orientation={video.orientation}
      note={video.note}
      className={className}
    />
  );
}
