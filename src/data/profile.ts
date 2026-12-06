import { getCollection, getEntry } from "astro:content";

export async function getProfile() {
  const entry = await getEntry("profile", "me");
  if (!entry) throw new Error('src/content/profile.yaml needs a "me" entry');
  return entry.data;
}

export async function getProjects({ featured = false } = {}) {
  const projects = await getCollection(
    "projects",
    ({ data }) => !featured || data.featured,
  );
  return projects
    .sort((a, b) => a.data.position - b.data.position)
    .map(({ id, data }) => ({ name: id, ...data }));
}

export async function getLinks() {
  const links = await getCollection("links");
  return links
    .sort((a, b) => a.data.position - b.data.position)
    .map(({ id, data }) => ({ label: id, ...data }));
}

export async function getSameAs() {
  const [profile, links, projects] = await Promise.all([
    getProfile(),
    getLinks(),
    getProjects(),
  ]);

  const profiles = links
    .map((link) => link.url)
    .filter((url) => url.startsWith("https://"));
  const projectSites = projects
    .map((project) => project.url)
    .filter((url) => {
      const host = new URL(url).hostname;
      return host !== "github.com" && !host.endsWith(".github.io");
    });

  return dedupe([
    `https://github.com/${profile.github}`,
    `https://x.com/${profile.handle}`,
    ...profiles,
    profile.kofi,
    ...projectSites,
  ]);
}

function dedupe(urls: string[]) {
  const seen = new Set<string>();
  const unique: string[] = [];
  for (const url of urls) {
    const key = url.replace(/\/$/, "");
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(url);
  }
  return unique;
}
