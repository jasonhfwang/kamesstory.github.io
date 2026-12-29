import Link from "next/link";

// The frame every post shares. STYLE.md explains how it differs from the homepage.
export default function PostPage({
  title,
  meta,
  children,
}: {
  title: string;
  meta: string;
  children: React.ReactNode;
}) {
  return (
    <main className="post-page">
      <article className="post">
        <p className="post-back">
          <Link href="/">← Jason Wang</Link>
        </p>
        <h1>{title}</h1>
        <p className="post-meta">{meta}</p>
        {children}
      </article>
    </main>
  );
}
