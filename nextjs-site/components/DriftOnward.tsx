"use client";

import { useState } from "react";
import Link from "next/link";
import { drift, type Piece, type Thought } from "@/lib/serendipity";
import { useInBrowser } from "@/lib/browser";

type Props = { from: Piece; pieces: Piece[]; thoughts: Thought[] };

function Currents({ from, pieces, thoughts }: Props) {
  const [{ near, far, thought }] = useState(() => drift(from, pieces, thoughts));

  return (
    <ul className="space-y-2">
      {near && (
        <li>
          Also about {near.shared[0]}:{" "}
          <Link href={`/writing/${near.piece.slug}`}>{near.piece.title}</Link>
        </li>
      )}
      {far && (
        <li>
          Somewhere else entirely:{" "}
          <Link href={`/writing/${far.slug}`}>{far.title}</Link>
        </li>
      )}
      {thought && (
        <li>
          A smaller thought:{" "}
          <Link href={`/mini-blog#${thought.slug}`}>{thought.title}</Link>
        </li>
      )}
    </ul>
  );
}

export default function DriftOnward(props: Props) {
  const inBrowser = useInBrowser();

  return (
    <section className="mt-16 min-h-32">
      <h2 className="mb-3 text-lg font-display font-semibold tracking-tight">
        Drift onward
      </h2>
      {inBrowser && <Currents {...props} />}
    </section>
  );
}
