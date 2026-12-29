"use client";

import { useState } from "react";
import Link from "next/link";
import { drift, type Piece, type Thought } from "@/lib/serendipity";
import { useInBrowser } from "@/lib/browser";

type Props = { from: Piece; pieces: Piece[]; thoughts: Thought[] };

function Currents({ from, pieces, thoughts }: Props) {
  const [{ near, far, thought }] = useState(() => drift(from, pieces, thoughts));

  return (
    <>
      {near && (
        <li>
          <span className="post-label">Also about {near.shared[0]}</span>
          <Link href={`/writing/${near.piece.slug}`}>{near.piece.title}</Link>
        </li>
      )}
      {far && (
        <li>
          <span className="post-label">Somewhere else entirely</span>
          <Link href={`/writing/${far.slug}`}>{far.title}</Link>
        </li>
      )}
      {thought && (
        <li>
          <span className="post-label">A smaller thought</span>
          <Link href={`/mini-blog#${thought.slug}`}>{thought.title}</Link>
        </li>
      )}
    </>
  );
}

export default function DriftOnward(props: Props) {
  const inBrowser = useInBrowser();

  return (
    <section className="passage">
      <h2>Drift onward</h2>
      <ul className="onward min-h-32">{inBrowser && <Currents {...props} />}</ul>
    </section>
  );
}
