// The site's box: a glowing card with a second one peeking out underneath.
export type Timing = { breathe: number; glow: number; delay: number };

export default function Card({
  timing,
  children,
}: {
  timing: Timing;
  children: React.ReactNode;
}) {
  return (
    <div className="relative">
      {/* Second box underneath - implies more content */}
      <div className="absolute inset-0 translate-x-2 translate-y-2 border border-muted/15 bg-accent/3"></div>

      {/* Main box */}
      <div
        className="relative border border-muted/20 p-4 bg-background transition-shadow duration-300 hover:shadow-[0_0_18px_3px_rgba(0,136,255,0.15)]"
        style={{
          animation: `breathe ${timing.breathe}s ease-in-out infinite, subtle-glow ${timing.glow}s ease-in-out infinite`,
          animationDelay: `${timing.delay}s, ${timing.delay * 0.8}s`,
        }}
      >
        {children}
      </div>
    </div>
  );
}
