"use client";

import { useRef, useState } from "react";
import { shuffle, type Thought } from "@/lib/serendipity";
import { useInBrowser } from "@/lib/browser";
import Card from "./Card";
import Prose from "./Prose";

// Three candidate layouts for the stream. Once one is picked, delete the
// others along with the switcher.
const DESIGNS = ["stacked", "folded", "sideways"] as const;
type Design = (typeof DESIGNS)[number];
type LayoutProps = { thoughts: Thought[]; linked: string };

function ThoughtCard({ index, children }: { index: number; children: React.ReactNode }) {
  // Offset each card's glow so the page doesn't pulse in unison.
  const timing = {
    breathe: 5.4 + (index % 4) * 0.9,
    glow: 8.5 + (index % 3) * 1.1,
    delay: -((index * 2.3) % 7),
  };
  return (
    <Card timing={timing}>
      <div className="font-mono leading-relaxed">{children}</div>
    </Card>
  );
}

// Every thought in full, one under another.
function Stacked({ thoughts }: LayoutProps) {
  return (
    <ul className="space-y-8">
      {thoughts.map((thought, index) => (
        <li key={thought.slug} id={thought.slug}>
          <ThoughtCard index={index}>
            <Prose>{thought.body}</Prose>
          </ThoughtCard>
        </li>
      ))}
    </ul>
  );
}

// Each thought shows its opening lines and unfolds in place.
function Folded({ thoughts, linked }: LayoutProps) {
  const [open, setOpen] = useState<string[]>([linked]);

  return (
    <ul className="space-y-6">
      {thoughts.map((thought, index) => {
        const isOpen = open.includes(thought.slug);
        return (
          <li key={thought.slug} id={thought.slug}>
            <ThoughtCard index={index}>
              <div className={isOpen ? undefined : "thought-folded"} inert={!isOpen}>
                <Prose>{thought.body}</Prose>
              </div>
              {!isOpen && (
                <button
                  onClick={() => setOpen([...open, thought.slug])}
                  className="absolute inset-0 cursor-pointer"
                  aria-label={`Unfold ${thought.title}`}
                />
              )}
            </ThoughtCard>
          </li>
        );
      })}
    </ul>
  );
}

// The thoughts flow past sideways, one card at a time.
function Sideways({ thoughts }: LayoutProps) {
  const river = useRef<HTMLUListElement>(null);
  const flow = (direction: number) => {
    const step = river.current?.firstElementChild?.clientWidth ?? 0;
    river.current?.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <>
      <div className="mb-3 flex justify-end gap-4 text-xl text-accent">
        <button onClick={() => flow(-1)} className="cursor-pointer hover:text-secondary" aria-label="Previous thought">
          ←
        </button>
        <button onClick={() => flow(1)} className="cursor-pointer hover:text-secondary" aria-label="Next thought">
          →
        </button>
      </div>
      <ul ref={river} className="river" tabIndex={0} aria-label="Thoughts">
        {thoughts.map((thought, index) => (
          <li key={thought.slug} id={thought.slug}>
            <ThoughtCard index={index}>
              <Prose>{thought.body}</Prose>
            </ThoughtCard>
          </li>
        ))}
      </ul>
    </>
  );
}

const LAYOUTS = { stacked: Stacked, folded: Folded, sideways: Sideways };

function Flow({ thoughts, canSwitch }: { thoughts: Thought[]; canSwitch: boolean }) {
  // A link to one thought brings it to the top; everything else is chance.
  const [linked] = useState(() => decodeURIComponent(window.location.hash.slice(1)));
  const [order] = useState(() =>
    shuffle(thoughts).sort(
      (a, b) => Number(b.slug === linked) - Number(a.slug === linked)
    )
  );
  const [design, setDesign] = useState<Design>(() => {
    const asked = new URLSearchParams(window.location.search).get("design");
    return DESIGNS.find((name) => canSwitch && name === asked) ?? DESIGNS[0];
  });
  const Layout = LAYOUTS[design];

  const pick = (name: Design) => {
    setDesign(name);
    window.history.replaceState(null, "", `?design=${name}`);
  };

  return (
    <>
      {canSwitch && (
        <div className="mb-8 flex flex-wrap gap-x-5 gap-y-2 text-sm" role="group" aria-label="Preview a design">
          {DESIGNS.map((name, i) => (
            <button
              key={name}
              onClick={() => pick(name)}
              aria-pressed={name === design}
              className="cursor-pointer border-b border-transparent text-accent aria-pressed:border-foreground aria-pressed:text-foreground"
            >
              {i + 1}. {name}
            </button>
          ))}
        </div>
      )}
      <Layout thoughts={order} linked={linked} />
    </>
  );
}

export default function Stream(props: { thoughts: Thought[]; canSwitch: boolean }) {
  const inBrowser = useInBrowser();
  return <div className="min-h-screen">{inBrowser && <Flow {...props} />}</div>;
}
