import { useEffect, useRef, useState } from "react";
import { LuPause, LuPlay } from "react-icons/lu";
import { trackEvent } from "@/lib/analytics.js";
import { heroMediaQueries } from "@/data/media.js";

// Decorative hero background. The poster image is always rendered first (it is
// the LCP element, never lazy, high fetch priority); the muted loop is
// attached only after the page has loaded, and never for visitors who prefer
// reduced motion, use Save-Data, are on a very slow connection or a
// low-memory device: they keep the still poster. Each layout gets its own
// light cut (phone upright, phone sideways, larger screens), and only one
// video is ever attached. The video carries no audio track and no meaning
// that is not already in the hero text.
function allowsMotion() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return false;
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (connection?.saveData) return false;
  if (/(^|-)2g$/.test(connection?.effectiveType || "")) return false;
  if (navigator.deviceMemory && navigator.deviceMemory <= 1) return false;
  return true;
}

function pickVariant(media) {
  const matches = (query) => window.matchMedia?.(query).matches;
  if (media.mobile?.mp4 && matches(heroMediaQueries.mobile)) return "mobile";
  if (media.landscape?.mp4 && matches(heroMediaQueries.landscape)) return "landscape";
  return "desktop";
}

export default function HeroVideo({ media, className = "" }) {
  const videoRef = useRef(null);
  const wrapRef = useRef(null);
  const userPausedRef = useRef(false);
  const [variant, setVariant] = useState("");
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);

  const hasVideo = Boolean(media?.desktop?.mp4);

  useEffect(() => {
    if (!hasVideo || !allowsMotion()) return undefined;
    let cancelled = false;
    let idleId;
    const attach = () => {
      if (cancelled) return;
      setVariant(pickVariant(media));
    };
    const schedule = () => {
      if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(attach, { timeout: 2500 });
      else idleId = window.setTimeout(attach, 600);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", schedule);
      if (idleId) {
        if ("cancelIdleCallback" in window) window.cancelIdleCallback(idleId);
        else window.clearTimeout(idleId);
      }
    };
  }, [hasVideo, media]);

  // Do not decode frames nobody can see.
  useEffect(() => {
    const video = videoRef.current;
    const wrap = wrapRef.current;
    if (!variant || !video || !wrap) return undefined;
    const sync = (visible) => {
      if (userPausedRef.current) return;
      if (visible && document.visibilityState === "visible") video.play().catch(() => {});
      else video.pause();
    };
    let inView = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        sync(inView);
      },
      { threshold: 0.05 },
    );
    observer.observe(wrap);
    const onVisibility = () => sync(inView);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [variant]);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPausedRef.current = false;
      video.play().catch(() => {});
      setPaused(false);
      trackEvent("hero_video_toggle", { video_state: "playing" });
    } else {
      userPausedRef.current = true;
      video.pause();
      setPaused(true);
      trackEvent("hero_video_toggle", { video_state: "paused" });
    }
  }

  // The rest of the hero's motion (the gentle float of the laptop and phone
  // in HeroShowcase.jsx) runs only while the background video plays, so the
  // one pause control stops it all.
  useEffect(() => {
    const hero = wrapRef.current?.closest(".hx-hero");
    if (!hero) return undefined;
    hero.dataset.heroMotion = ready && !paused ? "playing" : "paused";
    return () => {
      delete hero.dataset.heroMotion;
    };
  }, [ready, paused]);

  const source = variant ? media[variant] : null;

  // The pause control is rendered beside (not inside) the media layer: the
  // layer sits at z-index -1 behind the hero copy, so a control inside it
  // would be covered by the copy and could not be clicked.
  return (
    <>
      <div ref={wrapRef} className={`hx-hero-media ${className}`.trim()}>
        <picture>
          {media?.mobile?.poster && (
            <source
              media={heroMediaQueries.mobile}
              srcSet={media.mobile.poster}
              width={media.mobile.posterWidth}
              height={media.mobile.posterHeight}
            />
          )}
          {media?.landscape?.poster && (
            <source
              media={heroMediaQueries.landscape}
              srcSet={media.landscape.poster}
              width={media.landscape.posterWidth}
              height={media.landscape.posterHeight}
            />
          )}
          <img
            className="hx-hero-poster"
            src={media?.desktop?.poster}
            alt=""
            width="1920"
            height="1080"
            decoding="async"
            fetchPriority="high"
          />
        </picture>
        {source && (
          <video
            ref={videoRef}
            key={variant}
            className={`hx-hero-video${ready ? " is-ready" : ""}`}
            muted
            loop
            autoPlay
            playsInline
            preload="auto"
            disablePictureInPicture
            disableRemotePlayback
            aria-hidden="true"
            tabIndex={-1}
            poster={source.poster}
            onPlaying={() => setReady(true)}
          >
            {source.webm && <source src={source.webm} type="video/webm" />}
            <source src={source.mp4} type="video/mp4" />
          </video>
        )}
        <div className="hx-hero-shade" aria-hidden="true" />
      </div>
      {source && ready && (
        <button
          type="button"
          className="hx-hero-toggle"
          onClick={toggle}
          aria-pressed={paused}
          aria-label={paused ? "Play background video" : "Pause background video"}
          title={paused ? "Play background video" : "Pause background video"}
          data-analytics-ignore
        >
          {paused ? <LuPlay aria-hidden="true" /> : <LuPause aria-hidden="true" />}
        </button>
      )}
    </>
  );
}
