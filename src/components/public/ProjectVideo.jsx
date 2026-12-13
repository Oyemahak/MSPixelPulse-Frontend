import VideoPlayer from "@/components/public/VideoPlayer.jsx";

// Optional case-study video. A project may carry
//   video: { mp4, webm, poster, captions, title, description, duration, uploadDate }
// Only the poster is shown until the visitor presses play: no video bytes are
// requested before that, nothing autoplays on load, and captions are attached.
function projectVideoSources(video = {}) {
  return [
    video.webm && { src: video.webm, type: "video/webm" },
    video.mp4 && { src: video.mp4, type: "video/mp4" },
  ].filter(Boolean);
}

function hasProjectVideo(video) {
  return Boolean(video && video.poster && video.title && projectVideoSources(video).length);
}

export default function ProjectVideo({ video, projectTitle, className = "" }) {
  if (!hasProjectVideo(video)) return null;

  return (
    <VideoPlayer
      id={`project-${video.title}`}
      title={video.title}
      sources={projectVideoSources(video)}
      poster={video.poster}
      posterAlt={`${projectTitle} video poster`}
      captions={video.captions}
      duration={video.duration}
      note={video.description}
      className={className}
    />
  );
}
