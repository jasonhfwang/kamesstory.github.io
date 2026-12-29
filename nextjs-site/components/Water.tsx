// A small seascape grown from a piece's slug: the same piece always gets the
// same water, so covers become recognizable without anyone picking images.

type Sea = { sky: string; surface: string; deep: string; glow: string };

const SEAS: Sea[] = [
  // morning bay
  { sky: "#eaf6ff", surface: "#7cc8ff", deep: "#0077e6", glow: "#ffffff" },
  // reef
  { sky: "#e3fbfb", surface: "#4fdcec", deep: "#0088ff", glow: "#eaffff" },
  // kelp forest
  { sky: "#e8fbf3", surface: "#6fe3c4", deep: "#0a86b8", glow: "#f0fff4" },
  // open ocean
  { sky: "#cfe8ff", surface: "#3a9dff", deep: "#0a3fa8", glow: "#7ff0ff" },
  // dusk swim
  { sky: "#fff0ea", surface: "#8fc4f7", deep: "#1a5fd0", glow: "#ffd9cc" },
];

function seededRandom(seed: string): () => number {
  // Any starting number works; this one gives the first five pieces five seas.
  let state = 31;
  for (const char of seed) {
    state = Math.imul(state ^ char.charCodeAt(0), 16777619);
  }
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function wave(y: number, height: number, length: number, phase: number) {
  const points: string[] = [];
  for (let x = 0; x <= 400; x += 10) {
    const rise =
      Math.sin((x / length) * Math.PI * 2 + phase) * height +
      Math.sin((x / length) * Math.PI * 4.6 + phase * 2) * height * 0.3;
    points.push(`${x},${(y + rise).toFixed(1)}`);
  }
  return `M${points.join("L")}`;
}

export default function Water({
  seed,
  className,
}: {
  seed: string;
  className?: string;
}) {
  const random = seededRandom(seed);
  const between = (low: number, high: number) => low + random() * (high - low);

  const sea = SEAS[Math.floor(random() * SEAS.length)];
  const horizon = between(60, 125);
  const sun = { x: between(70, 330), y: horizon - between(8, 30), r: between(12, 34) };
  const buoy = { x: between(60, 340), y: horizon + between(26, 60) };
  const length = between(130, 420);
  const swell = between(0.6, 2.4);
  const phase = between(0, Math.PI * 2);
  const layers = Array.from({ length: 7 }, (_, i) => ({
    y: horizon + i * i * 2.6 + i * 9,
    height: (2.5 + i * 1.5) * swell,
    length: length + i * 28,
    phase: phase + i * between(0.5, 1.1),
  }));

  return (
    <svg
      viewBox="0 0 400 240"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={`sky-${seed}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7f9fc" />
          <stop offset="0.5" stopColor={sea.sky} />
        </linearGradient>
        <linearGradient id={`sea-${seed}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sea.surface} />
          <stop offset="1" stopColor={sea.deep} />
        </linearGradient>
        <radialGradient id={`sun-${seed}`}>
          <stop offset="0.3" stopColor={sea.glow} />
          <stop offset="1" stopColor={sea.glow} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="240" fill={`url(#sky-${seed})`} />
      <circle
        cx={sun.x.toFixed(1)}
        cy={sun.y.toFixed(1)}
        r={(sun.r * 2.6).toFixed(1)}
        fill={`url(#sun-${seed})`}
      />
      {layers.map((layer, i) => {
        const crest = wave(layer.y, layer.height, layer.length, layer.phase);
        return (
          <g key={i}>
            <path
              d={`${crest}L400,240L0,240Z`}
              fill={`url(#sea-${seed})`}
              opacity={(0.4 + i * 0.06).toFixed(2)}
            />
            <path
              d={crest}
              fill="none"
              stroke={sea.glow}
              strokeWidth="0.8"
              opacity={(0.75 - i * 0.08).toFixed(2)}
            />
          </g>
        );
      })}
      <ellipse
        cx={buoy.x.toFixed(1)}
        cy={buoy.y.toFixed(1)}
        rx="5"
        ry="3.4"
        fill="#ff8c6b"
      />
    </svg>
  );
}
