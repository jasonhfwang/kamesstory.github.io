// The serendipity engine.
//
// Pure randomness is noise. Serendipity is a surprise that turns out to be
// connected to you, so there are two moves:
//   deal   surprise: a random hand that favors what you haven't read yet
//   drift  connection: from what you just read, one step near and one step far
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

// Cards already on the table go to the bottom of the deck, then ones you've read.
export function deal(
  pieces: Piece[],
  size: number,
  read: string[],
  onTable: string[] = []
): Piece[] {
  return shuffledBy(
    pieces,
    ({ slug }) => (onTable.includes(slug) ? 2 : 0) + (read.includes(slug) ? 1 : 0)
  ).slice(0, size);
}

export function drift(
  from: Piece,
  pieces: Piece[],
  thoughts: Thought[],
  read: string[]
): Drift {
  const others = pieces.filter(({ slug }) => slug !== from.slug);
  const closeness = (item: Floating) => sharedCurrents(from, item).length;
  // Having read something costs less than one shared current.
  const staleness = ({ slug }: Floating) => (read.includes(slug) ? 0.5 : 0);

  const near = shuffledBy(
    others.filter((piece) => closeness(piece) > 0),
    (piece) => staleness(piece) - closeness(piece)
  )[0];
  const far = shuffledBy(
    others.filter((piece) => piece !== near),
    (piece) => staleness(piece) + closeness(piece)
  )[0];
  const thought = shuffledBy(thoughts, (item) => -Math.min(closeness(item), 1))[0];

  return {
    near: near && { piece: near, shared: sharedCurrents(from, near) },
    far,
    thought,
  };
}
