// Static copy of the home hero for the prerendered index.html.
//
// The home page is rendered in the browser. Until its JavaScript has run, the
// visitor sees the prerendered snapshot in #root. That snapshot used to be a
// plain text page, so the hero poster (the largest element on the screen, and
// the page's LCP) could only paint after the main bundle and the Home chunk had
// downloaded and run. This module writes the same hero markup that Home.jsx and
// HeroVideo.jsx produce (same classes, same wrappers, same poster sources), so
// the site stylesheet draws the hero, poster included, on the first paint.
// React then replaces it with an identical hero; the image is already in the
// cache, so nothing moves.
//
// Keep it in step with the hero in src/pages/Home.jsx and
// src/components/public/HeroVideo.jsx; src/lib/staticHomeHero.test.js checks
// that the copy and the poster sources still match.
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { LuArrowRight, LuCheck, LuPlay, LuSparkles } from "react-icons/lu";
import { agencyPromoVideo, heroMedia, heroMediaQueries } from "../src/data/media.js";

export const staticHomeHeroCopy = {
  eyebrow: "Canadian web design and development agency",
  titleLines: ["Build your brand.", "Make your business stand out."],
  lead: "Web design and development for small businesses in Toronto, the GTA and across Canada. Professional websites that explain what you do, work well on every phone and make it easy to get in touch.",
  sub: "Online-first and founder-led: you work directly with the person who designs and builds your website.",
  primary: { label: "Get Your Free Website Demo", to: "/free-website-demo" },
  secondary: { label: "Explore Our Work", to: "/projects" },
  note: "Free to review. No card, no obligation.",
  watch: "Watch the intro",
  credit: "Background footage: stock actors",
};

const escapeHtml = (value = "") =>
  String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

const icon = (Icon) => renderToStaticMarkup(createElement(Icon, { "aria-hidden": "true" }));

function posterSource(query, variant) {
  if (!variant?.poster) return "";
  return `<source media="${escapeHtml(query)}" srcset="${escapeHtml(variant.poster)}" width="${variant.posterWidth}" height="${variant.posterHeight}">`;
}

export function renderStaticHomeHero(media = heroMedia) {
  const copy = staticHomeHeroCopy;
  const title = copy.titleLines.map((line) => `<span>${escapeHtml(line).replace(" ", "&nbsp;")}</span>`).join(" ");
  const watch = agencyPromoVideo
    ? `<a class="hx-hero-watch" href="#agency-video">${icon(LuPlay)} ${escapeHtml(copy.watch)}</a>`
    : "";
  return `<section class="hx-hero" aria-labelledby="home-hero-title"><div class="hx-hero-media"><picture>${posterSource(heroMediaQueries.mobile, media.mobile)}${posterSource(heroMediaQueries.landscape, media.landscape)}<img class="hx-hero-poster" alt="" width="1920" height="1080" decoding="async" fetchpriority="high" src="${escapeHtml(media.desktop.poster)}"></picture><div class="hx-hero-shade" aria-hidden="true"></div></div><div class="container-edge hx-hero-inner"><div class="hx-hero-copy"><p class="hx-hero-eyebrow">${escapeHtml(copy.eyebrow)}</p><h1 id="home-hero-title">${title}</h1><p class="hx-hero-lead">${escapeHtml(copy.lead)}</p><p class="hx-hero-sub">${escapeHtml(copy.sub)}</p><div class="hx-hero-actions"><a class="btn btn-primary btn-lg hx-hero-primary" href="${copy.primary.to}">${icon(LuSparkles)}${escapeHtml(copy.primary.label)}</a><a class="btn btn-lg hx-hero-secondary" href="${copy.secondary.to}">${escapeHtml(copy.secondary.label)}${icon(LuArrowRight)}</a></div><p class="hx-hero-note">${icon(LuCheck)} ${escapeHtml(copy.note)}${watch}</p></div><div class="hx-hero-showcase-stage" aria-hidden="true"></div></div><p class="hx-hero-credit">${escapeHtml(copy.credit)}</p></section>`;
}
