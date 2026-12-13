import { applyProjectImageFallback } from "@/lib/projectImageFallback.js";
import { SCREENS_CAPTURED_ON } from "@/data/caseStudies/screens.js";
import { mockupImageProps } from "@/lib/projectImage.js";

const capturedLabel = new Date(`${SCREENS_CAPTURED_ON}T12:00:00Z`).toLocaleDateString("en-CA", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

function hostOf(url = "") {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

// Desktop browser frame with an overlapping phone, both built in CSS around the
// real captures. Projects without captures show their cover image in a single
// frame, with a visible note when that cover is only an illustration.
export default function DeviceShowcase({ project, desktop, mobile }) {
  const host = hostOf(project.live) || "project preview";

  if (!desktop) {
    return (
      <figure className="cs-devices cs-devices--single">
        <div className="cs-browser">
          <div className="cs-browser-bar" aria-hidden="true">
            <i />
            <i />
            <i />
            <small>{host}</small>
          </div>
          <img
            src={project.thumb}
            {...mockupImageProps(project.thumb, "(min-width: 1100px) 640px, 92vw")}
            alt={project.imageAlt || `${project.title} preview`}
            width="1200"
            height="750"
            decoding="async"
            fetchPriority="high"
            onError={(event) => applyProjectImageFallback(event, project.title)}
          />
        </div>
        {project.thumbIsIllustration && (
          <figcaption className="cs-devices-note">Illustration only. No current screenshot of this project is published.</figcaption>
        )}
      </figure>
    );
  }

  return (
    <figure className={`cs-devices${mobile ? "" : " cs-devices--single"}`}>
      <div className="cs-browser">
        <div className="cs-browser-bar" aria-hidden="true">
          <i />
          <i />
          <i />
          <small>{host}</small>
        </div>
        <img
          src={desktop.src}
          srcSet={desktop.srcSmall ? `${desktop.srcSmall} ${desktop.smallWidth}w, ${desktop.src} ${desktop.width}w` : undefined}
          sizes="(min-width: 1100px) 640px, 92vw"
          alt={desktop.alt}
          width={desktop.width}
          height={desktop.height}
          decoding="async"
          fetchPriority="high"
        />
      </div>
      {mobile && (
        <div className="cs-phone">
          <img src={mobile.src} alt={mobile.alt} width={mobile.width} height={mobile.height} decoding="async" />
        </div>
      )}
      <figcaption className="cs-devices-note">Captured from the live site on {capturedLabel}.</figcaption>
    </figure>
  );
}
