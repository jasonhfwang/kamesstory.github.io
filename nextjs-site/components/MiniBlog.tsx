"use client";

import { useState } from "react";
import { shuffle, type Thought } from "@/lib/serendipity";
import { useInBrowser } from "@/lib/browser";
import Prose from "./Prose";

// Two candidate looks for a thought. Once one is picked, delete the other
// along with the switcher.
const LOOKS = ["washed", "open"] as const;
type Look = (typeof LOOKS)[number];

function Thoughts({ thoughts, canSwitch }: { thoughts: Thought[]; canSwitch: boolean }) {
  // A link to one thought brings it to the top; everything else is chance.
  const [order] = useState(() => {
    const linked = decodeURIComponent(window.location.hash.slice(1));
    return shuffle(thoughts).sort(
      (a, b) => Number(b.slug === linked) - Number(a.slug === linked)
    );
  });
  const [look, setLook] = useState<Look>(() => {
    const asked = new URLSearchParams(window.location.search).get("look");
    return LOOKS.find((name) => canSwitch && name === asked) ?? LOOKS[0];
  });

  const pick = (name: Look) => {
    setLook(name);
    window.history.replaceState(null, "", `?look=${name}`);
  };

  return (
    <>
      {canSwitch && (
        <div className="mb-10 flex gap-5 text-sm" role="group" aria-label="Preview a look">
          {LOOKS.map((name, i) => (
            <button
              key={name}
              onClick={() => pick(name)}
              aria-pressed={name === look}
              className="cursor-pointer border-b border-transparent text-accent aria-pressed:border-foreground aria-pressed:text-foreground"
            >
              {i + 1}. {name}
            </button>
          ))}
        </div>
      )}
      <ul className={`thoughts thoughts-${look}`}>
        {order.map((thought) => (
          <li key={thought.slug} id={thought.slug}>
            <h2>{thought.title}</h2>
            <Prose>{thought.body}</Prose>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function MiniBlog(props: { thoughts: Thought[]; canSwitch: boolean }) {
  const inBrowser = useInBrowser();
  return <div className="min-h-screen">{inBrowser && <Thoughts {...props} />}</div>;
}
