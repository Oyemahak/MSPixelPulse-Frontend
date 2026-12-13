import { useRef, useState } from "react";
import { LuPlay } from "react-icons/lu";
import { trackEvent } from "@/lib/analytics.js";

// Click-to-play player for locally hosted marketing videos.
// - Nothing but the poster (and the small captions file) downloads until the
//   visitor presses play; sound never starts on its own.
// - The designed poster covers the player until the first frame is actually
//   playing, so there is never a black rectangle: not before the poster image
//   arrives (the frame itself is a branded panel), not while the video buffers.
// - play() is called directly inside the click handler, so Safari treats it as
//   a user gesture and plays with sound.
// - Captions are on by default and a text transcript is available beside it.
export default function VideoPlayer({
  id,
  title,
  sources = [],
  poster,
  posterAlt = "",
  posterLoading = "lazy",
  captions,
  transcript = [],
  duration,
  orientation = "landscape",
  note,
  className = "",
}) {
  // idle → loading (pressed, buffering) → playing; "ready" = native controls
  // only, used if the browser refuses to start playback from the button.
  const [state, setState] = useState("idle");
  const videoRef = useRef(null);
  const milestones = useRef(new Set());
  if (!sources.length || !poster || !title) return null;

  const vertical = orientation === "portrait";
  const width = vertical ? 1080 : 1920;
  const height = vertical ? 1920 : 1080;
  const eventBase = { video_id: id || title, video_title: title };
  const coverVisible = state === "idle" || state === "loading";

  function start() {
    const video = videoRef.current;
    if (!video || state !== "idle") return;
    setState("loading");
    trackEvent("video_start", eventBase);
    video.muted = false;
    // Safari only honours `default` on a captions track when the visitor's
    // system caption setting asks for it; turn them on explicitly (they can
    // still be switched off from the player controls).
    for (const track of video.textTracks || []) {
      if (track.kind === "captions") track.mode = "showing";
    }
    const attempt = video.play();
    if (attempt?.catch) {
      attempt.catch((error) => {
        if (error?.name === "AbortError") return;
        // Let the visitor use the native controls instead of a dead button.
        setState("ready");
      });
    }
  }

  function onTimeUpdate(event) {
    const video = event.currentTarget;
    if (!video.duration) return;
    const percent = (video.currentTime / video.duration) * 100;
    [25, 50, 75].forEach((mark) => {
      if (percent >= mark && !milestones.current.has(mark)) {
        milestones.current.add(mark);
        trackEvent("video_progress", { ...eventBase, video_percent: String(mark) });
      }
    });
  }

  return (
    <figure className={`hx-video${vertical ? " hx-video--portrait" : ""} ${className}`.trim()}>
      <div className="hx-video-frame" data-state={state}>
        <video
          ref={videoRef}
          controls={!coverVisible}
          playsInline
          preload="none"
          width={width}
          height={height}
          aria-label={title}
          tabIndex={coverVisible ? -1 : undefined}
          onPlaying={() => setState("playing")}
          onTimeUpdate={onTimeUpdate}
          onEnded={() => trackEvent("video_complete", eventBase)}
          onError={() => setState((current) => (current === "loading" ? "ready" : current))}
        >
          {sources.map((source) => (
            <source key={source.src} src={source.src} type={source.type} />
          ))}
          {captions && <track kind="captions" src={captions} srcLang="en" label="English" default />}
        </video>
        <button
          type="button"
          className="hx-video-start"
          onClick={start}
          tabIndex={coverVisible ? undefined : -1}
          aria-hidden={coverVisible ? undefined : true}
          aria-label={`Play video: ${title}${duration ? ` (${duration})` : ""}`}
          aria-busy={state === "loading" || undefined}
          data-analytics-ignore
        >
          {/* Shown on the branded panel until the poster image arrives. */}
          <span className="hx-video-placeholder" aria-hidden="true">
            <small>MSPixelPulse</small>
            {title}
          </span>
          <img
            src={poster}
            alt={posterAlt}
            loading={posterLoading}
            decoding="async"
            width={width}
            height={height}
          />
          {/* Bottom-left, so it never covers the title designed into the poster. */}
          <span className="hx-video-cta" aria-hidden="true">
            <span className="hx-video-play"><LuPlay /></span>
            <span className="hx-video-cta-label">Play video</span>
            {duration && <span className="hx-video-duration">{duration}</span>}
          </span>
        </button>
      </div>
      <figcaption>
        <strong>{title}</strong>
        {note && <span>{note}</span>}
      </figcaption>
      {transcript.length > 0 && (
        <details className="hx-video-transcript">
          <summary>Read the transcript</summary>
          {transcript.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </details>
      )}
    </figure>
  );
}
