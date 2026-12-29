import type { Metadata } from "next";
import Link from "next/link";
import Stream from "@/components/Stream";
import { getThoughts, showDrafts, STREAM } from "@/lib/writing";

export const metadata: Metadata = {
  title: `${STREAM.title} · Jason Wang`,
  description: STREAM.hook,
};

export default function StreamPage() {
  return (
    <main className="py-12">
      <div className="column surface">
        <p className="mb-8 text-sm">
          <Link href="/">Jason Wang</Link>
        </p>
        <h1 className="text-3xl font-display font-bold tracking-tight">{STREAM.title} 🏞</h1>
        <p className="mt-2 mb-10 text-muted">
          {STREAM.hook}
        </p>
        <Stream thoughts={getThoughts()} canSwitch={showDrafts} />
        {/* A plain link: /writing picks a new piece on every request. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/writing" className="inline-block mt-12">Read a longer piece →</a>
      </div>
    </main>
  );
}
