"use client";

import { useState } from "react";
import { shuffle, type Thought } from "@/lib/serendipity";
import { useInBrowser } from "@/lib/browser";
import Prose from "./Prose";

// Roughly where a thought stops fitting in the folded height.
const LONG = 420;

function FloatingThought({ thought, open }: { thought: Thought; open: boolean }) {
  const [isOpen, setIsOpen] = useState(open || thought.body.length < LONG);

  return (
    <li id={thought.slug} className="thought">
      <h2 className="mb-2 font-display font-semibold tracking-tight">
        <a href={`#${thought.slug}`} className="thought-title">
          {thought.title}
        </a>
      </h2>
      <div className={isOpen ? undefined : "thought-folded"}>
        <Prose>{thought.body}</Prose>
      </div>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="thought-more"
          aria-label={`Read the rest of ${thought.title}`}
        >
          keep reading
        </button>
      )}
    </li>
  );
}

function Flow({ thoughts }: { thoughts: Thought[] }) {
  // A link to one thought brings it to the top; everything else is chance.
  const [linked] = useState(() => decodeURIComponent(window.location.hash.slice(1)));
  const [order] = useState(() =>
    shuffle(thoughts).sort(
      (a, b) => Number(b.slug === linked) - Number(a.slug === linked)
    )
  );

  return (
    <ul>
      {order.map((thought) => (
        <FloatingThought
          key={thought.slug}
          thought={thought}
          open={thought.slug === linked}
        />
      ))}
    </ul>
  );
}

export default function Stream({ thoughts }: { thoughts: Thought[] }) {
  const inBrowser = useInBrowser();
  return (
    <div className="min-h-screen">{inBrowser && <Flow thoughts={thoughts} />}</div>
  );
}
