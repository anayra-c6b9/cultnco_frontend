// One dot, three ways: it stands out, it leaves a trace, it gets picked.
// The motion is in globals.css. Without it, each drawing shows its final state.
const Y = "var(--color-brand)";
const K = "#0a0a0a";
const W = "#ffffff";

const art = "w-full max-w-72 overflow-visible";

/** One small dot among others grows until you can't miss it. */
export function SeenArt() {
  return (
    <svg viewBox="0 0 240 100" aria-hidden="true" className={art}>
      {[10, 50, 190, 230].map((x) => (
        <circle key={x} cx={x} cy="50" r="10" fill={W} opacity="0.35" />
      ))}
      <circle cx="120" cy="50" r="42" fill={Y} className="seen-signal" />
      <circle cx="120" cy="50" r="42" fill={Y} className="seen-dot" />
    </svg>
  );
}

const slideFrom = (distance: number) =>
  ({ "--from": `${-distance}px` }) as React.CSSProperties;

/** The dot moves on and its outline stays behind. */
export function RememberedArt() {
  return (
    <svg viewBox="0 0 240 100" aria-hidden="true" className={art}>
      {[0, 37, 74, 111].map((distance, i) => (
        <circle
          key={distance}
          cx={46 + distance}
          cy="50"
          r="42"
          fill="none"
          stroke={W}
          strokeWidth="4"
          opacity={0.2 + i * 0.2}
          className="remembered"
          style={slideFrom(distance)}
        />
      ))}
      <circle
        cx="194"
        cy="50"
        r="44"
        fill={Y}
        className="remembered"
        style={slideFrom(148)}
      />
    </svg>
  );
}

/** The ring looks at each dot, then picks the middle one. */
export function ChosenArt() {
  return (
    <svg viewBox="0 0 240 100" aria-hidden="true" className={art}>
      {[26, 120, 214].map((x) => (
        <circle key={x} cx={x} cy="50" r="24" fill={W} />
      ))}
      <circle cx="120" cy="50" r="26" fill={K} className="chosen-dot" />
      <circle
        cx="120"
        cy="50"
        r="38"
        fill="none"
        stroke={K}
        strokeWidth="6"
        className="chosen-ring"
      />
    </svg>
  );
}
