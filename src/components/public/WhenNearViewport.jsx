import { useEffect, useRef, useState } from "react";

// Renders its children only once this spot comes within `margin` of the
// viewport. Use it for optional, below-the-fold extras loaded with
// React.lazy, so their code, styles and images are never fetched while the
// page is still painting. The wrapper is a plain block with no styling.
export default function WhenNearViewport({ children, margin = "600px 0px" }) {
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

  return <div ref={ref}>{near ? children : null}</div>;
}
