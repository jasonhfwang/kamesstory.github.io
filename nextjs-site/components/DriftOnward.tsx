"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { drift, type Piece, type Thought } from "@/lib/serendipity";
import { getRead, markRead, useInBrowser } from "@/lib/browser";
import PieceCard from "./PieceCard";

type Props = { from: Piece; pieces: Piece[]; thoughts: Thought[] };

function Currents({ from, pieces, thoughts }: Props) {
  const [{ near, far, thought }] = useState(() =>
    drift(from, pieces, thoughts, getRead())
  );

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2">
        {near && (
          <PieceCard
            piece={near.piece}
            note={`a nearby current: ${near.shared[0]}`}
          />
        )}
        {far && <PieceCard piece={far} note="a far shore" />}
      </div>
      {thought && (
        <p className="mt-10 text-sm">
          Or a small thought floating past:{" "}
          <Link href={`/stream#${thought.slug}`}>{thought.title}</Link>
        </p>
      )}
    </>
  );
}

export default function DriftOnward(props: Props) {
  const inBrowser = useInBrowser();
  const { slug } = props.from;

  useEffect(() => markRead(slug), [slug]);

  return (
    <section className="deep">
      <div className="column">
        <h2 className="mb-6 text-lg font-display font-semibold tracking-tight">
          Drift onward
        </h2>
        <div className="min-h-80">{inBrowser && <Currents {...props} />}</div>
        <p className="mt-10 text-sm">
          <Link href="/">Come up for air</Link>
        </p>
      </div>
    </section>
  );
}
