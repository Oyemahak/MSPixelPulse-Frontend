import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Captions, CaptionsOff, Gauge, ListVideo, Maximize, Minimize, Pause, Play, RotateCcw, Volume2, VolumeX, X } from "lucide-react";
import { academy, academyRequest, API_BASE, portalErrorMessage } from "@/lib/api.js";
import { activeAt, clock, lessonVideoFile, parseVtt } from "@/lib/lessonVideoText.js";

const speeds = [[0.85, "A little slower"], [1, "Normal speed"], [1.15, "A little faster"]];
const captionsKey = "academy-video-captions";
const turnKey = "academy-video-turn-tip";
// The upright video is for a screen that is taller than it is wide and no wider than a small tablet.
// Everything else, including a phone turned sideways and every laptop, gets the wide 16:9 video.
const uprightScreen = "(orientation: portrait) and (max-width: 900px)";
const uprightPhone = "(orientation: portrait) and (max-width: 700px) and (pointer: coarse)";

function stored(key, session = false) {
  try { return key ? (session ? window.sessionStorage : window.localStorage).getItem(key) : null; } catch { return null; }
}

function store(key, value, session = false) {
  try {
    if (!key) return;
    const place = session ? window.sessionStorage : window.localStorage;
    if (value === null) place.removeItem(key);
    else place.setItem(key, value);
  } catch { /* Private browsing: the video still plays, it just starts from the beginning next time. */ }
}

function useScreen(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const list = window.matchMedia(query);
    const update = () => setMatches(list.matches);
    update();
    list.addEventListener("change", update);
    return () => list.removeEventListener("change", update);
  }, [query]);
  return matches;
}

// Opens a small private file (poster, captions or chapters) and gives the player a local address for it, and its text when asked.
function usePrivateFile(path, file, wantText = false) {
  const id = file?.id;
  const [loaded, setLoaded] = useState({ id: null, address: "", text: "" });
  useEffect(() => {
    if (!id) return undefined;
    let objectUrl;
    const controller = new AbortController();
    academy.materialBlob(path, { id }, { preview: true, signal: controller.signal }).then(async (blob) => {
      const text = wantText ? await blob.text() : "";
      if (controller.signal.aborted) return;
      objectUrl = URL.createObjectURL(blob);
      setLoaded({ id, address: objectUrl, text });
    }).catch(() => {});
    return () => { controller.abort(); if (objectUrl) URL.revokeObjectURL(objectUrl); };
  }, [path, id, wantText]);
  return id && loaded.id === id ? loaded : { address: "", text: "" };
}

function TurnPicture() {
  return <svg viewBox="0 0 40 40" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="5" y="9" width="12" height="21" rx="2.5" />
    <rect x="14" y="24" width="21" height="11" rx="2.5" opacity=".55" />
    <path d="M22 6c5.500 0 9.500 3.500 10.500 8.500" /><path d="m36 10.500-3.500 4-4-3" />
  </svg>;
}

// The lesson's revision video. It plays from a private address that only works for the signed-in person, uses the wide
// video on wide screens and the upright one on an upright phone (changing over without losing the place), remembers
// where the student stopped on this device, and never starts by itself.
// files: { video, tall, captions, chapters, poster, posterTall }. positionKey: where the stopping point is kept (omit in previews).
export default function AcademyLessonVideo({ path, files, positionKey: lessonKey, title, hint, onEnded, onReady }) {
  // The stopping point belongs to this version of the video: when the tutor replaces the video, it starts from the beginning.
  const positionKey = lessonKey && (files.video || files.tall) ? lessonKey + ":" + (files.video || files.tall).id : null;
  const uprightNow = useScreen(uprightScreen);
  const phone = useScreen(uprightPhone);
  const touchScreen = useScreen("(pointer: coarse)");
  const file = lessonVideoFile(files, uprightNow);
  const tall = file === files.tall;
  const poster = usePrivateFile(path, tall ? files.posterTall : files.poster).address;
  const captionFile = usePrivateFile(path, files.captions, true);
  const chapterFile = usePrivateFile(path, files.chapters, true);
  const cues = useMemo(() => parseVtt(captionFile.text), [captionFile.text]);
  const chapters = useMemo(() => parseVtt(chapterFile.text).map((item) => ({ ...item, title: item.lines.join(" ") })), [chapterFile.text]);
  const [source, setSource] = useState("");
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(0);
  const [loadedTo, setLoadedTo] = useState(0);
  // Read straight away so the button says "Continue" from the first moment, then confirmed once the length is known.
  const [resumeAt, setResumeAt] = useState(() => { const place = Number(stored(positionKey)); return place > 5 ? place : 0; });
  const [captionsOn, setCaptionsOn] = useState(() => stored(captionsKey) !== "off");
  const [cue, setCue] = useState(null);
  const [speed, setSpeed] = useState(1);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [awake, setAwake] = useState(true);
  const [panel, setPanel] = useState(null);
  const [full, setFull] = useState(false);
  const [phoneFull, setPhoneFull] = useState(false);
  const [tip, setTip] = useState(false);
  const video = useRef(null);
  const frame = useRef(null);
  const bar = useRef(null);
  const panelBox = useRef(null);
  const opener = useRef(null);
  const links = useRef(new Map());
  const saved = useRef(0);
  const renewed = useRef(false);
  const comeBack = useRef(null);
  const begun = useRef(false);
  const lastTouch = useRef(false);
  const sleepTimer = useRef(null);
  const shownCue = useRef(null);
  const panelId = useId();
  const chapter = chapters.length ? activeAt(chapters, time) ?? chapters[0] : null;
  const shown = !playing || awake || Boolean(panel);
  const canFill = typeof document !== "undefined" && Boolean(document.fullscreenEnabled || document.webkitFullscreenEnabled);
  const speedName = speeds.find(([value]) => value === speed)?.[1];

  // Each video file has its own private address. Changing between the wide and the upright file keeps the moment,
  // whether it was playing, the captions choice and the speed.
  useEffect(() => {
    let active = true;
    const use = (address) => {
      const player = video.current;
      if (player?.currentSrc && begun.current && !comeBack.current) comeBack.current = { time: player.currentTime, playing: !player.paused && !player.ended };
      setSource(address);
    };
    const known = links.current.get(file.id);
    if (known) { use(known); return undefined; }
    academyRequest(path + "/" + file.id + "/stream", { method: "POST", body: {} })
      .then((link) => { if (active) { links.current.set(file.id, API_BASE + link.path); use(API_BASE + link.path); } })
      .catch((failure) => { if (active) setError(portalErrorMessage(failure, "video")); });
    return () => { active = false; };
  }, [path, file.id, attempt]);

  // Once the student is watching, the address of the other shape is fetched quietly, so turning the phone changes over quickly.
  useEffect(() => {
    if (!started) return undefined;
    let active = true;
    for (const other of [files.video, files.tall]) {
      if (!other || links.current.has(other.id)) continue;
      academyRequest(path + "/" + other.id + "/stream", { method: "POST", body: {} })
        .then((link) => { if (active && !links.current.has(other.id)) links.current.set(other.id, API_BASE + link.path); }).catch(() => {});
    }
    return () => { active = false; };
  }, [started, path, files.video, files.tall]);

  // Captions are drawn by this player. The browser's own captions are used only in the phone's built-in full screen
  // player, where a page cannot draw anything.
  useEffect(() => {
    const tracks = video.current?.textTracks;
    if (!tracks) return;
    for (const track of tracks) track.mode = phoneFull && captionsOn ? "showing" : "hidden";
  }, [captionsOn, phoneFull, captionFile.address, source]);

  useEffect(() => {
    if (!playing) return undefined;
    let frameId;
    const tick = () => {
      const now = activeAt(cues, video.current?.currentTime ?? 0);
      if (now !== shownCue.current) { shownCue.current = now; setCue(now); }
      frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [playing, cues]);

  useEffect(() => {
    const player = video.current;
    if (player) { player.playbackRate = speed; player.defaultPlaybackRate = speed; }
  }, [speed, source]);

  useEffect(() => {
    const player = video.current;
    if (!player) return undefined;
    const changed = () => {
      const element = document.fullscreenElement || document.webkitFullscreenElement;
      setFull(Boolean(element) && element === frame.current);
      if (!element) { try { window.screen.orientation?.unlock?.(); } catch { /* Not every browser can lock or unlock the screen. */ } }
    };
    const phoneIn = () => setPhoneFull(true), phoneOut = () => setPhoneFull(false);
    document.addEventListener("fullscreenchange", changed);
    document.addEventListener("webkitfullscreenchange", changed);
    player.addEventListener("webkitbeginfullscreen", phoneIn);
    player.addEventListener("webkitendfullscreen", phoneOut);
    return () => {
      document.removeEventListener("fullscreenchange", changed);
      document.removeEventListener("webkitfullscreenchange", changed);
      player.removeEventListener("webkitbeginfullscreen", phoneIn);
      player.removeEventListener("webkitendfullscreen", phoneOut);
    };
  }, [source]);

  useEffect(() => {
    const leave = () => remember(true);
    window.addEventListener("pagehide", leave);
    return () => { window.removeEventListener("pagehide", leave); };
  });

  useEffect(() => () => clearTimeout(sleepTimer.current), []);

  // A phone turned sideways: bring the player to the middle of the screen so the video fills it.
  useEffect(() => {
    if (begun.current && !uprightNow && touchScreen && !document.fullscreenElement) frame.current?.scrollIntoView({ block: "center" });
  }, [uprightNow, touchScreen]);

  // One gentle suggestion for a phone held upright. It never pauses the video and does not come back once closed.
  useEffect(() => {
    if (!(phone && started && playing && !full) || stored(turnKey) || stored(turnKey, true)) return undefined;
    store(turnKey, "shown", true);
    setTip(true);
    return undefined;
  }, [phone, started, playing, full]);

  // Once the phone is turned, the suggestion has done its job.
  useEffect(() => {
    if (tip && !phone) { setTip(false); store(turnKey, "turned"); }
  }, [tip, phone]);

  useEffect(() => {
    if (!tip) return undefined;
    const timer = setTimeout(() => setTip(false), 9000);
    return () => clearTimeout(timer);
  }, [tip]);

  useEffect(() => {
    if (!panel) return;
    (panelBox.current?.querySelector("[aria-current='true'], [aria-checked='true']") || panelBox.current?.querySelector("button"))?.focus();
  }, [panel]);

  function remember(force = false) {
    const player = video.current;
    if (!player || !positionKey || !player.duration || !begun.current || player.ended) return;
    if (!force && Math.abs(player.currentTime - saved.current) < 5) return;
    saved.current = player.currentTime;
    store(positionKey, String(Math.floor(player.currentTime)));
  }

  function wake(stay = 3200) {
    setAwake(true);
    clearTimeout(sleepTimer.current);
    sleepTimer.current = setTimeout(() => {
      // Controls stay while someone is using them with the keyboard.
      if (bar.current?.querySelector(":focus-visible")) return wake();
      setAwake(false);
    }, stay);
  }

  function ready() {
    const player = video.current;
    setLength(player.duration);
    onReady?.(player.duration);
    player.playbackRate = speed;
    const back = comeBack.current;
    comeBack.current = null;
    if (back) {
      player.currentTime = Math.min(back.time, Math.max(0, player.duration - .5));
      setTime(player.currentTime);
      if (back.playing) player.play().catch(() => {});
      return;
    }
    if (begun.current) return;
    const place = Number(stored(positionKey));
    const useful = place > 5 && place < player.duration - 10;
    if (useful) { player.currentTime = place; setTime(place); }
    setResumeAt(useful ? place : 0);
  }

  function play(fromStart = false) {
    const player = video.current;
    if (!player) return;
    if (fromStart) { player.currentTime = 0; setResumeAt(0); }
    begun.current = true;
    setStarted(true);
    player.play().catch(() => {});
    wake();
    const box = frame.current?.getBoundingClientRect();
    if (box && (box.top < 0 || box.bottom > window.innerHeight)) {
      frame.current.scrollIntoView({ block: "center", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }
  }

  function toggle() {
    const player = video.current;
    if (!player) return;
    if (!begun.current) return play();
    if (player.paused || player.ended) player.play().catch(() => {});
    else player.pause();
    wake();
  }

  function seek(to) {
    const player = video.current;
    if (!player || !player.duration) return;
    player.currentTime = Math.min(Math.max(0, to), player.duration - .05);
    setTime(player.currentTime);
    const now = activeAt(cues, player.currentTime);
    shownCue.current = now;
    setCue(now);
    wake();
  }

  function loudness(level) {
    const player = video.current;
    const next = Math.min(1, Math.max(0, level));
    if (player) { player.volume = next; player.muted = next === 0; }
    setVolume(next);
    setMuted(next === 0);
  }

  function mute() {
    const player = video.current;
    if (!player) return;
    const quiet = !player.muted;
    if (!quiet && player.volume === 0) { player.volume = .6; setVolume(.6); }
    player.muted = quiet;
    setMuted(quiet);
  }

  function captionsSwitch() {
    store(captionsKey, captionsOn ? "off" : "on");
    setCaptionsOn(!captionsOn);
  }

  function fill() {
    const box = frame.current, player = video.current;
    const current = document.fullscreenElement || document.webkitFullscreenElement;
    if (current) return (document.exitFullscreen || document.webkitExitFullscreen)?.call(document);
    const enter = box?.requestFullscreen || box?.webkitRequestFullscreen;
    if (canFill && enter) {
      Promise.resolve(enter.call(box)).then(() => {
        // A phone may turn the picture sideways for full screen. Where that is not supported, nothing changes.
        if (touchScreen) window.screen.orientation?.lock?.("landscape")?.catch?.(() => {});
      }).catch(() => {});
    } else player?.webkitEnterFullscreen?.();
    return undefined;
  }

  function open(name, event) {
    opener.current = event.currentTarget;
    setPanel(panel === name ? null : name);
  }

  function close() {
    setPanel(null);
    opener.current?.focus();
  }

  function keys(event) {
    const tag = event.target.tagName, key = event.key;
    wake();
    if (key === "Escape" && panel) { event.stopPropagation(); return close(); }
    if (event.altKey || event.ctrlKey || event.metaKey || !begun.current) return undefined;
    const inPanel = panelBox.current?.contains(event.target);
    if ((key === " " || key === "k") && tag !== "BUTTON") { event.preventDefault(); return toggle(); }
    if (inPanel || event.target.dataset.volume) return undefined;
    if (key === "ArrowLeft" || key === "ArrowRight") { event.preventDefault(); return seek((video.current?.currentTime ?? 0) + (key === "ArrowLeft" ? -5 : 5)); }
    if (key === "Home") { event.preventDefault(); return seek(0); }
    if (tag === "INPUT") return undefined;
    if (key === "ArrowUp" || key === "ArrowDown") { event.preventDefault(); return loudness((muted ? 0 : volume) + (key === "ArrowUp" ? .1 : -.1)); }
    if (key === "f" && (canFill || video.current?.webkitEnterFullscreen)) return fill();
    if (key === "m") return mute();
    if (key === "c" && cues.length) captionsSwitch();
    return undefined;
  }

  function surface() {
    if (lastTouch.current) {
      if (shown && playing) { clearTimeout(sleepTimer.current); setAwake(false); } else wake();
    } else toggle();
  }

  // A private address stops working after a few hours. Ask for a fresh one once and carry on from the same moment.
  function failed() {
    const player = video.current;
    if (begun.current && !renewed.current) {
      renewed.current = true;
      comeBack.current = { time: player?.currentTime || 0, playing: true };
      links.current.delete(file.id);
      setSource("");
      setAttempt((count) => count + 1);
      return;
    }
    setError("The video could not be played. Please try again.");
  }

  function finished() {
    store(positionKey, null);
    saved.current = 0;
    setPanel(null);
    if (document.fullscreenElement || document.webkitFullscreenElement) (document.exitFullscreen || document.webkitExitFullscreen)?.call(document);
    if (phoneFull) video.current?.webkitExitFullscreen?.();
    onEnded?.();
  }

  if (error) return <div className="academy-guided-card"><p role="alert">{error}</p>
    <div><button type="button" className="btn btn-outline" onClick={() => { setError(""); renewed.current = false; links.current.delete(file.id); setAttempt(attempt + 1); }}>Try again</button></div>
  </div>;

  const played = length ? Math.min(100, (time / length) * 100) : 0;
  const loaded = length ? Math.min(100, (loadedTo / length) * 100) : 0;
  const canFillPhone = Boolean(video.current?.webkitEnterFullscreen);

  return <div className="academy-video" data-tall={tall || undefined} data-started={started || undefined}>
    <div className="academy-video-frame" ref={frame} role="group" aria-label={title} tabIndex={started ? 0 : undefined}
      data-idle={started && !shown ? "" : undefined} data-full={full || undefined} data-touch={touchScreen || undefined}
      onKeyDown={keys} onFocus={() => wake()}
      onPointerDown={(event) => { lastTouch.current = event.pointerType === "touch"; }}
      onPointerMove={(event) => { if (event.pointerType !== "touch") wake(); }}
      onPointerLeave={(event) => { if (event.pointerType !== "touch" && playing) wake(700); }}>
      <div className="academy-video-picture">
      {source ? <video ref={video} src={source} poster={poster || undefined} preload="metadata" playsInline
        controlsList="nodownload noremoteplayback" disablePictureInPicture tabIndex={-1}
        onLoadedMetadata={ready} onError={failed} onEnded={finished}
        onTimeUpdate={(event) => { setTime(event.currentTarget.currentTime); remember(); }}
        onProgress={(event) => {
          const player = event.currentTarget;
          for (let index = 0; index < player.buffered.length; index += 1) {
            if (player.buffered.start(index) <= player.currentTime + 1 && player.buffered.end(index) >= player.currentTime) setLoadedTo(player.buffered.end(index));
          }
        }}
        onVolumeChange={(event) => { setMuted(event.currentTarget.muted); setVolume(event.currentTarget.volume); }}
        onPlay={() => { begun.current = true; setStarted(true); setPlaying(true); wake(); }}
        onPause={() => { setPlaying(false); remember(true); }}>
        {captionFile.address && <track kind="captions" src={captionFile.address} srcLang="en" label="English" default />}
      </video> : <p className="academy-video-wait" role="status">Getting your video ready…</p>}

      {source && started && <div className="academy-video-surface" onClick={surface} onDoubleClick={() => { if (!lastTouch.current) fill(); }} />}


      {source && !started && <button type="button" className="academy-video-start" onClick={() => play()}>
        <span className="academy-video-play academy-pulse" aria-hidden="true"><Play size={34} fill="currentColor" /></span>
        <span className="academy-video-start-label">{resumeAt ? "Continue the video" : "Play the video"}</span>
      </button>}

      {source && started && (!playing || touchScreen) && <button type="button" className="academy-video-centre" tabIndex={-1} aria-hidden="true" onClick={toggle}>
        {playing ? <Pause size={34} fill="currentColor" /> : <Play size={34} fill="currentColor" />}
      </button>}

      {panel && <div className="academy-video-panel" data-kind={panel} id={panelId} ref={panelBox} role="group" aria-label={panel === "chapters" ? "Chapters" : "Playback speed"}>
        <header>
          <strong>{panel === "chapters" ? "Chapters" : "Playback speed"}</strong>
          <button type="button" className="academy-video-button" aria-label="Close" onClick={close}><X size={20} aria-hidden="true" /></button>
        </header>
        {panel === "chapters" ? <ol>
          {chapters.map((item) => <li key={item.start}>
            <button type="button" aria-current={item === chapter ? "true" : undefined} onClick={() => { seek(item.start + .01); video.current?.play().catch(() => {}); close(); }}>
              <span>{clock(item.start)}</span>{item.title}
            </button>
          </li>)}
        </ol> : <ul role="radiogroup" aria-label="Playback speed">
          {speeds.map(([value, label]) => <li key={value}>
            <button type="button" role="radio" aria-checked={value === speed} onClick={() => { setSpeed(value); close(); }}>{label}</button>
          </li>)}
        </ul>}
      </div>}

      {source && started && <div className="academy-video-bar" ref={bar}>
        <div className="academy-video-seek" style={{ "--played": played + "%", "--loaded": Math.max(played, loaded) + "%" }}>
          <input type="range" min="0" max={length || 0} step="any" value={Math.min(time, length || 0)} aria-label="Video position"
            aria-valuetext={clock(time) + " of " + clock(length) + (chapter ? ", " + chapter.title : "")}
            onChange={(event) => seek(Number(event.target.value))} />
          {length > 0 && chapters.slice(1).map((item) => <i key={item.start} style={{ left: (item.start / length) * 100 + "%" }} aria-hidden="true" />)}
        </div>
        <div className="academy-video-row">
          <button type="button" className="academy-video-button" aria-label={playing ? "Pause" : "Play"} title={playing ? "Pause" : "Play"} onClick={toggle}>
            {playing ? <Pause size={22} fill="currentColor" aria-hidden="true" /> : <Play size={22} fill="currentColor" aria-hidden="true" />}
          </button>
          <button type="button" className="academy-video-button" aria-label={muted ? "Turn sound on" : "Turn sound off"} title={muted ? "Turn sound on" : "Turn sound off"} onClick={mute}>
            {muted ? <VolumeX size={22} aria-hidden="true" /> : <Volume2 size={22} aria-hidden="true" />}
          </button>
          <input className="academy-video-volume" type="range" min="0" max="1" step="0.05" value={muted ? 0 : volume} data-volume="true"
            aria-label="Volume" aria-valuetext={Math.round((muted ? 0 : volume) * 100) + " percent"}
            style={{ "--played": (muted ? 0 : volume) * 100 + "%" }} onChange={(event) => loudness(Number(event.target.value))} />
          <span className="academy-video-time"><span className="sr-only">Time: </span>{clock(time)} <span aria-hidden="true">/</span><span className="sr-only"> of </span> {clock(length)}</span>
          <span className="academy-video-gap" />
          {chapters.length > 1 && <button type="button" className="academy-video-button" data-wide aria-expanded={panel === "chapters"} aria-controls={panel === "chapters" ? panelId : undefined}
            aria-label={"Chapters. Now: " + chapter.title} title="Chapters" onClick={(event) => open("chapters", event)}>
            <ListVideo size={22} aria-hidden="true" /><span aria-hidden="true">{chapter.title}</span>
          </button>}
          {cues.length > 0 && <button type="button" className="academy-video-button" aria-pressed={captionsOn} aria-label="Captions" title={captionsOn ? "Turn captions off" : "Turn captions on"} onClick={captionsSwitch}>
            {captionsOn ? <Captions size={22} aria-hidden="true" /> : <CaptionsOff size={22} aria-hidden="true" />}
          </button>}
          <button type="button" className="academy-video-button" data-wide aria-expanded={panel === "speed"} aria-controls={panel === "speed" ? panelId : undefined}
            aria-label={"Playback speed: " + speedName} title="Playback speed" onClick={(event) => open("speed", event)}>
            <Gauge size={22} aria-hidden="true" /><span aria-hidden="true">{speedName}</span>
          </button>
          {(canFill || canFillPhone) && <button type="button" className="academy-video-button" aria-label={full ? "Leave full screen" : "Full screen"} title={full ? "Leave full screen" : "Full screen"} onClick={fill}>
            {full ? <Minimize size={22} aria-hidden="true" /> : <Maximize size={22} aria-hidden="true" />}
          </button>}
        </div>
      </div>}
      </div>
      {/* Captions have their own strip under the picture, so they never cover what the video shows. In the phone's
          own full screen player the browser draws them instead, and the videos keep the bottom of the picture clear. */}
      {cues.length > 0 && captionsOn && !phoneFull && <div className="academy-video-captions" aria-hidden="true">
        {cue && started && <p>{cue.lines.map((line, index) => <span key={index}>{line}{" "}</span>)}</p>}
      </div>}
    </div>
    <div className="academy-video-tools">
      {tip && phone && <div className="academy-video-turn" role="note">
        <TurnPicture />
        <span>Want a bigger view? Turn your phone sideways.</span>
        <button type="button" aria-label="Close this tip" onClick={() => { store(turnKey, "closed"); setTip(false); }}><X size={18} aria-hidden="true" /></button>
      </div>}
      {resumeAt > 0 && !started ? <p className="academy-video-note">
        You stopped at {clock(resumeAt)}.{" "}
        <button type="button" className="academy-guided-link" onClick={() => play(true)}><RotateCcw size={15} aria-hidden="true" /> Start from the beginning</button>
      </p> : <p className="academy-video-note">{hint}</p>}
    </div>
  </div>;
}
