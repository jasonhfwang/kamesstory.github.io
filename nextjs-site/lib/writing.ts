import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Piece, Thought } from "./serendipity";

// Two kinds of writing, one folder each:
//   content/pieces     things you dive into, one page per piece
//   content/mini-blog  small thoughts, all together on /mini-blog
//
// `draft: true` keeps something off the live site while still showing it
// locally and on Vercel preview deployments.
export const showDrafts = process.env.VERCEL_ENV !== "production";

function readFolder(folder: string) {
  const directory = path.join(process.cwd(), "content", folder);
  return fs
    .readdirSync(directory)
    .filter((filename) => filename.endsWith(".md"))
    .map((filename) => {
      const { data, content } = matter(
        fs.readFileSync(path.join(directory, filename), "utf8")
      );
      return { slug: filename.replace(/\.md$/, ""), data, body: content.trim() };
    })
    .filter(({ data }) => showDrafts || !data.draft);
}

export function getPieces(): Piece[] {
  return readFolder("pieces").map(({ slug, data }) => ({
    slug,
    title: data.title,
    hook: data.hook,
    date: new Date(data.date).toISOString().slice(0, 10),
    currents: data.currents ?? [],
    draft: Boolean(data.draft),
  }));
}

export function getPieceBody(slug: string): string {
  return readFolder("pieces").find((piece) => piece.slug === slug)?.body ?? "";
}

// Thoughts open with their own title in bold, which becomes a heading. When the
// title runs straight into the sentence, dots carry it on: "...and it's your".
function withoutTitle(body: string): string {
  return body.replace(/^\*\*([^*]+)\*\*(:?)\s*/, (_, title, colon) =>
    colon || title.endsWith(":") ? "" : "..."
  );
}

export function getThoughts(): Thought[] {
  return readFolder("mini-blog").map(({ slug, data, body }) => ({
    slug,
    title: data.title,
    currents: data.currents ?? [],
    body: withoutTitle(body),
  }));
}

// The mini blog is a post too: one page holding every small thought.
export const MINI_BLOG = {
  title: "Mini Blog",
  hook: "A little stream of idle & quirky thoughts, flowing into the void.",
};

// Everything the homepage card can land on.
export function getPosts(): { slug: string; title: string; hook: string; href: string }[] {
  return [
    { ...MINI_BLOG, slug: "mini-blog", href: "/mini-blog" },
    ...getPieces().map(({ slug, title, hook }) => ({
      slug,
      title,
      hook,
      href: `/writing/${slug}`,
    })),
  ];
}
