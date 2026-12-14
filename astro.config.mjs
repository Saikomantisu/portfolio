import fs from "node:fs";
import path from "node:path";
import { satteri } from "@astrojs/markdown-satteri";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { parse } from "yaml";

function loadBlogMeta() {
  const blogDir = path.resolve("src/content/blog");
  const lastmodByPath = new Map();
  const draftPaths = new Set();
  let newestPostDate = null;

  for (const entry of fs.readdirSync(blogDir)) {
    if (!/\.(md|mdx)$/.test(entry)) continue;
    const raw = fs.readFileSync(path.join(blogDir, entry), "utf8");
    const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!match) continue;
    const data = parse(match[1]) ?? {};
    const slug = entry.replace(/\.(md|mdx)$/, "");
    const route = `/blog/${slug}/`;

    if (data.draft) {
      draftPaths.add(route);
      continue;
    }

    const rawDate = data.updated ?? data.date;
    if (!rawDate) continue;
    const date = new Date(rawDate);
    if (Number.isNaN(date.valueOf())) continue;

    lastmodByPath.set(route, date.toISOString());
    if (!newestPostDate || date > newestPostDate) {
      newestPostDate = date;
    }
  }

  return {
    lastmodByPath,
    draftPaths,
    newestPostIso: newestPostDate ? newestPostDate.toISOString() : undefined,
  };
}

function readLocalImageDimensions(src) {
  if (typeof src !== "string" || !src.startsWith("/")) return null;
  const filePath = path.resolve("public", src.slice(1));
  if (!fs.existsSync(filePath)) return null;

  const buf = fs.readFileSync(filePath);
  // PNG: 8-byte signature + IHDR chunk (width at 16..19, height at 20..23)
  if (
    buf.length >= 24 &&
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47
  ) {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  // GIF: "GIF87a" / "GIF89a" (width at 6..7 LE, height at 8..9 LE)
  if (
    buf.length >= 10 &&
    buf[0] === 0x47 &&
    buf[1] === 0x49 &&
    buf[2] === 0x46
  ) {
    return { width: buf.readUInt16LE(6), height: buf.readUInt16LE(8) };
  }
  return null;
}

const markdownImagesPlugin = {
  name: "markdown-image-attrs",
  element: {
    filter: ["img"],
    visit(node, ctx) {
      const props = node.properties ?? {};
      if (!("loading" in props)) ctx.setProperty(node, "loading", "lazy");
      if (!("decoding" in props)) ctx.setProperty(node, "decoding", "async");
      if (!("width" in props) && !("height" in props)) {
        const dims = readLocalImageDimensions(props.src);
        if (dims) {
          ctx.setProperty(node, "width", String(dims.width));
          ctx.setProperty(node, "height", String(dims.height));
        }
      }
    },
  },
};

const { lastmodByPath, draftPaths, newestPostIso } = loadBlogMeta();

export default defineConfig({
  site: "https://www.ravinath.dev",
  output: "static",
  trailingSlash: "always",
  integrations: [
    sitemap({
      filter: (page) => !draftPaths.has(new URL(page).pathname),
      serialize(item) {
        const pathname = new URL(item.url).pathname;
        const postLastmod = lastmodByPath.get(pathname);
        if (postLastmod) {
          item.lastmod = postLastmod;
        } else if (
          (pathname === "/" || pathname === "/blog/") &&
          newestPostIso
        ) {
          item.lastmod = newestPostIso;
        }
        return item;
      },
    }),
  ],
  markdown: {
    shikiConfig: { theme: "vesper" },
    processor: satteri({
      hastPlugins: [markdownImagesPlugin],
    }),
  },
  vite: {
    optimizeDeps: { include: ["motion"] },
  },
});
