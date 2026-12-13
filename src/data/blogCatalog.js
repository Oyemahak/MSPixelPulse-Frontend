// The blog as the browser gets it (see scripts/vite-blog-data.mjs): the
// listing fields of every post, plus one chunk per article that is loaded
// only when that article is opened.
import { blogIndex } from "virtual:blog-index";
import { blogPostLoaders } from "virtual:blog-post-loaders";

export { blogIndex };

const loaded = new Map();

// The full post for a slug (null if there is no such post), as a promise that
// React's use() reads without suspending once it has settled. main.jsx starts
// it before the first render, so an article opened directly never shows an
// empty loading state.
export function blogPostResource(slug) {
  let promise = loaded.get(slug);
  if (promise) return promise;
  const load = Object.hasOwn(blogPostLoaders, slug) ? blogPostLoaders[slug] : null;
  if (!load) {
    promise = Promise.resolve(null);
    Object.assign(promise, { status: "fulfilled", value: null });
  } else {
    promise = load().then((module) => module.default);
    promise.status = "pending";
    promise.then(
      (value) => Object.assign(promise, { status: "fulfilled", value }),
      (reason) => {
        Object.assign(promise, { status: "rejected", reason });
        loaded.delete(slug); // let a later visit try the download again
      },
    );
  }
  loaded.set(slug, promise);
  return promise;
}
