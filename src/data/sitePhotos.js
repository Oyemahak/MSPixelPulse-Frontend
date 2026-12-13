// Licensed stock photographs of people, used to give public pages a warmer,
// human feel. Every photo is from Unsplash under the Unsplash Licence
// (commercial use, no attribution required); the licence record with source
// URLs and photographers lives outside the repo in
// "Resources & Assets/Media Production 2026-12/LICENCES-site-photos.md".
//
// The people are stock models. Never present them as MSPixelPulse clients,
// staff, the founder or reviewers: alt text describes the scene generically,
// no caption names them or quotes them, and HumanPhoto labels each image
// "Stock photo".
//
// Files: /media/people/<file>-{480,800,1200}.{avif,webp}, all cropped to 3:2.
export const PHOTO_WIDTHS = [480, 800, 1200];
export const PHOTO_BASE = "/media/people";

export const sitePhotos = {
  cafeOwners: {
    file: "cafe-owners-at-counter",
    alt: "Two café owners smiling behind the counter of their coffee shop",
  },
  reviewingWebsite: {
    file: "two-people-reviewing-website",
    alt: "Two people laughing together while reviewing a website on a laptop",
  },
  videoCall: {
    file: "video-call-at-home",
    alt: "A woman talking on a video call from her laptop at home",
  },
  planning: {
    file: "planning-with-sticky-notes",
    alt: "A woman arranging colourful sticky notes on a glass wall while planning a project",
  },
  onlineShop: {
    file: "online-shop-owner-orders",
    alt: "An online shop owner checking an order on her phone beside her laptop and parcels",
  },
  gardenCentre: {
    file: "garden-centre-owner-tablet",
    alt: "A garden centre owner holding a tablet among the plants in her greenhouse",
  },
  designerStudio: {
    file: "designer-photographing-work",
    alt: "A clothing designer taking a photo with her phone in her studio",
  },
};

// Service pages that show a photo beside "Who it is for".
export const servicePhotos = {
  "website-design": sitePhotos.planning,
  "website-maintenance": sitePhotos.onlineShop,
  "google-ads-management": sitePhotos.gardenCentre,
  "social-media-management": sitePhotos.designerStudio,
};
