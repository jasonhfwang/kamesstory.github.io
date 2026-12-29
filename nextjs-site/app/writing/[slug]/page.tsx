import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DriftOnward from "@/components/DriftOnward";
import Prose from "@/components/Prose";
import Water from "@/components/Water";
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
    <main className="pt-12">
      <div className="depth-line" aria-hidden="true">
        <div className="depth-buoy" />
      </div>
      <article className="column surface">
        <p className="mb-8 text-sm">
          <Link href="/">Jason Wang</Link>
        </p>
        <div className="piece-cover">
          <Water seed={piece.slug} className="block w-full h-44 sm:h-60" />
        </div>
        <h1 className="mt-8 text-3xl font-display font-bold tracking-tight text-balance">
          {piece.title}
        </h1>
        <p className="mt-2 mb-10 text-sm font-mono text-muted">
          {written}
          {piece.draft && " (draft, hidden on the live site)"}
        </p>
        <Prose>{getPieceBody(piece.slug)}</Prose>
      </article>
      <DriftOnward from={piece} pieces={getPieces()} thoughts={getThoughts()} />
    </main>
  );
}
