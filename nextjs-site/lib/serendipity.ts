// The serendipity engine.
//
// Pure randomness is noise. Serendipity is a surprise that turns out to be
// connected to you. The homepage card is the surprise; drift is the connection:
// from what you just read, one step near and one step far.
//
// Currents are the themes that run between pieces and thoughts.

export type Piece = {
  slug: string;
  title: string;
  hook: string;
  date: string;
  currents: string[];
  draft: boolean;
};

export type Thought = {
  slug: string;
  title: string;
  body: string;
  currents: string[];
};

export type Drift = {
  near?: { piece: Piece; shared: string[] };
  far?: Piece;
  thought?: Thought;
};

type Floating = { slug: string; currents: string[] };

export function shuffle<T>(items: T[]): T[] {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function sharedCurrents(a: Floating, b: Floating): string[] {
  return a.currents.filter((current) => b.currents.includes(current));
}

// Lowest score first, ties broken by chance.
function shuffledBy<T>(items: T[], score: (item: T) => number): T[] {
  return shuffle(items).sort((a, b) => score(a) - score(b));
}

export function drift(from: Piece, pieces: Piece[], thoughts: Thought[]): Drift {
  const others = pieces.filter(({ slug }) => slug !== from.slug);
  const closeness = (item: Floating) => sharedCurrents(from, item).length;

  const near = shuffledBy(
    others.filter((piece) => closeness(piece) > 0),
    (piece) => -closeness(piece)
  )[0];
  const far = shuffledBy(
    others.filter((piece) => piece !== near),
    closeness
  )[0];
  const thought = shuffledBy(thoughts, (item) => -Math.min(closeness(item), 1))[0];

  return {
    near: near && { piece: near, shared: sharedCurrents(from, near) },
    far,
    thought,
  };
}
