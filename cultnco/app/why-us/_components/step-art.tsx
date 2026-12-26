// One small drawing per step. "Ink" follows the theme, yellow stays yellow.
const Y = "var(--color-brand)";
const INK = "currentColor";
const PAPER = "var(--background)";

const Listen = () => (
  <>
    <path d="M20 20H160V104H84L56 132V104H20Z" fill={INK} />
    {[56, 90, 124].map((x) => (
      <circle key={x} cx={x} cy="62" r="9" fill={PAPER} />
    ))}
    <path d="M128 84H224V146H200V168L178 146H128Z" fill={Y} />
    <path d="M146 106H206M146 124H184" stroke="#0a0a0a" strokeWidth="8" />
  </>
);

const Research = () => (
  <>
    <rect x="22" y="14" width="130" height="152" fill={INK} />
    <rect x="38" y="30" width="98" height="46" fill={PAPER} />
    <path d="M38 94H136M38 114H110M38 134H124" stroke={PAPER} strokeWidth="8" />
    <path d="M176 124L216 164" stroke={INK} strokeWidth="18" strokeLinecap="round" />
    <circle cx="150" cy="96" r="42" fill={Y} stroke={INK} strokeWidth="10" />
    <path d="M128 92Q134 74 152 74" stroke="#ffffff" strokeWidth="8" fill="none" strokeLinecap="round" />
  </>
);

const Show = () => (
  <>
    <path d="M120 8V28M76 130L54 172M164 130L186 172" stroke={INK} strokeWidth="9" strokeLinecap="round" />
    <rect x="28" y="24" width="184" height="112" rx="6" fill={INK} />
    <path d="M52 110L88 66L112 92L132 74L160 110Z" fill={PAPER} />
    <circle cx="140" cy="52" r="11" fill={PAPER} />
    <path d="M166 76L212 122L190 124L202 150L188 156L177 130L162 146Z" fill={Y} stroke="#0a0a0a" strokeWidth="5" strokeLinejoin="round" />
  </>
);

const Strategy = () => (
  <>
    <rect x="14" y="16" width="212" height="148" rx="14" fill={INK} />
    <path d="M40 42L62 64M62 42L40 64M182 112L204 134M204 112L182 134" stroke={PAPER} strokeWidth="9" strokeLinecap="round" />
    <circle cx="188" cy="54" r="14" fill="none" stroke={PAPER} strokeWidth="9" />
    <path d="M66 126C104 126 84 58 140 56" fill="none" stroke={Y} strokeWidth="9" strokeDasharray="16 10" />
    <path d="M132 38L158 55L133 73Z" fill={Y} />
    <circle cx="50" cy="126" r="15" fill={Y} />
  </>
);

const Base = () => (
  <>
    {[
      [18, 122],
      [90, 122],
      [162, 122],
      [54, 74],
    ].map(([x, y]) => (
      <rect key={x} x={x} y={y} width="64" height="40" rx="4" fill={INK} />
    ))}
    <g className="transition-transform duration-500 group-hover:translate-y-3">
      <rect x="126" y="60" width="64" height="40" rx="4" fill={Y} />
    </g>
    <path d="M158 8V50" stroke={INK} strokeWidth="7" />
  </>
);

const Review = () => (
  <>
    <rect x="14" y="16" width="212" height="148" rx="12" fill={INK} />
    {[34, 52, 70].map((x) => (
      <circle key={x} cx={x} cy="34" r="6" fill={PAPER} />
    ))}
    <path d="M44 104Q120 34 196 104Q120 174 44 104Z" fill={PAPER} />
    <circle cx="120" cy="104" r="28" fill={Y} />
    <circle cx="120" cy="104" r="12" fill="#0a0a0a" />
  </>
);

const Refine = () => (
  <>
    {[
      [38, 160],
      [90, 78],
      [142, 126],
    ].map(([y, x], i) => (
      <g key={y}>
        <path d={`M20 ${y}H220`} stroke={INK} strokeWidth="12" strokeLinecap="round" />
        <circle
          cx={x}
          cy={y}
          r="20"
          fill={i === 1 ? Y : INK}
          stroke={PAPER}
          strokeWidth="7"
        />
      </g>
    ))}
  </>
);

const Live = () => (
  <>
    <rect x="24" y="42" width="192" height="96" rx="48" fill={INK} />
    <circle cx="168" cy="90" r="37" fill={Y} />
    <path d="M58 90L74 106L104 74" fill="none" stroke={PAPER} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
  </>
);

const Grow = () => (
  <>
    {[
      [38, 126, 13],
      [92, 98, 18],
      [152, 66, 24],
    ].map(([x, y, r]) => (
      <g key={x}>
        <path d={`M${x} 172V${y}`} stroke={INK} strokeWidth="8" />
        <path d={`M${x} 154Q${x + 20} 152 ${x + 24} 134Q${x + 2} 134 ${x} 154Z`} fill={INK} />
        <circle cx={x} cy={y} r={r} fill={INK} />
      </g>
    ))}
    <path d="M206 172V34" stroke={INK} strokeWidth="8" />
    <circle cx="206" cy="36" r="30" fill={Y} />
    <path d="M14 172H232" stroke={INK} strokeWidth="8" strokeLinecap="round" />
  </>
);

const ART = [Listen, Research, Show, Strategy, Base, Review, Refine, Live, Grow];

export default function StepArt({ index }: { index: number }) {
  const Drawing = ART[index];
  return (
    <svg viewBox="0 0 240 180" aria-hidden="true" className="w-full">
      <Drawing />
    </svg>
  );
}
