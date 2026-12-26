import LogoMark from "@/app/_components/logo-mark";

// Drawings for the service cards. They use the card's text color, plus
// --accent for the dot. "group-hover" parts move when the card is hovered.

const accent = "var(--accent)";
const move = "transition-transform duration-500 ease-out";
const spin = `${move} origin-center [transform-box:fill-box]`;

/** The logo on its construction lines. */
export function BrandingArt() {
  return (
    <svg viewBox="-150 -14 582 262" className="size-full" aria-hidden="true">
      <g stroke="currentColor" strokeOpacity="0.35" fill="none">
        <path d="M-150 17H432M-150 117.5H432M-150 218H432M8 -14V248M212 -14V248M266 -14V248" />
        <circle cx="110" cy="117.5" r="101" />
        <circle
          cx="239"
          cy="190"
          r="44"
          strokeDasharray="5 5"
          className={`${spin} group-hover:rotate-90`}
        />
        <path d="M8 218L212 17M8 17L212 218" />
      </g>
      <LogoMark dot={accent} />
      <g fill="currentColor">
        {[
          [8, 17],
          [212, 17],
          [8, 218],
          [212, 218],
        ].map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x - 4} y={y - 4} width="8" height="8" />
        ))}
      </g>
    </svg>
  );
}

/** An old square logo turning into the new one. */
export function RebrandArt() {
  return (
    <svg viewBox="0 0 320 200" className="size-full" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="3">
        <rect
          x="14"
          y="68"
          width="62"
          height="62"
          strokeDasharray="6 6"
          className={`${spin} group-hover:-rotate-12`}
        />
        <rect
          x="106"
          y="68"
          width="62"
          height="62"
          rx="20"
          className={`${spin} group-hover:rotate-45`}
        />
      </g>
      <g
        className={`${spin} group-hover:scale-110`}
      >
        <g transform="translate(196 53) scale(.4)">
          <LogoMark dot={accent} />
        </g>
      </g>
    </svg>
  );
}

const HEART =
  "M0 6C-9 -4 -20 2 -20 12C-20 23 -8 30 0 38C8 30 20 23 20 12C20 2 9 -4 0 6Z";

/** A post with likes floating up from it. */
export function SocialArt() {
  return (
    <svg viewBox="0 0 320 240" className="size-full" aria-hidden="true">
      <g transform="rotate(-5 160 120)">
        <rect
          x="84"
          y="14"
          width="152"
          height="206"
          rx="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
        <circle cx="106" cy="37" r="9" fill="currentColor" />
        <rect x="122" y="33" width="52" height="8" rx="4" fill="currentColor" />
        <rect x="84" y="56" width="152" height="112" fill="currentColor" />
        <g
          transform="translate(119 71) scale(.3)"
          className="text-(--card)"
        >
          <LogoMark dot={accent} />
        </g>
        <path
          d="M101 184h18v14h-9l-7 7v-7h-2zM132 184l22 10-22 10 4-10z"
          fill="currentColor"
        />
      </g>
      <path
        d={HEART}
        transform="translate(252 60)"
        fill={accent}
        stroke="currentColor"
        strokeWidth="3"
        className="transition-[translate] duration-700 ease-out group-hover:-translate-y-6"
      />
      <path
        d={HEART}
        transform="translate(62 128) scale(.7)"
        fill="currentColor"
        className="transition-[translate] duration-1000 ease-out group-hover:-translate-y-8"
      />
      <circle
        cx="276"
        cy="138"
        r="11"
        fill="currentColor"
        className="transition-[translate] duration-500 ease-out group-hover:-translate-y-5"
      />
    </svg>
  );
}

/** Bars climbing, with the dot leading the way up. */
export function MarketingArt() {
  const bars = [26, 38, 34, 58, 72, 96, 128, 170];
  return (
    <svg viewBox="0 0 600 250" className="size-full" aria-hidden="true">
      {bars.map((height, i) => (
        <rect
          key={i}
          x={20 + i * 70}
          y={232 - height}
          width="46"
          height={height}
          rx="6"
          fill="currentColor"
          fillOpacity={0.12 + i * 0.1}
          style={{ transitionDelay: `${i * 40}ms` }}
          className="origin-bottom transition-transform duration-500 ease-out [transform-box:fill-box] group-hover:scale-y-110"
        />
      ))}
      <path
        d="M20 196C150 190 190 176 262 150S420 96 545 28"
        fill="none"
        stroke={accent}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle
        cx="545"
        cy="28"
        r="17"
        fill={accent}
        className={`${spin} group-hover:scale-125`}
      />
    </svg>
  );
}

/** A camera viewfinder over a film strip. */
export function MediaArt() {
  return (
    <svg viewBox="0 0 600 250" className="size-full" aria-hidden="true">
      <path
        d="M130 52V22H172M428 22H470V52M470 142V172H428M172 172H130V142"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
      />
      <circle
        cx="300"
        cy="97"
        r="46"
        fill="currentColor"
        className={`${spin} group-hover:scale-115`}
      />
      <path d="M286 73L326 97L286 121Z" className="fill-(--card)" />
      <circle cx="160" cy="48" r="9" fill={accent} className="rec" />
      <g className="transition-[translate] duration-1000 ease-out group-hover:-translate-x-14">
        {Array.from({ length: 13 }, (_, i) => (
          <g key={i} transform={`translate(${-20 + i * 56} 196)`}>
            <rect
              width="50"
              height="42"
              rx="4"
              fill={i === 6 ? accent : "currentColor"}
              fillOpacity={i === 6 ? 1 : 0.15 + (i % 3) * 0.2}
            />
          </g>
        ))}
      </g>
      <path d="M300 188V246" stroke="currentColor" strokeWidth="3" />
    </svg>
  );
}

/** A poster and business cards with print marks. */
export function PrintArt() {
  return (
    <svg viewBox="0 0 320 240" className="size-full" aria-hidden="true">
      <g
        className={`${spin} group-hover:-rotate-3`}
      >
        <rect x="52" y="18" width="136" height="194" fill="currentColor" />
        {Array.from({ length: 63 }, (_, i) => {
          const column = i % 7;
          const row = Math.floor(i / 7);
          return (
            <circle
              key={i}
              cx={68 + column * 17.3}
              cy={34 + row * 17.3}
              r={1.2 + row * 0.8}
              className="fill-(--card)"
            />
          );
        })}
      </g>
      <g
        className={`${move} group-hover:translate-x-2 group-hover:-translate-y-2`}
      >
        <g transform="rotate(12 220 150)">
          <rect
            x="158"
            y="112"
            width="128"
            height="76"
            rx="5"
            stroke="currentColor"
            strokeWidth="3"
            className="fill-(--card)"
          />
          <g transform="translate(192 127) scale(.21)">
            <LogoMark dot={accent} />
          </g>
        </g>
      </g>
      <g stroke="currentColor" strokeWidth="2" fill="none">
        <path d="M24 18h16M52 -2v12M24 212h16M52 220v14M188 220v14M274 26h24M286 14v24" />
        <circle cx="286" cy="26" r="7" />
      </g>
    </svg>
  );
}
