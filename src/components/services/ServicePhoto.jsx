import HumanPhoto from "@/components/public/HumanPhoto.jsx";
import { servicePhotos } from "@/data/sitePhotos.js";

// Service pages load this lazily (it sits well below the fold), so neither the
// photo list nor the photo component and its stylesheet are on the route's
// critical path. Services without a photo render nothing.
export default function ServicePhoto({ slug }) {
  return (
    <HumanPhoto
      photo={servicePhotos[slug]}
      className="hp-photo--service"
      sizes="(min-width: 1280px) 30rem, (min-width: 1024px) 38vw, 92vw"
    />
  );
}
