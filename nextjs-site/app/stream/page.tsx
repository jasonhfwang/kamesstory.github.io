import type { Metadata } from "next";
import Link from "next/link";
import Stream from "@/components/Stream";
import { getThoughts } from "@/lib/writing";

export const metadata: Metadata = {
  title: "The stream · Jason Wang",
  description: "A little stream of idle & quirky thoughts, flowing into the void.",
};

export default function StreamPage() {
  return (
    <main className="pt-12">
      <div className="column surface">
        <p className="mb-8 text-sm">
          <Link href="/">Jason Wang</Link>
        </p>
        <h1 className="text-3xl font-display font-bold tracking-tight">the stream 🏞</h1>
        <p className="mt-2 mb-12 text-muted">
          a little stream of idle &amp; quirky thoughts, flowing into the void.
        </p>
        <Stream thoughts={getThoughts()} />
      </div>
      <section className="deep">
        <div className="column text-sm">
          {/* A plain link: /writing picks a new piece on every request. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/writing">Dive into a longer piece</a>
        </div>
      </section>
    </main>
  );
}
