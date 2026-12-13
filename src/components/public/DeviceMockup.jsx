import "@/styles/device-mockup.css";

// CSS-drawn laptop and phone frames, shared by the homepage hero
// (HeroShowcase.jsx) and the industry showcase. The drawing lives in
// device-mockup.css and loads with whichever lazy chunk imports this file, so
// it never reaches the render-blocking stylesheet.
//
// Every size is a multiple of --lw (the laptop lid's width), which the parent
// sets. A screen always takes the capture's own aspect ratio, so a capture is
// never stretched or cropped.
//
// `item`: { src, srcSet?, width, height, alt?, bar?, frame? }
//   bar: the phone's status-strip colour (the page's top colour, as in a
//        mobile browser), so the camera never sits over the capture.
//   frame: optional device artwork instead of the CSS drawing:
//     { src, width, height, screen: { x, y, w, h } (0–1 of the artwork), radius? }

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

function ArtworkDevice({ item, sizes }) {
  const { screen, radius } = item.frame;
  return (
    <span className="hx-hero-showcase-device" style={{ aspectRatio: `${item.frame.width} / ${item.frame.height}` }}>
      <span
        className="hx-hero-showcase-device-screen"
        style={{
          left: `${screen.x * 100}%`,
          top: `${screen.y * 100}%`,
          width: `${screen.w * 100}%`,
          height: `${screen.h * 100}%`,
          borderRadius: radius,
        }}
      >
        <DeviceScreenshot item={item} sizes={sizes} />
      </span>
      <img className="hx-hero-showcase-device-frame" src={item.frame.src} alt="" width={item.frame.width} height={item.frame.height} loading="lazy" decoding="async" />
    </span>
  );
}

export function DeviceLaptop({ item, sizes }) {
  if (item.frame) return <ArtworkDevice item={item} sizes={sizes} />;
  return (
    <span className="hx-hero-showcase-laptop">
      <span className="hx-hero-showcase-laptop-lid">
        <span className="hx-hero-showcase-laptop-screen" style={{ aspectRatio: `${item.width} / ${item.height}` }}>
          <DeviceScreenshot item={item} sizes={sizes} />
        </span>
      </span>
      <span className="hx-hero-showcase-laptop-base" />
    </span>
  );
}

export function DevicePhone({ item }) {
  if (item.frame) return <ArtworkDevice item={item} />;
  return (
    <span className="hx-hero-showcase-phone">
      <span className="hx-hero-showcase-phone-screen">
        <span className="hx-hero-showcase-phone-bar" style={item.bar ? { background: item.bar } : undefined} />
        <span className="hx-hero-showcase-phone-page" style={{ aspectRatio: `${item.width} / ${item.height}` }}>
          <DeviceScreenshot item={item} />
        </span>
      </span>
    </span>
  );
}
