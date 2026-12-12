import { useEffect, useRef, useState } from "react";
import { Captions, CaptionsOff, Play, RotateCcw } from "lucide-react";
import { academy, academyRequest, API_BASE, portalErrorMessage } from "@/lib/api.js";

const speeds = [[0.85, "A little slower"], [1, "Normal speed"], [1.15, "A little faster"]];
const captionsKey = "academy-video-captions";

function clock(seconds) {
  const whole = Math.max(0, Math.floor(seconds));
  return Math.floor(whole / 60) + ":" + String(whole % 60).padStart(2, "0");
}

function stored(key) {
  try { return key ? window.localStorage.getItem(key) : null; } catch { return null; }
}

function store(key, value) {
  try {
    if (!key) return;
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
  } catch { /* Private browsing: the video still plays, it just starts from the beginning next time. */ }
}

// Opens a small private file (poster or captions) and gives the player a local address for it.
function usePrivateFile(path, file) {
  const id = file?.id;
  const [address, setAddress] = useState("");
  useEffect(() => {
    if (!id) return undefined;
    let objectUrl;
    const controller = new AbortController();
    academy.materialBlob(path, { id }, { preview: true, signal: controller.signal }).then((blob) => {
      if (controller.signal.aborted) return;
      objectUrl = URL.createObjectURL(blob);
      setAddress(objectUrl);
    }).catch(() => {});
    return () => { controller.abort(); if (objectUrl) URL.revokeObjectURL(objectUrl); };
  }, [path, id]);
  return id ? address : "";
}

// The lesson's revision video. It plays from a private address that only works for the signed-in person,
// remembers where the student stopped on this device, and never starts by itself.
// files: { video, tall, captions, poster, posterTall }. positionKey: where the stopping point is kept (omit in previews).
export default function AcademyLessonVideo({ path, files, positionKey, title, hint, onEnded, onReady }) {
  const [upright] = useState(() => Boolean(files.tall) && window.matchMedia("(max-width: 700px) and (orientation: portrait)").matches);
  const file = upright ? files.tall : files.video || files.tall;
  const tall = file === files.tall;
  const poster = usePrivateFile(path, tall ? files.posterTall : files.poster);
  const captions = usePrivateFile(path, files.captions);
  const [source, setSource] = useState("");
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [started, setStarted] = useState(false);
  // Read straight away so the button says "Continue" from the first moment, then confirmed once the length is known.
  const [resumeAt, setResumeAt] = useState(() => { const place = Number(stored(positionKey)); return place > 5 ? place : 0; });
  const [captionsOn, setCaptionsOn] = useState(() => stored(captionsKey) !== "off");
  const [speed, setSpeed] = useState(1);
  const video = useRef(null);
  const saved = useRef(0);
  const renewed = useRef(false);
  const comeBack = useRef(null);

  useEffect(() => {
    let active = true;
    academyRequest(path + "/" + file.id + "/stream", { method: "POST", body: {} })
      .then((link) => { if (active) setSource(API_BASE + link.path); })
      .catch((failure) => { if (active) setError(portalErrorMessage(failure, "video")); });
    return () => { active = false; };
  }, [path, file.id, attempt]);

  // Captions follow the student's choice in every browser, including the phone's own full screen player.
  useEffect(() => {
    const tracks = video.current?.textTracks;
    if (!tracks) return;
    for (const track of tracks) track.mode = captionsOn ? "showing" : "hidden";
  }, [captionsOn, captions, source]);

  useEffect(() => {
    if (video.current) video.current.playbackRate = speed;
  }, [speed, source]);

  function remember(force = false) {
    const player = video.current;
    if (!player || !positionKey || !player.duration) return;
    if (!force && Math.abs(player.currentTime - saved.current) < 5) return;
    saved.current = player.currentTime;
    store(positionKey, String(Math.floor(player.currentTime)));
  }

  function ready() {
    const player = video.current;
    onReady?.(player.duration);
    if (comeBack.current !== null) {
      player.currentTime = comeBack.current;
      comeBack.current = null;
      player.play().catch(() => {});
      return;
    }
    if (started) return;
    const place = Number(stored(positionKey));
    const useful = place > 5 && place < player.duration - 10;
    if (useful) player.currentTime = place;
    setResumeAt(useful ? place : 0);
  }

  function play(fromStart = false) {
    const player = video.current;
    if (!player) return;
    if (fromStart) { player.currentTime = 0; setResumeAt(0); }
    setStarted(true);
    player.play().catch(() => {});
  }

  // A private address stops working after a few hours. Ask for a fresh one once and carry on from the same moment.
  function failed() {
    const player = video.current;
    if (started && !renewed.current) {
      renewed.current = true;
      comeBack.current = player?.currentTime || 0;
      setSource("");
      setAttempt((count) => count + 1);
      return;
    }
    setError("The video could not be played. Please try again.");
  }

  if (error) return <div className="academy-guided-card"><p role="alert">{error}</p>
    <div><button type="button" className="btn btn-outline" onClick={() => { setError(""); renewed.current = false; setAttempt(attempt + 1); }}>Try again</button></div>
  </div>;

  return <div className="academy-video" data-tall={tall || undefined} data-started={started || undefined}>
    <div className="academy-video-frame">
      {source ? <video ref={video} src={source} poster={poster || undefined} preload="metadata" playsInline controls={started}
        controlsList="nodownload noremoteplayback" aria-label={title}
        onLoadedMetadata={ready} onTimeUpdate={() => remember()} onPause={() => remember(true)} onError={failed}
        onPlay={() => setStarted(true)}
        onEnded={() => { store(positionKey, null); saved.current = 0; onEnded?.(); }}>
        {captions && <track kind="captions" src={captions} srcLang="en" label="English" default />}
      </video> : <p className="academy-video-wait" role="status">Getting your video ready…</p>}
      {source && !started && <button type="button" className="academy-video-start" onClick={() => play()}>
        <span className="academy-video-play academy-pulse" aria-hidden="true"><Play size={34} fill="currentColor" /></span>
        <span className="academy-video-start-label">{resumeAt ? "Continue the video" : "Play the video"}</span>
      </button>}
    </div>
    <div className="academy-video-tools">
      {resumeAt > 0 && !started ? <p className="academy-video-note">
        You stopped at {clock(resumeAt)}.{" "}
        <button type="button" className="academy-guided-link" onClick={() => play(true)}><RotateCcw size={15} aria-hidden="true" /> Start from the beginning</button>
      </p> : <p className="academy-video-note">{hint}</p>}
      <div className="academy-video-options">
        {files.captions && <button type="button" className="academy-video-option" aria-pressed={captionsOn}
          onClick={() => { store(captionsKey, captionsOn ? "off" : "on"); setCaptionsOn(!captionsOn); }}>
          {captionsOn ? <Captions size={18} aria-hidden="true" /> : <CaptionsOff size={18} aria-hidden="true" />}
          Captions {captionsOn ? "on" : "off"}
        </button>}
        <label className="academy-video-speed">
          <span className="sr-only">Playback speed</span>
          <select value={speed} onChange={(event) => setSpeed(Number(event.target.value))}>
            {speeds.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
      </div>
    </div>
  </div>;
}
