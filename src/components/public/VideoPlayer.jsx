import { useEffect, useId, useRef, useState } from "react";
import { LuPlay } from "react-icons/lu";
import { trackEvent } from "@/lib/analytics.js";

// Click-to-play player for locally hosted marketing videos.
// - Nothing but the poster (and the small captions file) downloads until the
//   visitor presses play; sound never starts on its own.
// - The designed poster covers the player until the first frame is actually
//   playing, so there is never a black or grey rectangle: not before the
//   poster image arrives (the frame itself is a branded panel), not while the
//   video buffers, and not if it fails (the poster stays, with a message and a
//   way to read the transcript instead).
// - play() is called directly inside the click handler, so Safari treats it as
//   a user gesture and plays with sound.
// - Captions are on by default and a text transcript is available beside it.
// - Keyboard focus follows the content: from the play button to the video when
//   it starts, or to the message if it fails.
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
  // idle → loading (pressed, buffering) → playing, or → error (the poster
  // stays up with a message). An interrupted play() returns to idle.
  const [state, setState] = useState("idle");
  const videoRef = useRef(null);
  const startRef = useRef(null);
  const errorRef = useRef(null);
  const transcriptRef = useRef(null);
  const focusPending = useRef(false);
  const attempt = useRef(0);
  const [failure, setFailure] = useState("load");
  const milestones = useRef(new Set());
  const uid = useId();

  // Move focus once the new state is on screen, but only if the visitor was
  // on the play button (never steal focus from elsewhere on the page).
  useEffect(() => {
    if (!focusPending.current) return;
    if (state === "playing") {
      focusPending.current = false;
      videoRef.current?.focus({ preventScroll: true });
    } else if (state === "error") {
      focusPending.current = false;
      errorRef.current?.focus({ preventScroll: true });
    } else if (state === "idle") {
      focusPending.current = false;
      startRef.current?.focus({ preventScroll: true });
    }
  }, [state]);

  if (!sources.length || !poster || !title) return null;

  const vertical = orientation === "portrait";
  const width = vertical ? 1080 : 1920;
  const height = vertical ? 1920 : 1080;
  const eventBase = { video_id: id || title, video_title: title };
  const playing = state === "playing";
  const transcriptId = `${uid}-transcript`;

  function fail(reason = "load") {
    setFailure(reason);
    setState((current) => (current === "playing" ? current : "error"));
  }

  function start() {
    const video = videoRef.current;
    if (!video || (state !== "idle" && state !== "error")) return;
    const fromError = Boolean(errorRef.current?.contains(document.activeElement));
    focusPending.current = fromError || document.activeElement === startRef.current;
    // The message is about to go; keep focus on the play button meanwhile.
    if (fromError) startRef.current?.focus({ preventScroll: true });
    if (state === "error") video.load();
    setState("loading");
    trackEvent("video_start", eventBase);
    video.muted = false;
    // Safari only honours `default` on a captions track when the visitor's
    // system caption setting asks for it; turn them on explicitly (they can
    // still be switched off from the player controls).
    for (const track of video.textTracks || []) {
      if (track.kind === "captions") track.mode = "showing";
    }
    const current = ++attempt.current;
    const request = video.play();
    if (request?.catch) {
      request.catch((error) => {
        // A retry calls load(), which rejects the previous attempt's promise.
        if (current !== attempt.current) return;
        if (error?.name === "AbortError") {
          // Interrupted (e.g. a new load): go back to the play button unless
          // playback started anyway.
          setState((current) => (current === "loading" ? "idle" : current));
          return;
        }
        fail(error?.name === "NotAllowedError" ? "start" : "load");
      });
    }
  }

  function openTranscript() {
    const details = transcriptRef.current;
    if (!details) return;
    details.open = true;
    details.querySelector("summary")?.focus();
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
          controls={playing}
          playsInline
          preload="none"
          poster={poster}
          width={width}
          height={height}
          aria-label={title}
          tabIndex={playing ? 0 : -1}
          onPlaying={() => setState("playing")}
          onTimeUpdate={onTimeUpdate}
          onEnded={() => trackEvent("video_complete", eventBase)}
          onError={() => fail()}
        >
          {sources.map((source, index) => (
            // A missing file fires "error" on its <source>, not on <video>.
            <source key={source.src} src={source.src} type={source.type} onError={index === sources.length - 1 ? () => fail() : undefined} />
          ))}
          {captions && <track kind="captions" src={captions} srcLang="en" label="English" default />}
        </video>
        <div className="hx-video-cover" aria-hidden={playing || undefined}>
          <button
            ref={startRef}
            type="button"
            className="hx-video-start"
            onClick={start}
            tabIndex={playing ? -1 : undefined}
            aria-label={`${state === "error" ? "Try again: play video" : "Play video"}: ${title}${duration ? ` (${duration})` : ""}`}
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
              <span className="hx-video-cta-label">{state === "error" ? "Try again" : "Play video"}</span>
              {duration && state !== "error" && <span className="hx-video-duration">{duration}</span>}
            </span>
          </button>
          {state === "error" && (
            <div ref={errorRef} className="hx-video-error" role="alert" tabIndex={-1}>
              <p>{failure === "start" ? "The video couldn’t start." : "The video couldn’t load."}</p>
              <button type="button" onClick={start}>Try again</button>
              {transcript.length > 0 ? (
                <button type="button" onClick={openTranscript} aria-controls={transcriptId}>
                  Read the transcript instead
                </button>
              ) : (
                captions && <a href={captions}>Open the captions</a>
              )}
            </div>
          )}
        </div>
      </div>
      <figcaption>
        <strong>{title}</strong>
        {note && <span>{note}</span>}
      </figcaption>
      {transcript.length > 0 && (
        <details ref={transcriptRef} id={transcriptId} className="hx-video-transcript">
          <summary>Read the transcript</summary>
          {transcript.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </details>
      )}
    </figure>
  );
}
