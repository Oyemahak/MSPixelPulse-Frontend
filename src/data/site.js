const runtimeEnv = import.meta.env || {};
const publicSiteUrl = (runtimeEnv.VITE_SITE_URL || "https://mspixelpulse.com")
  .trim()
  .replace(/\/+$/, "");

export const site = {
  name: "MSPixelPulse",
  // The longer name used on the agency's own channels and in client-site credits.
  alternateName: "MSPixelPulse Web Solutions",
  // Online-first: there is no customer-facing office and no street address is
  // published anywhere (owner decision, 13 Dec 2026). Never add one here.
  location: "Online-first · Serving the GTA and Canada",
  serviceArea: "Toronto, Brampton, Mississauga, the GTA and clients across Canada",
  positioning:
    "MSPixelPulse is an online-first Canadian digital agency serving Toronto, Brampton, Mississauga, the GTA and clients across Canada remotely.",
  phoneDisplay: "+1 (365) 883-0338",
  phoneHref: "tel:+13658830338",
  messagesHref: "sms:+13658830338",
  whatsappBase: "https://wa.me/13658830338",
  portfolio: "https://mahakpatel.com",
  // Agency page first; the founder's own profile is used only for the founder.
  linkedin: "https://www.linkedin.com/company/mspixelpulse",
  founderLinkedin: "https://www.linkedin.com/in/mahak-patel-167640150/",
  github: "https://github.com/MSPixelPulseAgency",
  youtube: "https://www.youtube.com/@MSPixelPulseWebSolutions",
  email: runtimeEnv.VITE_SUPPORT_EMAIL || "info@mspixelpulse.com",
  emailHref: `mailto:${runtimeEnv.VITE_SUPPORT_EMAIL || "info@mspixelpulse.com"}`,
  url: publicSiteUrl,
  description:
    "Online-first Canadian digital agency serving Toronto, Brampton, Mississauga, the GTA and clients across Canada remotely: web design and development, UX design, WordPress, e-commerce, SEO, business and AI-assisted automation, and digital marketing.",
};

export function supportsNativeMessages() {
  if (typeof navigator === "undefined") return false;
  return /Android|iPhone|iPad|iPod|Macintosh/i.test(navigator.userAgent);
}

export function whatsappUrl(message) {
  const text =
    message ||
    "Hi MSPixelPulse, I would like to discuss a website project.";
  return `${site.whatsappBase}?text=${encodeURIComponent(text)}`;
}
