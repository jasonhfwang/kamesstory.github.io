"use client";

import Link from "next/link";
import { useScramble } from "use-scramble";
import type { Piece } from "@/lib/serendipity";
import Water from "./Water";

export default function PieceCard({ piece, note }: { piece: Piece; note?: string }) {
  const { ref } = useScramble({
    text: piece.title,
    speed: 0.6,
    step: 1,
    scramble: 6,
    seed: 1,
    range: [65, 125],
  });

  return (
    <Link href={`/writing/${piece.slug}`} className="piece-card">
      <Water seed={piece.slug} className="block w-full h-28" />
      <span className="block p-4">
        {note && (
          <span className="block mb-2 text-xs font-mono text-muted">{note}</span>
        )}
        <span className="block font-display font-semibold leading-snug tracking-tight text-foreground">
          <span className="sr-only">{piece.title}</span>
          <span ref={ref} aria-hidden="true" />
        </span>
        <span className="block mt-2 text-[13px] leading-relaxed text-muted">
          {piece.hook}
        </span>
      </span>
    </Link>
  );
}
