import Link from "next/link";

// The frame every post shares. The homepage is flat and boxed; a post opens
// under a wash of light with no boxes, so you can tell you've gone inside.
export default function PostPage({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <main className="post-page">
      <article className="column surface">
        <p className="text-sm">
          <Link href="/">← Jason Wang</Link>
        </p>
        <h1 className="mt-16 text-4xl font-display font-bold tracking-tight text-balance">
          {title}
        </h1>
        <div className="mt-3 mb-14 text-muted">{subtitle}</div>
        {children}
      </article>
    </main>
  );
}
