import { useEffect, useRef, useState } from "react";
import { LuArrowUp } from "react-icons/lu";
import { useScrollThreshold } from "@/hooks/useScrollThreshold.js";

// Video players (VideoPlayer.jsx) keep their full-screen and caption controls
// in their bottom-right corner, exactly where this button floats on phones.
const VIDEO_PLAYER = ".hx-video";
const CLEARANCE = 12;

function prefersReducedMotion() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

// True while any video player overlaps the button's resting place. Uses the
// button's layout box (offset*), which ignores the slide-in transform, so the
// answer does not change as the button itself shows or hides.
function overlapsVideoPlayer(button) {
  if (!button || !button.offsetWidth) return false;
  const left = button.offsetLeft - CLEARANCE;
  const top = button.offsetTop - CLEARANCE;
  const right = button.offsetLeft + button.offsetWidth + CLEARANCE;
  const bottom = button.offsetTop + button.offsetHeight + CLEARANCE;
  return [...document.querySelectorAll(VIDEO_PLAYER)].some((player) => {
    const rect = player.getBoundingClientRect();
    return rect.left < right && rect.right > left && rect.top < bottom && rect.bottom > top;
  });
}

export default function BackToTop() {
  const scrolled = useScrollThreshold(720);
  const buttonRef = useRef(null);
  const [overVideo, setOverVideo] = useState(false);

  // Step aside while a video player passes behind the button, so it never
  // covers the player's own controls.
  useEffect(() => {
    if (!scrolled) return undefined;
    let frame = 0;
    const check = () => {
      frame = 0;
      setOverVideo(overlapsVideoPlayer(buttonRef.current));
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
      setOverVideo(false);
    };
  }, [scrolled]);

  const visible = scrolled && !overVideo;

  return (
    <button
      ref={buttonRef}
      type="button"
      className={`back-to-top${visible ? " is-visible" : ""}`}
      aria-label="Back to top of page"
      title="Back to top"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      onClick={() => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
        document.getElementById("main-content")?.focus({ preventScroll: true });
      }}
    >
      <LuArrowUp aria-hidden="true" />
    </button>
  );
}
