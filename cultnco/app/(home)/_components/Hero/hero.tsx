import Link from "next/link";
import HoppingTitle from "./hopping-title";

// Rings with a gap, like the C in the logo, turning at different speeds.
const RINGS = Array.from({ length: 9 }, (_, i) => ({
  radius: 24 + i * 22,
  speed: `${(i % 2 ? -1 : 1) * (38 + i * 9)}s`,
}));

export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-end gap-10 overflow-hidden px-4 pt-24 pb-10 md:px-8 md:pb-14">
      <svg
        viewBox="-100 -100 430 435"
        aria-hidden="true"
        className="absolute -top-[12vw] -right-[22vw] w-[95vw] text-foreground/20 md:-top-[16vw] md:-right-[10vw] md:w-[62vw]"
      >
        {RINGS.map(({ radius, speed }) => (
          <circle
            key={radius}
            cx="115"
            cy="117.5"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            pathLength="100"
            strokeDasharray="78 22"
            className="orbit"
            style={
              {
                "--speed": speed.replace("-", ""),
                animationDirection: speed.startsWith("-") ? "reverse" : "normal",
              } as React.CSSProperties
            }
          />
        ))}
      </svg>

      <HoppingTitle />

      <div className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <p className="font-display text-2xl font-bold tracking-tight md:text-3xl">
            Your Trend, Our Rituals
          </p>
          <p className="mt-3 text-lg leading-relaxed text-foreground/80 md:text-xl md:leading-relaxed">
            Cultnco. is a branding and social media marketing agency that turns
            customers into communities through strategy, content and brand
            rituals.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/contacts"
            className="rounded-full bg-brand px-7 py-4 font-semibold text-black transition-transform hover:scale-105"
          >
            Work with us
          </Link>
          <Link
            href="#our-works"
            className="rounded-full border border-foreground/30 bg-background px-7 py-4 font-semibold transition-colors hover:border-foreground"
          >
            See our works
          </Link>
        </div>
      </div>
    </section>
  );
}
