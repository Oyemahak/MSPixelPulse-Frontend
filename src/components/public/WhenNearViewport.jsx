import { Suspense, useEffect, useRef, useState } from "react";

// Renders its children (typically a React.lazy component) only once this spot
// comes within `margin` of the viewport, so optional below-the-fold extras
// never fetch their code, styles or images while the page is still painting.
// `reserve` is an inline style for the space to hold until they appear (for
// example { aspectRatio: "3 / 2" }), so a spot that is already on screen does
// not shift the content around it.
export default function WhenNearViewport({ children, margin = "200px 0px", reserve }) {
  const ref = useRef(null);
  const [near, setNear] = useState(() => typeof window !== "undefined" && !("IntersectionObserver" in window));

  useEffect(() => {
    const node = ref.current;
    if (near || !node) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: margin },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [near, margin]);

  const placeholder = reserve ? <div style={reserve} aria-hidden="true" /> : null;
  return <div ref={ref}>{near ? <Suspense fallback={placeholder}>{children}</Suspense> : placeholder}</div>;
}
