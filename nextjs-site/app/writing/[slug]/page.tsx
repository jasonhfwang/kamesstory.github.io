import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DriftOnward from "@/components/DriftOnward";
import PostPage from "@/components/PostPage";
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
    <PostPage
      title={piece.title}
      subtitle={
        <span className="text-sm font-mono">
          {written}
          {piece.draft && " (draft, hidden on the live site)"}
        </span>
      }
    >
      <Prose>{getPieceBody(piece.slug)}</Prose>
      <DriftOnward from={piece} pieces={getPieces()} thoughts={getThoughts()} />
    </PostPage>
  );
}
