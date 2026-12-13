// Serves the blog to the browser in pieces, so no page downloads every article.
//
// src/data/blogPosts.js stays the single source of the posts: the SEO scripts,
// sitemaps, llms files and tests keep importing it in Node. The browser
// does not import it. Instead, this plugin turns the same posts into:
//
//   virtual:blog-index          the listing fields of every post (BLOG_INDEX_FIELDS)
//   virtual:blog-post-loaders   { slug: () => import("virtual:blog-post/<slug>") }
//   virtual:blog-post/<slug>    one complete post, exactly as blogPosts.js builds it
//
// /blog loads only the index; an article loads the index and its own post.
// Each post becomes its own small chunk (see blogPostChunkKey for the
// manifest key generate-seo.mjs uses to modulepreload it).
import path from "node:path";
import { pathToFileURL } from "node:url";
import { BLOG_INDEX_FIELDS, blogIndexEntry } from "../src/lib/blogIndex.js";

const INDEX_ID = "virtual:blog-index";
const LOADERS_ID = "virtual:blog-post-loaders";
const POST_PREFIX = "virtual:blog-post/";
const resolved = (id) => `\0${id}`;

// The manifest key Vite gives the chunk of one post's virtual module.
export const blogPostChunkKey = (slug) => `${POST_PREFIX}${slug}`;

export default function blogDataPlugin({ root }) {
  const source = path.join(root, "src", "data", "blogPosts.js");
  let devServer = null;
  let buildPosts = null;

  async function posts() {
    // In dev, load through Vite so edits to the blog data are picked up.
    if (devServer) return (await devServer.ssrLoadModule(source)).publishedBlogPosts;
    buildPosts ||= import(pathToFileURL(source).href).then((module) => module.publishedBlogPosts);
    return buildPosts;
  }

  return {
    name: "mspixelpulse-blog-data",
    configureServer(server) {
      devServer = server;
    },
    resolveId(id) {
      if (id === INDEX_ID || id === LOADERS_ID || id.startsWith(POST_PREFIX)) return resolved(id);
      return null;
    },
    async load(id) {
      if (!id.startsWith("\0virtual:blog-")) return null;
      const all = await posts();
      if (id === resolved(INDEX_ID)) {
        return `// Fields: ${BLOG_INDEX_FIELDS.join(", ")}\nexport const blogIndex = JSON.parse(${JSON.stringify(JSON.stringify(all.map(blogIndexEntry)))});\n`;
      }
      if (id === resolved(LOADERS_ID)) {
        const entries = all.map((post) => `  ${JSON.stringify(post.slug)}: () => import(${JSON.stringify(POST_PREFIX + post.slug)}),`);
        return `export const blogPostLoaders = {\n${entries.join("\n")}\n};\n`;
      }
      const slug = id.slice(resolved(POST_PREFIX).length);
      const post = all.find((item) => item.slug === slug);
      if (!post) this.error(`Unknown blog post: ${slug}`);
      return `export default JSON.parse(${JSON.stringify(JSON.stringify(post))});\n`;
    },
    handleHotUpdate({ file, server }) {
      // A change to the blog data: rebuild the virtual modules and reload.
      if (!file.includes(`${path.sep}src${path.sep}data${path.sep}blog`)) return undefined;
      for (const module of server.moduleGraph.idToModuleMap.values()) {
        if (module.id?.startsWith("\0virtual:blog-")) server.moduleGraph.invalidateModule(module);
      }
      server.ws.send({ type: "full-reload" });
      return [];
    },
  };
}
