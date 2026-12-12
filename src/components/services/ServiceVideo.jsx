import VideoPlayer from "@/components/public/VideoPlayer.jsx";

/**
 * Optional service video: { mp4, webm, poster, captions, title, transcript, duration }.
 * Rendered with the shared click-to-play player: poster first, nothing is
 * downloaded until the visitor presses play, never autoplays on load, and a
 * captions track is required.
 */
export default function ServiceVideo({ video, serviceSlug }) {
  if (!video?.poster || !(video.mp4 || video.webm) || !video.captions) return null;
  const sources = [
    video.webm ? { src: video.webm, type: "video/webm" } : null,
    video.mp4 ? { src: video.mp4, type: "video/mp4" } : null,
  ].filter(Boolean);

  return (
    <VideoPlayer
      id={serviceSlug ? `service-${serviceSlug}` : undefined}
      title={video.title || "Service overview video"}
      sources={sources}
      poster={video.poster}
      captions={video.captions}
      transcript={video.transcript || []}
      duration={video.duration}
    />
  );
}
