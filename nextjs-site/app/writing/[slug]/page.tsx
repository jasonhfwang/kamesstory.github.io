import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DriftOnward from "@/components/DriftOnward";
import Prose from "@/components/Prose";
import { getPieceBody, getPieces, getThoughts } from "@/lib/writing";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPieces().map(({ slug }) => ({ slug }));
}

async function findPiece({ params }: Props) {
  const { slug } = await params;
  return getPieces().find((piece) => piece.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { title, hook } = await findPiece(props);
  return { title: `${title} · Jason Wang`, description: hook };
}

export default async function PiecePage(props: Props) {
  const piece = await findPiece(props);
  const written = new Date(piece.date).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <main className="py-12">
      <article className="column surface">
        <p className="mb-8 text-sm">
          <Link href="/">Jason Wang</Link>
        </p>
        <h1 className="text-3xl font-display font-bold tracking-tight text-balance">
          {piece.title}
        </h1>
        <p className="mt-2 mb-10 text-sm font-mono text-muted">
          {written}
          {piece.draft && " (draft, hidden on the live site)"}
        </p>
        <Prose>{getPieceBody(piece.slug)}</Prose>
        <DriftOnward from={piece} pieces={getPieces()} thoughts={getThoughts()} />
      </article>
    </main>
  );
}
