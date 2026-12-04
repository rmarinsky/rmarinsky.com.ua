// For each blog draft that is live on the site, open one "Publish" PR assigned to Roman.
// Merging the PR adds the slug to src/content/blog-published.json; the next deploy publishes the article.
// A closed PR is a "no": no new PR opens for that slug.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { draftPosts } from "../src/content/blog.ts";

const owner = "rmarinsky";
const site = "https://rmarinsky.com.ua";
const run = (command, args) => execFileSync(command, args, { encoding: "utf8" }).trim();

for (const post of await draftPosts()) {
  const branch = `publish/${post.slug}`;
  const existing = JSON.parse(run("gh", ["pr", "list", "--head", branch, "--state", "all", "--json", "number"]));
  if (existing.length > 0) continue;

  const drafts = [`${site}/blog/drafts/${post.slug}/`, `${site}/en/blog/drafts/${post.slug}/`];
  if ((await fetch(drafts[0])).status !== 200) {
    console.log(`${post.slug}: the draft is not deployed yet`);
    continue;
  }

  run("git", ["checkout", "-B", branch, "origin/main"]);
  const file = "src/content/blog-published.json";
  const published = JSON.parse(readFileSync(file, "utf8"));
  writeFileSync(file, `${JSON.stringify([...published, post.slug], null, 2)}\n`);
  run("git", ["commit", "-am", `blog: publish ${post.productName} ${post.tag}`]);
  run("git", ["push", "-f", "origin", branch]);
  const body = [
    `Draft of the blog article for **${post.productName} ${post.tag}**:`,
    "",
    `- Українською: ${drafts[0]}`,
    `- English: ${drafts[1]}`,
    "",
    "**Merge to publish.** The article then shows in the blog, sitemap, RSS, llms.txt, llms-full.txt and site-index.json, and search engines may index it.",
    "Close this PR to keep it a draft.",
  ].join("\n");
  const url = run("gh", ["pr", "create", "--head", branch, "--base", "main", "--title", `Publish: ${post.productName} ${post.tag} — ${post.copy.uk.title}`, "--body", body, "--assignee", owner]);
  console.log(`${post.slug}: ${url}`);
}
