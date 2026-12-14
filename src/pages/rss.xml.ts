import { getCollection } from "astro:content";
import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getProfile } from "../data/profile";

export async function GET(context: APIContext) {
  const [profile, posts] = await Promise.all([
    getProfile(),
    getCollection("blog", ({ data }) => !data.draft),
  ]);

  const sorted = posts.sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );

  return rss({
    title: profile.name,
    description: profile.intro,
    site: context.site ?? "https://www.ravinath.dev",
    trailingSlash: true,
    customData: "<language>en</language>",
    items: sorted.map((post) => ({
      title: post.data.title,
      description: post.data.description ?? "",
      pubDate: post.data.date,
      link: `/blog/${post.id}/`,
    })),
  });
}
