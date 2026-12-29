import { useEffect, useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { LuCaptions, LuMaximize, LuMinimize, LuPlay } from "react-icons/lu";
import { trackEvent } from "@/lib/analytics.js";
import { POSTER_SIZES, posterSrcSet } from "@/lib/videoPoster.js";

// Click-to-play player for locally hosted marketing videos.
// - Nothing but the poster (and, with captions on, the small captions file)
//   downloads until the visitor presses play; sound never starts on its own.
//   The <source> and <track> elements are not even in the page until the
//   player comes within APPROACH_MARGIN of the viewport (or is pressed), so
//   no browser can fetch video bytes or metadata for a player far down the
//   page; with Save-Data on they are attached only when play is pressed.
// - The poster is a responsive image (src/lib/videoPoster.js): a phone gets a
//   480-960px copy instead of the 1280px desktop poster.
// - The designed poster covers the player until the first frame is actually
//   playing, so there is never a black or grey rectangle: not before the
//   poster image arrives (the frame itself is a branded panel), not while the
//   video buffers, and not if it fails (the poster stays, with a message and a
//   way to read the transcript instead).
// - play() is called directly inside the click handler, so Safari treats it as
//   a user gesture and plays with sound.
// - Keyboard focus follows the content: from the play button to the video when
//   it starts, or to the message if it fails.
//
// Video caption standard (every video on the site):
// - Captions are off by default; the Captions button turns them on, and the
//   choice is remembered for the session.
// - The browser never draws captions over the picture. With captions on, the
//   track is "showing" (so the browser's own captions menu shows the real
//   state and can turn them off), but its native rendering is hidden with
//   CSS; the active cue is shown in a caption bar below the picture, inside
//   the player frame: at most two lines, never over the video or controls.
// - The Captions button and the browser's menu (Chrome ⋮ > Captions,
//   Safari CC) are the same switch: either one turns captions on or off.
// - Full screen fullscreens the whole frame (picture plus caption bar). Only
//   in native video fullscreen (iPhone, or the browser's own fullscreen of
//   the video), where the bar can't be seen, are cues drawn natively.
// - Point `captions` at the original .vtt (linked as the text alternative);
//   if any cue needs more than two lines at a 320px viewport, add a
//   *.display.vtt copy with those cues split and pass it as
//   `captionsDisplay`. Videos are never re-rendered with burned-in text.
// - A transcript beside the player is kept as it is.
const CAPTIONS_KEY = "mspixelpulse-video-captions";
const PLAY_EVENT = "mspixelpulse:video-play";
const APPROACH_MARGIN = "600px 0px";

function saveData() {
  const connection = typeof navigator === "undefined" ? null : navigator.connection;
  return Boolean(connection?.saveData);
}

function storedCaptions() {
  try {
    return window.sessionStorage.getItem(CAPTIONS_KEY) === "on";
  } catch {
    return false;
  }
}

function cueText(track) {
  return Array.from(track?.activeCues || [])
    .map((cue) => cue.text || "")
    .join(" ")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function fullscreenElement() {
  return document.fullscreenElement || document.webkitFullscreenElement || null;
}

export default function VideoPlayer({
  id,
  title,
  sources = [],
  poster,
  posterAlt = "",
  posterLoading = "lazy",
  captions,
  captionsDisplay,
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
  const frameRef = useRef(null);
  const uid = useId();
  const [captionsOn, setCaptionsOn] = useState(false);
  const [caption, setCaption] = useState("");
  const [frameFullscreen, setFrameFullscreen] = useState(false);
  const [videoFullscreen, setVideoFullscreen] = useState(false);
  const [iosFullscreen, setIosFullscreen] = useState(false);
  const posterRef = useRef(null);
  const [posterFailed, setPosterFailed] = useState(false);
  // The poster copy the browser chose from the srcset; reused as the <video>
  // poster once playback starts, so pressing play does not fetch another one.
  const [posterShown, setPosterShown] = useState(poster);
  // Whether the <source>/<track> elements are in the page yet (see above).
  const [attached, setAttached] = useState(false);

  // Attach the sources once the player approaches the viewport. preload="none"
  // still means nothing downloads before play; this only lets the browser pick
  // a source in advance. Save-Data visitors skip it (attached on play).
  useEffect(() => {
    const frame = frameRef.current;
    if (attached || !frame || saveData() || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setAttached(true);
        observer.disconnect();
      },
      { rootMargin: APPROACH_MARGIN },
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, [attached]);

  // One narrated video at a time: when this player starts, every other
  // VideoPlayer on the page pauses (the muted hero background is not a
  // VideoPlayer and is left alone).
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    const onPlay = () => window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: video }));
    const onOtherPlay = (event) => {
      if (event.detail !== video && !video.paused) video.pause();
    };
    video.addEventListener("play", onPlay);
    window.addEventListener(PLAY_EVENT, onOtherPlay);
    return () => {
      video.removeEventListener("play", onPlay);
      window.removeEventListener(PLAY_EVENT, onOtherPlay);
    };
  }, []);

  // In case the poster request failed before React attached onError.
  useEffect(() => {
    const img = posterRef.current;
    if (img?.complete && img.naturalWidth === 0) setPosterFailed(true);
  }, []);

  function setCaptions(next) {
    setCaptionsOn(next);
    try {
      window.sessionStorage.setItem(CAPTIONS_KEY, next ? "on" : "off");
    } catch {
      // Storage blocked: the choice lasts for this page only.
    }
  }

  // The visitor's choice for this session (off unless they turned it on).
  useEffect(() => {
    setCaptionsOn(storedCaptions());
  }, []);

  // Captions on = the track is "showing", in every state. Outside native
  // video fullscreen the frame carries data-captions="bar", which hides the
  // browser's own cue rendering (home-experience.css) while cuechange feeds
  // the caption bar; in native fullscreen the attribute goes, so the cues are
  // drawn natively there and only there.
  const nativeFullscreen = videoFullscreen || iosFullscreen;
  // The mode this player last wrote, so the "change" listener below can tell
  // its own writes from the browser's captions menu.
  const expectedMode = useRef("disabled");
  useEffect(() => {
    const video = videoRef.current;
    if (!video?.textTracks) return undefined;
    const tracks = Array.from(video.textTracks).filter((track) => track.kind === "captions" || track.kind === "subtitles");
    const mode = captionsOn ? "showing" : "disabled";
    expectedMode.current = mode;
    const update = (event) => setCaption(cueText(event.currentTarget));
    tracks.forEach((track, index) => {
      track.mode = index === 0 ? mode : "disabled";
      track.addEventListener("cuechange", update);
    });
    setCaption(captionsOn ? cueText(tracks[0]) : "");
    return () => tracks.forEach((track) => track.removeEventListener("cuechange", update));
    // `attached`: the <track> only exists once the sources are attached.
  }, [captionsOn, attached]);

  // The browser's own captions menu (Chrome's ⋮ > Captions, Safari's CC
  // button, also inside native fullscreen) is the same switch as the
  // Captions button: a track turned "showing" switches captions on, Off
  // ("disabled") switches them off, and the choice is stored. Changes that
  // match the player's own last write are ignored, so this can't loop.
  useEffect(() => {
    const list = videoRef.current?.textTracks;
    if (!list?.addEventListener) return undefined;
    const onChange = () => {
      const tracks = Array.from(list).filter((track) => track.kind === "captions" || track.kind === "subtitles");
      const showing = tracks.find((track) => track.mode === "showing");
      const next = showing ? "showing" : "disabled";
      if (next === expectedMode.current) return;
      if (showing && showing !== tracks[0]) {
        // Only the first track feeds the bar; keep the choice on that one.
        tracks.forEach((track, index) => {
          track.mode = index === 0 ? "showing" : "disabled";
        });
      }
      expectedMode.current = next;
      setCaptions(Boolean(showing));
    };
    list.addEventListener("change", onChange);
    return () => list.removeEventListener("change", onChange);
  }, []);

  // Which fullscreen is active: our frame (captions stay in their bar) or the
  // bare video element / iOS native player (captions drawn natively).
  useEffect(() => {
    const video = videoRef.current;
    const onChange = () => {
      const element = fullscreenElement();
      setFrameFullscreen(Boolean(element) && element === frameRef.current);
      setVideoFullscreen(Boolean(element) && element === videoRef.current);
    };
    const onBegin = () => setIosFullscreen(true);
    const onEnd = () => setIosFullscreen(false);
    document.addEventListener("fullscreenchange", onChange);
    document.addEventListener("webkitfullscreenchange", onChange);
    video?.addEventListener("webkitbeginfullscreen", onBegin);
    video?.addEventListener("webkitendfullscreen", onEnd);
    return () => {
      document.removeEventListener("fullscreenchange", onChange);
      document.removeEventListener("webkitfullscreenchange", onChange);
      video?.removeEventListener("webkitbeginfullscreen", onBegin);
      video?.removeEventListener("webkitendfullscreen", onEnd);
    };
  }, []);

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
  const eventBase = { video_id: id || title };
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
    // Pressed before the player came near the viewport (or with Save-Data):
    // put the sources in now, synchronously, and load() so the browser picks
    // one at once (Safari otherwise leaves play() pending), all still inside
    // the click (Safari only plays with sound from a user gesture).
    if (!attached) {
      flushSync(() => setAttached(true));
      video.load();
    } else if (state === "error") video.load();
    setState("loading");
    video.muted = false;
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

  function toggleCaptions() {
    setCaptions(!captionsOn);
  }

  function toggleFullscreen() {
    const frame = frameRef.current;
    const video = videoRef.current;
    if (!frame || !video) return;
    if (fullscreenElement()) {
      (document.exitFullscreen || document.webkitExitFullscreen)?.call(document);
      return;
    }
    const request = frame.requestFullscreen || frame.webkitRequestFullscreen;
    if (request && (document.fullscreenEnabled || document.webkitFullscreenEnabled)) {
      const result = request.call(frame);
      if (result?.catch) result.catch(() => {});
      return;
    }
    // iPhone: only the video element itself can go fullscreen (native player,
    // native captions while it lasts; see the track effect above).
    if (video.webkitEnterFullscreen) {
      if (state === "idle" || state === "error") start();
      try {
        video.webkitEnterFullscreen();
      } catch {
        // Not ready yet; playback has started and the button works next time.
      }
    }
  }

  function openTranscript() {
    const details = transcriptRef.current;
    if (!details) return;
    details.open = true;
    details.querySelector("summary")?.focus();
  }

  // Once per page view: a replay is not a second viewer.
  function trackOnce(mark, name) {
    if (milestones.current.has(mark)) return;
    milestones.current.add(mark);
    trackEvent(name, eventBase);
  }

  // Counted when the picture moves, so a video that fails to load is not a start.
  function onPlaying() {
    setState("playing");
    trackOnce("start", "site_video_start");
  }

  function onTimeUpdate(event) {
    const video = event.currentTarget;
    if (!video.duration) return;
    const percent = (video.currentTime / video.duration) * 100;
    [25, 50, 75].forEach((mark) => {
      if (percent >= mark && !milestones.current.has(mark)) {
        milestones.current.add(mark);
        trackEvent("site_video_progress", { ...eventBase, video_percent: String(mark) });
      }
    });
  }

  return (
    <figure className={`hx-video${vertical ? " hx-video--portrait" : ""} ${className}`.trim()}>
      <div
        ref={frameRef}
        className="hx-video-frame"
        data-state={state}
        data-fullscreen={frameFullscreen || undefined}
        data-captions={nativeFullscreen ? undefined : "bar"}
      >
        <div className="hx-video-screen">
          <video
            ref={videoRef}
            controls={playing}
            playsInline
            preload="none"
            // The cover shows the poster until playback; the attribute (for a
            // native-controls fallback) is set only once the visitor presses
            // play, because a <video poster> downloads eagerly even off-screen.
            poster={state === "idle" ? undefined : posterShown}
            width={width}
            height={height}
            aria-label={title}
            // Captions live outside the picture, so the browser's own
            // fullscreen and picture-in-picture (which would drop them) are off;
            // the player's Full screen button takes the whole frame instead.
            controlsList="nofullscreen"
            disablePictureInPicture
            tabIndex={playing ? 0 : -1}
            onPlaying={onPlaying}
            onTimeUpdate={onTimeUpdate}
            onEnded={() => trackOnce("complete", "site_video_complete")}
            onError={() => fail()}
          >
            {attached && sources.map((source, index) => (
              // A missing file fires "error" on its <source>, not on <video>.
              <source key={source.src} src={source.src} type={source.type} onError={index === sources.length - 1 ? () => fail() : undefined} />
            ))}
            {attached && captions && <track kind="captions" src={captionsDisplay || captions} srcLang="en" label="English" />}
          </video>
          <div className="hx-video-cover" aria-hidden={playing || undefined}>
            {/* Shown on the branded panel until the poster image (inside the
                button, above it) arrives. Outside the button so its text never
                competes with the button's accessible name. */}
            <span className="hx-video-placeholder" aria-hidden="true">
              <small>MSPixelPulse</small>
              {title}
            </span>
            <button
              ref={startRef}
              type="button"
              className="hx-video-start"
              onClick={start}
              tabIndex={playing ? -1 : undefined}
              // Starts with the visible pill text ("Play video", duration) so
              // the name contains the label people see (WCAG 2.5.3).
              aria-label={
                state === "error"
                  ? `Try again: play video: ${title}`
                  : `Play video${duration ? ` ${duration}` : ""}: ${title}`
              }
              aria-busy={state === "loading" || undefined}
              data-analytics-ignore
            >
              <img
                ref={posterRef}
                src={poster}
                srcSet={posterSrcSet(poster)}
                sizes={posterSrcSet(poster) ? POSTER_SIZES : undefined}
                alt={posterAlt}
                loading={posterLoading}
                decoding="async"
                width={width}
                height={height}
                // A failed request must never draw alt text or a broken-image
                // icon over the branded placeholder: the alt text is transparent
                // (CSS) and the image is hidden once it fails. It is not hidden
                // while loading, so a good poster paints as soon as it arrives
                // (it is the LCP element on some pages).
                data-failed={posterFailed || undefined}
                onLoad={(event) => {
                  setPosterFailed(false);
                  setPosterShown(event.currentTarget.currentSrc || poster);
                }}
                onError={() => setPosterFailed(true)}
              />
              {/* Bottom-left, so it never covers the title designed into the poster. */}
              <span className="hx-video-cta" aria-hidden="true">
                <span className="hx-video-play"><LuPlay /></span>
                <span className="hx-video-cta-label">{state === "error" ? "Try again" : "Play video"}</span>
                {/* A real space (collapsed in the flex row) so the visible text reads
                    "Play video 0:38", which the accessible name begins with. */}{" "}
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
        {captionsOn && (
          // Visual captions only: the audio and the transcript carry the same
          // words for assistive tech, so this bar is not announced.
          <div className="hx-video-captions" aria-hidden="true">
            <p>{caption}</p>
          </div>
        )}
        <div className="hx-video-toolbar">
          <button
            type="button"
            className="hx-video-tool"
            aria-pressed={captionsOn}
            onClick={toggleCaptions}
            data-analytics-ignore
          >
            <LuCaptions aria-hidden="true" />
            <span>Captions</span>
          </button>
          <button
            type="button"
            className="hx-video-tool hx-video-tool--icon"
            onClick={toggleFullscreen}
            aria-label={frameFullscreen ? "Exit full screen" : "Full screen"}
            title={frameFullscreen ? "Exit full screen" : "Full screen"}
            data-analytics-ignore
          >
            {frameFullscreen ? <LuMinimize aria-hidden="true" /> : <LuMaximize aria-hidden="true" />}
          </button>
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
