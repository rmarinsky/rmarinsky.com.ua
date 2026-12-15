import { readFileSync } from "node:fs";
import type { Locale } from "./i18n";
import { didunyFeatures, didunyPlatforms, parseList, type DidunyFeature, type DidunyPlatform } from "./diduny-features.ts";

// Each product release can carry an `article.md` asset, written by the release-article skill,
// and the GIFs its media slots name. The build reads those assets from GitHub; an hourly deploy picks up new ones.
const sources = [
  { product: "diduny", name: "Diduny", names: { uk: "Дідуня", en: "Diduny" }, repo: "rmarinsky/Diduny" },
  { product: "papuga", name: "Papuga", names: { uk: "Папуга", en: "Papuga" }, repo: "rmarinsky/papuga" },
  { product: "appcat", name: "AppCat", names: { uk: "AppCat", en: "AppCat" }, repo: "rmarinsky/AppCat" },
];

/** "Дідуня реліз 2.28: <title>" / "Diduny release 2.28: <title>": the site adds the product and version.
 * Windows releases (win-v*) keep the article's own title: it already says Windows. */
function releaseTitle(source: (typeof sources)[number], tag: string, locale: Locale, title: string) {
  if (tag.startsWith("win-v")) return title;
  const version = tag.replace(/^v/, "").split(".").slice(0, 2).join(".");
  return `${source.names[locale]} ${locale === "uk" ? "реліз" : "release"} ${version}: ${title}`;
}

export interface BlogArticle {
  title: string;
  summary: string;
  /** The features the article is about (front matter `features:`), shown at the top and in JSON-LD. */
  features: DidunyFeature[];
  /** The systems the article is about (front matter `platforms:`); empty means the Mac. */
  platforms: DidunyPlatform[];
  html: string;
  /** The article body as plain Markdown without media slots, for llms-full.txt. */
  text: string;
}

export interface BlogPost {
  slug: string;
  product: string;
  productName: string;
  tag: string;
  date: string;
  releaseUrl: string;
  /** False: a draft at /blog/drafts/<slug>/, noindex, in no list. Merging the publish PR adds the slug to blog-published.json. */
  published: boolean;
  copy: Record<Locale, BlogArticle>;
}

// Read from the project root, so the Astro build and the publish workflow see the same file.
const publishedSlugs = new Set<string>(
  JSON.parse(readFileSync(`${process.cwd()}/src/content/blog-published.json`, "utf8")) as string[],
);

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const inline = (value: string) =>
  escapeHtml(value)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");

/** The small Markdown subset the skill writes: ## headings, paragraphs, - lists, **bold**, `code`, media comments. */
function articleHtml(markdown: string, gifUrl: (name: string) => string | undefined) {
  const shown = new Set<string>();
  const html: string[] = [];
  let list = false;
  const closeList = () => {
    if (list) html.push("</ul>");
    list = false;
  };
  for (const raw of markdown.split("\n")) {
    const line = raw.trim();
    const media = /^<!--\s*media:\s*(\w+)\s*\|\s*([^|]*?)\s*(?:\|.*)?-->$/.exec(line);
    if (media) {
      // A slot names a GIF asset of the release (or an older release tag for its "What's new" GIF).
      // A GIF shows once; screenshot slots are not shown.
      const url = media[1] === "gif" ? gifUrl(media[2]) : undefined;
      if (url && !shown.has(url)) {
        shown.add(url);
        closeList();
        html.push(`<img class="blog-media" src="${escapeHtml(url)}" alt="" loading="lazy">`);
      }
    } else if (/^##+ /.test(line)) {
      closeList();
      html.push(`<h2>${inline(line.replace(/^#+ /, ""))}</h2>`);
    } else if (/^[-*] /.test(line)) {
      if (!list) html.push("<ul>");
      list = true;
      html.push(`<li>${inline(line.slice(2))}</li>`);
    } else if (line) {
      closeList();
      html.push(`<p>${inline(line)}</p>`);
    } else {
      closeList();
    }
  }
  closeList();
  return html.join("\n");
}

export function parseArticle(text: string, gifUrl: (name: string) => string | undefined): Record<Locale, BlogArticle> | null {
  const match = /=== UK ===([\s\S]*?)=== EN ===([\s\S]*)/.exec(text);
  if (!match) return null;
  const parse = (part: string): BlogArticle | null => {
    const front = /^\s*---\n([\s\S]*?)\n---\n?/.exec(part);
    if (!front) return null;
    // Title and summary also go into JSON-LD inside a <script> tag, so they carry no markup.
    const field = (name: string) =>
      (new RegExp(`^${name}:\\s*(.+)$`, "m").exec(front[1])?.[1] ?? "").replace(/[<>\u2028\u2029]/g, "").trim();
    const title = field("title");
    if (!title) return null;
    const body = part.slice(front[0].length);
    const text = body.replace(/^\s*<!--[\s\S]*?-->\s*$/gm, "").replace(/\n{3,}/g, "\n\n").trim();
    return {
      title,
      summary: field("summary"),
      features: parseList(field("features"), didunyFeatures, "features"),
      platforms: parseList(field("platforms"), didunyPlatforms, "platforms"),
      html: articleHtml(body, gifUrl),
      text,
    };
  };
  const uk = parse(match[1]);
  const en = parse(match[2]);
  return uk && en ? { uk, en } : null;
}

interface GitHubRelease {
  tag_name: string;
  published_at: string;
  html_url: string;
  draft: boolean;
  prerelease: boolean;
  assets: Array<{ name: string; browser_download_url: string }>;
}

async function postsFor(source: (typeof sources)[number], headers: Record<string, string>): Promise<BlogPost[]> {
  const response = await fetch(`https://api.github.com/repos/${source.repo}/releases?per_page=50`, { headers });
  if (!response.ok) throw new Error(`${source.repo}: ${response.status}`);
  const releases = ((await response.json()) as GitHubRelease[]).filter((release) => !release.draft && !release.prerelease);
  const gifs = new Map(
    releases.flatMap((release) => {
      const gif = release.assets.find((asset) => asset.name === "whats-new.gif");
      return gif ? [[release.tag_name, gif.browser_download_url] as const] : [];
    }),
  );
  const posts: BlogPost[] = [];
  for (const release of releases) {
    const asset = release.assets.find((item) => item.name === "article.md");
    if (!asset) continue;
    const text = await (await fetch(asset.browser_download_url)).text();
    const gifUrl = (name: string) =>
      release.assets.find((item) => item.name === name && name.endsWith(".gif"))?.browser_download_url ?? gifs.get(name);
    const copy = parseArticle(text, gifUrl);
    if (!copy) {
      console.warn(`Blog: ${source.repo} ${release.tag_name} article.md has no UK/EN article`);
      continue;
    }
    for (const locale of ["uk", "en"] as const) {
      copy[locale].title = releaseTitle(source, release.tag_name, locale, copy[locale].title);
    }
    // v2.28.0 → diduny-2-28-0; win-v0.6.1 → diduny-windows-0-6-1.
    const version = release.tag_name.replace(/^win-v/, "windows-").replace(/^v/, "");
    const slug = `${source.product}-${version.replaceAll(".", "-")}`;
    posts.push({
      slug,
      published: publishedSlugs.has(slug),
      product: source.product,
      productName: source.name,
      tag: release.tag_name,
      date: release.published_at.slice(0, 10),
      releaseUrl: release.html_url,
      copy,
    });
  }
  return posts;
}

let cache: Promise<BlogPost[]> | undefined;

/** All posts, newest first. A product whose releases cannot be read is left out, and the build goes on. */
export function getBlogPosts() {
  cache ??= (async () => {
    const headers: Record<string, string> = { Accept: "application/vnd.github+json" };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const results = await Promise.allSettled(sources.map((source) => postsFor(source, headers)));
    results.forEach((result) => {
      if (result.status === "rejected") console.warn(`Blog: ${String(result.reason)}`);
    });
    return results
      .flatMap((result) => (result.status === "fulfilled" ? result.value : []))
      .sort((a, b) => b.date.localeCompare(a.date));
  })();
  return cache;
}

export async function publishedPosts() {
  return (await getBlogPosts()).filter((post) => post.published);
}

export async function draftPosts() {
  return (await getBlogPosts()).filter((post) => !post.published);
}
