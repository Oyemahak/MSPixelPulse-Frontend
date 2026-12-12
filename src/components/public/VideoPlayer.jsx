import { useRef, useState } from "react";
import { LuPlay } from "react-icons/lu";
import { trackEvent } from "@/lib/analytics.js";

// Click-to-play player for locally hosted marketing videos. Nothing is
// downloaded until the visitor presses play, sound never starts on its own,
// captions are on by default and a text transcript is available beside it.
export default function VideoPlayer({
  id,
  title,
  sources = [],
  poster,
  posterAlt = "",
  captions,
  transcript = [],
  duration,
  orientation = "landscape",
  note,
  className = "",
}) {
  const [playing, setPlaying] = useState(false);
  const milestones = useRef(new Set());
  if (!sources.length || !poster || !title) return null;

  const vertical = orientation === "portrait";
  const width = vertical ? 1080 : 1920;
  const height = vertical ? 1920 : 1080;
  const eventBase = { video_id: id || title, video_title: title };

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
      <div className="hx-video-frame">
        {playing ? (
          <video
            controls
            autoPlay
            playsInline
            preload="metadata"
            poster={poster}
            width={width}
            height={height}
            onTimeUpdate={onTimeUpdate}
            onEnded={() => trackEvent("video_complete", eventBase)}
          >
            {sources.map((source) => (
              <source key={source.src} src={source.src} type={source.type} />
            ))}
            {captions && <track kind="captions" src={captions} srcLang="en" label="English" default />}
          </video>
        ) : (
          <button
            type="button"
            className="hx-video-start"
            onClick={() => {
              setPlaying(true);
              trackEvent("video_start", eventBase);
            }}
            aria-label={`Play video: ${title}${duration ? ` (${duration})` : ""}`}
            data-analytics-ignore
          >
            <img src={poster} alt={posterAlt} loading="lazy" decoding="async" width={width} height={height} />
            <span className="hx-video-play" aria-hidden="true"><LuPlay /></span>
            {duration && <span className="hx-video-duration" aria-hidden="true">{duration}</span>}
          </button>
        )}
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
