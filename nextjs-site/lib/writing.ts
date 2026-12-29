import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Piece, Thought } from "./serendipity";

// Two kinds of writing, one folder each:
//   content/pieces  things you dive into, one page per piece
//   content/stream  small thoughts, all together on /stream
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

export function getThoughts(): Thought[] {
  return readFolder("stream").map(({ slug, data, body }) => ({
    slug,
    title: data.title,
    currents: data.currents ?? [],
    body,
  }));
}

// The stream is a post too: one page holding every small thought.
export const STREAM = {
  title: "The Stream",
  hook: "A little stream of idle & quirky thoughts, flowing into the void.",
};

// Everything the homepage card can land on.
export function getPosts(): { slug: string; title: string; hook: string; href: string }[] {
  return [
    { ...STREAM, slug: "stream", href: "/stream" },
    ...getPieces().map(({ slug, title, hook }) => ({
      slug,
      title,
      hook,
      href: `/writing/${slug}`,
    })),
  ];
}
