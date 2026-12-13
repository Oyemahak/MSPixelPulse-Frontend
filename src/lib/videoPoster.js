// Responsive poster images for the click-to-play VideoPlayer.
//
// Every web poster is exported at 1280x720 (`<name>-1280x720.webp`). Smaller
// copies sit beside it with the same name and their own size
// (`<name>-480x270.webp`, `-720x405.webp`, `-960x540.webp`), so a phone
// downloads a poster that fits its player instead of the desktop one.
// videoPoster.test.js checks that every 1280x720 poster under public/media has
// all of its smaller copies, so a new poster without them fails the tests.

export const POSTER_VARIANT_WIDTHS = [480, 720, 960];

const MASTER = /-1280x720\.webp$/;

export function posterVariants(poster) {
  if (typeof poster !== "string" || !MASTER.test(poster)) return [];
  return POSTER_VARIANT_WIDTHS.map((width) => ({
    src: poster.replace(MASTER, `-${width}x${Math.round((width * 9) / 16)}.webp`),
    width,
  }));
}

// srcset for a poster, or undefined for a poster without smaller copies (the
// plain src is used then).
export function posterSrcSet(poster) {
  const variants = posterVariants(poster);
  if (!variants.length) return undefined;
  return [...variants.map(({ src, width }) => `${src} ${width}w`), `${poster} 1280w`].join(", ");
}

// The player is full width (minus the page gutter) below 960px, and 550-900px
// wide in the two-column layouts and case studies above that (measured at
// 1440px: 547px on /free-website-demo, 692px and 894px on the homepage).
export const POSTER_SIZES = "(min-width: 960px) 900px, 92vw";
