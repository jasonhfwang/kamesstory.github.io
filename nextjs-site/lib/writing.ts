import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Piece, Thought } from "./serendipity";

// Two kinds of writing, one folder each:
//   content/pieces  things you dive into, one page per piece
//   content/stream  small thoughts that float past on /stream
//
// `draft: true` keeps something off the live site while still showing it
// locally and on Vercel preview deployments.
const showDrafts = process.env.VERCEL_ENV !== "production";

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

// A thought that has grown into a piece of the same name leaves the stream.
export function getThoughts(): Thought[] {
  const grown = new Set(getPieces().map((piece) => piece.slug));
  return readFolder("stream")
    .filter(({ slug }) => !grown.has(slug))
    .map(({ slug, data, body }) => ({
      slug,
      title: data.title,
      currents: data.currents ?? [],
      // Older thoughts open with their own title in bold; the stream shows it.
      body: body.replace(/^\*\*[^*]+\*\*:?\s*/, ""),
    }));
}
