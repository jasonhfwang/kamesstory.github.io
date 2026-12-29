"use client";

import { useState } from "react";
import { shuffle, type Thought } from "@/lib/serendipity";
import { useInBrowser } from "@/lib/browser";
import Prose from "./Prose";

function Thoughts({ thoughts }: { thoughts: Thought[] }) {
  // A link to one thought brings it to the top; everything else is chance.
  const [order] = useState(() => {
    const linked = decodeURIComponent(window.location.hash.slice(1));
    return shuffle(thoughts).sort(
      (a, b) => Number(b.slug === linked) - Number(a.slug === linked)
    );
  });

  return order.map((thought) => (
    <section key={thought.slug} id={thought.slug} className="passage">
      <h2>{thought.title}</h2>
      <Prose>{thought.body}</Prose>
    </section>
  ));
}

export default function MiniBlog({ thoughts }: { thoughts: Thought[] }) {
  const inBrowser = useInBrowser();
  return (
    <div className="post-body min-h-screen">
      {inBrowser && <Thoughts thoughts={thoughts} />}
    </div>
  );
}
