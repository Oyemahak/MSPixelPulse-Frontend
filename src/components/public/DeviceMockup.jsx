import "@/styles/device-mockup.css";

// Laptop and phone frames, shared by the homepage hero (HeroShowcase.jsx), the
// industry showcase and the "Your control" section. The frames are original
// artwork drawn from published device dimensions (no third-party or
// manufacturer artwork, no logo), exported to public/media/devices/. The
// geometry lives in device-mockup.css, which loads with whichever lazy chunk
// imports this file, so it never reaches the render-blocking stylesheet.
//
// Layer order: screen background (the browser's top strip), the capture, then
// the frame image above both. The frame's screen is a transparent hole with
// rounded corners; the camera notch and the phone's camera island are opaque,
// so they sit over the strip above the page, as on a real device.
//
// Every box has a fixed aspect ratio, so nothing shifts while images load.
// Captures are only ever scaled uniformly: object-fit: cover, anchored to the
// top. A 1440x900 desktop capture loses about 0.5% of its width in the
// laptop's 3024x1900 page area; a 390x844 phone capture loses about 7% of its
// height at the bottom in the phone's 1206x2436 page area.
//
// `item`: { src, srcSet?, width, height, alt?, bar? }
//   bar: the phone's status-strip colour (the page's top colour, as in a
//        mobile browser).

const FRAMES = "/media/devices";

// The capture is decorative inside its link (the link carries the name)
// unless the item has its own `alt`.
export function DeviceScreenshot({ item, sizes }) {
  return (
    <img
      src={item.src}
      srcSet={item.srcSet}
      sizes={item.srcSet ? sizes : undefined}
      alt={item.alt || ""}
      width={item.width}
      height={item.height}
      loading="lazy"
      decoding="async"
      fetchPriority="low"
    />
  );
}

function FrameImage({ kind, widths, height, sizes }) {
  const set = (ext) => widths.map((w) => `${FRAMES}/${kind}-frame-w${w}.${ext} ${w}w`).join(", ");
  return (
    <picture className="dm-frame">
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <img
        src={`${FRAMES}/${kind}-frame-w${widths[0]}.webp`}
        srcSet={set("webp")}
        sizes={sizes}
        alt=""
        width={widths[0]}
        height={height}
        loading="lazy"
        decoding="async"
        fetchPriority="low"
      />
    </picture>
  );
}

const LAPTOP_SIZES = "(min-width: 1024px) 30rem, 80vw";

export function DeviceLaptop({ item, sizes = LAPTOP_SIZES }) {
  return (
    <span className="dm-device dm-laptop">
      <span className="dm-screen">
        <span className="dm-page">
          <DeviceScreenshot item={item} sizes={sizes} />
        </span>
      </span>
      <FrameImage kind="laptop" widths={[640, 1280]} height={486} sizes={sizes} />
    </span>
  );
}

export function DevicePhone({ item }) {
  return (
    <span className="dm-device dm-phone">
      <span className="dm-screen" style={item.bar ? { background: item.bar } : undefined}>
        <span className="dm-page">
          <DeviceScreenshot item={item} />
        </span>
      </span>
      <FrameImage kind="phone" widths={[240, 480]} height={436} sizes="(min-width: 1024px) 9rem, 6rem" />
    </span>
  );
}
