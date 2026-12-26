import LogoMark from "@/app/_components/logo-mark";

const Y = "#ffdf01";
const K = "#0a0a0a";
const W = "#ffffff";

const art = "h-72 w-full overflow-visible md:h-96";

/** A laptop with a Kyoto torii gate on its screen. */
export function LaptopArt() {
  return (
    <svg viewBox="0 0 400 300" aria-hidden="true" className={art}>
      <rect x="62" y="18" width="276" height="196" rx="16" fill={K} />
      <rect x="76" y="32" width="248" height="168" rx="5" fill={W} />
      <circle
        cx="200"
        cy="112"
        r="56"
        fill={Y}
        className="transition-transform duration-700 ease-out group-hover:-translate-y-4"
      />
      <path d="M116 66Q200 84 284 66L280 88Q200 100 120 88Z" fill={K} />
      <path d="M136 112H264V124H136Z" fill={K} />
      <path d="M192 92H208V114H192Z" fill={K} />
      <path d="M150 92H166L162 200H146ZM234 92H250L254 200H238Z" fill={K} />
      <path d="M26 214H374L358 246Q354 252 346 252H54Q46 252 42 246Z" fill={K} />
      <path d="M164 214H236L230 226H170Z" fill={Y} />
      <g
        fill="none"
        stroke={K}
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M30 88L6 114L30 140"
          className="transition-transform duration-500 group-hover:-translate-x-2"
        />
        <path
          d="M370 88L394 114L370 140"
          className="transition-transform duration-500 group-hover:translate-x-2"
        />
      </g>
    </svg>
  );
}

/** A drawing board with a pen curve, a video and a like. */
export function StudioArt() {
  return (
    <svg viewBox="0 0 400 300" aria-hidden="true" className={art}>
      <rect x="52" y="44" width="232" height="208" fill={W} />
      <path d="M80 214C96 84 214 214 252 82" fill="none" stroke={K} strokeWidth="9" />
      <path d="M80 214L98 112M252 82L206 178" stroke={K} strokeWidth="3" />
      <circle cx="98" cy="112" r="7" fill={K} />
      <circle cx="206" cy="178" r="7" fill={K} />
      <rect x="69" y="203" width="22" height="22" fill={Y} stroke={K} strokeWidth="5" />
      <rect x="241" y="71" width="22" height="22" fill={Y} stroke={K} strokeWidth="5" />
      <g className="transition-transform duration-500 ease-out group-hover:-translate-y-3">
        <rect x="222" y="152" width="154" height="112" rx="18" fill={Y} />
        <path d="M282 180L326 208L282 236Z" fill={K} />
      </g>
      <g className="transition-transform duration-500 ease-out group-hover:translate-y-3">
        <circle cx="330" cy="72" r="46" fill={W} />
        <path
          d="M330 62C318 48 303 57 303 71C303 86 319 95 330 105C341 95 357 86 357 71C357 57 342 48 330 62Z"
          fill={K}
        />
      </g>
      <g transform="rotate(35 40 90)">
        <rect x="26" y="8" width="28" height="136" fill={Y} />
        <path d="M26 144H54L40 178Z" fill={W} />
        <path d="M34 164H46L40 178Z" fill={K} />
        <rect x="26" y="-8" width="28" height="18" fill={W} />
      </g>
    </svg>
  );
}

/** The logo in its two halves: the C and the dot. */
export function LogoHalves() {
  return (
    <svg
      viewBox="0 0 282 225"
      aria-hidden="true"
      className="w-full overflow-visible"
    >
      <LogoMark />
    </svg>
  );
}

// From a corner shop to a big company: center x and radius of each dot.
const SIZES = [
  [8, 8],
  [44, 16],
  [106, 30],
  [208, 56],
  [388, 108],
  [712, 200],
];

/** Businesses of every size, all standing on the same line. */
export function SizesArt() {
  return (
    <svg
      viewBox="0 0 912 400"
      aria-hidden="true"
      className="w-full overflow-visible"
    >
      {SIZES.map(([x, r], i) => (
        <circle
          key={x}
          cx={x}
          cy={400 - r}
          r={r}
          fill={i === 2 ? "var(--color-brand)" : "currentColor"}
        />
      ))}
    </svg>
  );
}
