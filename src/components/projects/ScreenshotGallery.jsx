import { useCallback, useEffect, useRef, useState } from "react";
import { LuChevronLeft, LuChevronRight, LuExpand, LuX } from "react-icons/lu";

// Lazy-loaded screenshot grid with a native <dialog> viewer: focus is trapped by
// the browser, Escape closes it, arrow keys move between captures and focus
// returns to the thumbnail that opened it.
export default function ScreenshotGallery({ screens = [], projectTitle }) {
  const dialogRef = useRef(null);
  const triggerRefs = useRef([]);
  const [index, setIndex] = useState(-1);
  const open = index >= 0;
  const current = open ? screens[index] : null;

  const close = useCallback(() => dialogRef.current?.close(), []);
  const step = useCallback(
    (delta) => setIndex((value) => (value < 0 ? value : (value + delta + screens.length) % screens.length)),
    [screens.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    if (open && !dialog.open) dialog.showModal();
    return undefined;
  }, [open]);

  if (!screens.length) return null;

  function onDialogClose() {
    const returnTo = triggerRefs.current[index];
    setIndex(-1);
    returnTo?.focus();
  }

  function onKeyDown(event) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    }
  }

  return (
    <>
      <ul className="cs-gallery" aria-label={`${projectTitle} screenshots`}>
        {screens.map((screen, position) => (
          <li key={screen.src} className={`cs-gallery-item cs-gallery-item--${screen.view}`}>
            <button
              type="button"
              ref={(element) => {
                triggerRefs.current[position] = element;
              }}
              className="cs-gallery-button"
              onClick={() => setIndex(position)}
              aria-haspopup="dialog"
              aria-label={`Enlarge screenshot: ${screen.caption}`}
            >
              <img
                src={screen.srcSmall || screen.src}
                alt={screen.alt}
                width={screen.smallWidth || screen.width}
                height={screen.smallHeight || screen.height}
                loading="lazy"
                decoding="async"
              />
              <span className="cs-gallery-zoom" aria-hidden="true">
                <LuExpand />
              </span>
            </button>
            <p className="cs-gallery-caption">{screen.caption}</p>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="cs-lightbox"
        aria-label={current ? `${projectTitle}: ${current.caption}` : `${projectTitle} screenshot viewer`}
        onClose={onDialogClose}
        onKeyDown={onKeyDown}
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
      >
        {current && (
          <div className="cs-lightbox-inner">
            <div className="cs-lightbox-bar">
              <p>
                <strong>{current.caption}</strong>
                <span>
                  {index + 1} of {screens.length}
                </span>
              </p>
              <button type="button" className="cs-icon-button" onClick={close} aria-label="Close screenshot viewer">
                <LuX aria-hidden="true" />
              </button>
            </div>
            <div className={`cs-lightbox-media cs-lightbox-media--${current.view}`}>
              <img src={current.src} alt={current.alt} width={current.width} height={current.height} decoding="async" />
            </div>
            {screens.length > 1 && (
              <div className="cs-lightbox-nav">
                <button type="button" className="cs-icon-button" onClick={() => step(-1)} aria-label="Previous screenshot">
                  <LuChevronLeft aria-hidden="true" />
                </button>
                <button type="button" className="cs-icon-button" onClick={() => step(1)} aria-label="Next screenshot">
                  <LuChevronRight aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
