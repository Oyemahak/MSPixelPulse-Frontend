import { useLayoutEffect } from "react";

// Fades sections in as they scroll into view. Purely decorative:
// - nothing is hidden unless this hook is running (no JavaScript, no change);
// - anything already on screen is shown immediately, so there is no flash;
// - it is skipped entirely for visitors who prefer reduced motion.
export function useScrollReveal(rootRef) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || typeof window === "undefined" || !("IntersectionObserver" in window)) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    // Only sections that are below the fold right now are prepared for a
    // reveal; anything on screen, or mounted later, is simply left visible.
    const viewport = window.innerHeight;
    const items = [...root.querySelectorAll("[data-reveal]")].filter(
      (item) => item.getBoundingClientRect().top >= viewport,
    );
    if (!items.length) return undefined;
    items.forEach((item) => item.classList.add("hx-will-reveal"));

    const show = (item) => item.classList.add("is-in");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          show(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 },
    );
    items.forEach((item) => observer.observe(item));

    // Safety net: never leave content hidden if the observer is throttled.
    const fallback = window.setTimeout(() => items.forEach(show), 6000);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
      items.forEach((item) => item.classList.remove("hx-will-reveal", "is-in"));
    };
  }, [rootRef]);
}
