import { blogFeed } from "../../content/rss";

export async function GET() {
  return new Response(await blogFeed("uk"), {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
