"use client";

import { useState } from "react";
import Link from "next/link";
import { deal, type Piece } from "@/lib/serendipity";
import { getRead, useInBrowser } from "@/lib/browser";
import PieceCard from "./PieceCard";

const HAND_SIZE = 3;

function DealtHand({ pieces }: { pieces: Piece[] }) {
  const [hand, setHand] = useState(() => deal(pieces, HAND_SIZE, getRead()));
  const [round, setRound] = useState(0);

  const dealAgain = () => {
    const onTable = hand.map((piece) => piece.slug);
    setHand(deal(pieces, HAND_SIZE, getRead(), onTable));
    setRound(round + 1);
  };

  return (
    <>
      <button onClick={dealAgain} className="deal-button" aria-label="Deal another hand">
        <span
          key={round}
          className={round > 0 ? "inline-block deal-spin" : "inline-block"}
        >
          ↻
        </span>
      </button>
      <ul className="hand" key={round}>
        {hand.map((piece) => (
          <li key={piece.slug}>
            <PieceCard piece={piece} />
          </li>
        ))}
      </ul>
    </>
  );
}

export default function Hand({ pieces }: { pieces: Piece[] }) {
  const inBrowser = useInBrowser();

  return (
    <section className="relative">
      <h2 className="mb-5 text-lg font-display font-semibold text-foreground tracking-tight">
        A Piece I&apos;ve Written
      </h2>
      {inBrowser ? (
        <DealtHand pieces={pieces} />
      ) : (
        <div className="hand-placeholder" />
      )}
      <p className="mt-6 text-sm text-muted">
        Smaller, quirkier thoughts float by in <Link href="/stream">the stream</Link> 🏞
      </p>
    </section>
  );
}
