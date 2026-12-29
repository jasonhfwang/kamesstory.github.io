import type { Metadata } from "next";
import MiniBlog from "@/components/MiniBlog";
import PostPage from "@/components/PostPage";
import { getThoughts, MINI_BLOG } from "@/lib/writing";

export const metadata: Metadata = {
  title: `${MINI_BLOG.title} · Jason Wang`,
  description: MINI_BLOG.hook,
};

export default function MiniBlogPage() {
  return (
    <PostPage title={MINI_BLOG.title} meta={MINI_BLOG.hook}>
      <MiniBlog thoughts={getThoughts()} />
      <section className="passage">
        <h2>Drift onward</h2>
        <p>
          {/* A plain link: /writing picks a new piece on every request. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/writing">A longer piece</a>
        </p>
      </section>
    </PostPage>
  );
}
