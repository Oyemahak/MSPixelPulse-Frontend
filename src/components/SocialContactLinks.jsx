import {
  LuGlobe,
  LuMail,
  LuMessageCircle,
  LuPhone,
} from "react-icons/lu";
import { SiGithub, SiLinkedin, SiWhatsapp } from "react-icons/si";
import {
  site,
  supportsNativeMessages,
  whatsappUrl,
} from "@/data/site.js";

const allKeys = [
  "linkedin",
  "github",
  "portfolio",
  "email",
  "phone",
  "messages",
  "whatsapp",
];

export default function SocialContactLinks({
  include = allKeys,
  variant = "icons",
  className = "",
  analyticsPlacement = `social_contact_${variant}`,
}) {
  const messagingAvailable = supportsNativeMessages();
  const links = [
    {
      key: "linkedin",
      label: "LinkedIn",
      href: site.linkedin,
      ariaLabel: "Visit MSPixelPulse on LinkedIn",
      icon: SiLinkedin,
      external: true,
    },
    {
      key: "founderLinkedin",
      style: "linkedin",
      label: "LinkedIn",
      href: site.founderLinkedin,
      ariaLabel: "Visit Mahak Patel on LinkedIn",
      icon: SiLinkedin,
      external: true,
    },
    {
      key: "github",
      label: "GitHub",
      href: site.github,
      ariaLabel: "View MSPixelPulse GitHub projects",
      icon: SiGithub,
      external: true,
    },
    {
      key: "portfolio",
      label: "Founder portfolio",
      href: site.portfolio,
      ariaLabel: "Founder portfolio: Mahak Patel's website",
      icon: LuGlobe,
      external: true,
    },
    {
      key: "email",
      label: site.email,
      href: site.emailHref,
      ariaLabel: `Email MSPixelPulse at ${site.email}`,
      icon: LuMail,
    },
    {
      key: "phone",
      label: site.phoneDisplay,
      href: site.phoneHref,
      ariaLabel: `Call MSPixelPulse at ${site.phoneDisplay}`,
      icon: LuPhone,
    },
    {
      key: "messages",
      label: "Text / iMessage",
      href: site.messagesHref,
      ariaLabel: "Text / iMessage MSPixelPulse",
      icon: LuMessageCircle,
      supported: messagingAvailable,
    },
    {
      key: "whatsapp",
      label: "WhatsApp",
      href: whatsappUrl("Hi MSPixelPulse, I would like to discuss a website project."),
      ariaLabel: "Chat with MSPixelPulse on WhatsApp",
      icon: SiWhatsapp,
      external: true,
    },
  ].filter((link) => include.includes(link.key) && link.supported !== false);

  return (
    <div
      className={`social-contact-links social-contact-links--${variant} ${className}`.trim()}
      aria-label="MSPixelPulse contact links"
    >
      {links.map((link) => {
        const Icon = link.icon;
        return (
          <a
            key={link.key}
            className={`social-contact-link social-contact-link--${link.style || link.key}`}
            href={link.href}
            aria-label={link.ariaLabel}
            title={link.label}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noopener noreferrer" : undefined}
            data-analytics-placement={analyticsPlacement}
          >
            <Icon aria-hidden="true" />
            {variant !== "icons" && <span>{link.label}</span>}
          </a>
        );
      })}
    </div>
  );
}
