// Code-split pages that can be loaded before React mounts.
//
// A plain lazy(() => import(...)) always suspends on its first render, even if
// the chunk is already downloaded, so React would briefly swap the
// prerendered page for the empty Suspense fallback. For the pages whose
// prerendered HTML already shows their real top (home hero, blog hero,
// article header) and the short lead pages, main.jsx waits for preloadInitialRoute(); once a page's
// module is in, its lazy component resolves synchronously.
import { lazy } from "react";

function preloadable(load) {
  let module;
  const preload = () => load().then((loadedModule) => (module = loadedModule));
  const component = lazy(() => (module ? { then: (resolve) => resolve(module) } : preload()));
  return { component, preload };
}

export const homePage = preloadable(() => import("./Home.jsx"));
export const blogPage = preloadable(() => import("./Blog.jsx"));
export const blogPostPage = preloadable(() => import("./BlogPost.jsx"));
// The two lead pages are short, so the footer is in view on load: mounting
// them straight away (no empty fallback first) keeps it from jumping.
export const contactPage = preloadable(() => import("./Contact.jsx"));
export const freeDemoPage = preloadable(() => import("./FreeWebsiteDemo.jsx"));

const articlePath = /^\/blog\/([^/]+)\/?$/;

export function preloadInitialRoute(pathname) {
  if (pathname === "/") return homePage.preload();
  if (pathname === "/blog" || pathname === "/blog/") return blogPage.preload();
  if (pathname === "/contact" || pathname === "/contact/") return contactPage.preload();
  if (pathname === "/free-website-demo" || pathname === "/free-website-demo/") return freeDemoPage.preload();
  const article = pathname.match(articlePath);
  if (article) {
    // Imported here, not at the top, so the blog data stays out of the main bundle.
    const content = import("@/data/blogCatalog.js").then(({ blogPostResource }) => blogPostResource(decodeURIComponent(article[1])));
    return Promise.all([blogPostPage.preload(), content]);
  }
  return Promise.resolve();
}
