import LogoMark from "../logo-mark";

// Drawings for projects that don't have a picture yet. Each is drawn in a
// 400 x 400 space, and floors and skylines run past it to fill wide cards.

const Y = "#ffdf01";
const K = "#0a0a0a";
const W = "#ffffff";
const FLOOR = "#242424";

function Mark({ x, y, scale, color = K, dot = Y }: {
  x: number;
  y: number;
  scale: number;
  color?: string;
  dot?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} style={{ color }}>
      <LogoMark dot={dot} />
    </g>
  );
}

const Floor = ({ y, color }: { y: number; color: string }) => (
  <rect x="-1000" y={y} width="2400" height="1000" fill={color} />
);

const HEART =
  "M0 6C-9 -4 -20 2 -20 12C-20 23 -8 30 0 38C8 30 20 23 20 12C20 2 9 -4 0 6Z";

function Storefront() {
  return (
    <>
      <circle cx="345" cy="80" r="42" fill={W} />
      <Floor y={336} color={K} />
      <rect x="66" y="130" width="268" height="206" fill={W} stroke={K} strokeWidth="6" />
      <path d="M150 122V96M250 122V96" stroke={K} strokeWidth="6" />
      <rect x="112" y="40" width="176" height="66" rx="8" fill={K} />
      <Mark x={166} y={46} scale={0.24} color={W} />
      {Array.from({ length: 8 }, (_, i) => (
        <path
          key={i}
          d={`M${56 + i * 36} 124h36v44a18 18 0 0 1-36 0z`}
          fill={i % 2 ? W : K}
          stroke={K}
          strokeWidth="5"
        />
      ))}
      <rect x="92" y="210" width="116" height="88" fill={Y} stroke={K} strokeWidth="6" />
      <path d="M92 298L150 210M130 298L188 210" stroke={W} strokeWidth="6" />
      <rect x="92" y="210" width="116" height="88" fill="none" stroke={K} strokeWidth="6" />
      <rect x="236" y="206" width="70" height="130" fill={K} />
      <rect x="248" y="218" width="46" height="56" fill={Y} />
      <circle cx="294" cy="292" r="5" fill={W} />
      <path d="M22 336V286M378 336V286" stroke={K} strokeWidth="6" />
      <circle cx="22" cy="270" r="26" fill={K} />
      <circle cx="378" cy="270" r="26" fill={K} />
    </>
  );
}

function PhoneFeed() {
  return (
    <>
      <circle cx="200" cy="200" r="178" fill={Y} />
      <rect x="112" y="24" width="176" height="352" rx="30" fill={K} />
      <rect x="123" y="36" width="154" height="328" rx="20" fill={W} />
      <rect x="172" y="44" width="56" height="12" rx="6" fill={K} />
      {[0, 1, 2, 3].map((i) => (
        <circle
          key={i}
          cx={146 + i * 36}
          cy="84"
          r="12"
          fill={i === 0 ? K : W}
          stroke={i < 2 ? Y : K}
          strokeWidth="4"
        />
      ))}
      <rect x="123" y="110" width="154" height="150" fill={K} />
      <Mark x={150} y={145} scale={0.36} color={W} />
      <path d={HEART} transform="translate(146 270) scale(.55)" fill={K} />
      <path d="M170 273h20v15h-10l-7 7v-7h-3z" fill={K} />
      <rect x="135" y="308" width="112" height="8" rx="4" fill={K} />
      <rect x="135" y="324" width="76" height="8" rx="4" fill={K} opacity=".3" />
      <path d={HEART} transform="translate(322 96) rotate(12) scale(1.5)" fill={K} />
      <path d={HEART} transform="translate(338 206) rotate(-8) scale(.8)" fill={W} stroke={K} strokeWidth="6" />
      <path d="M22 170h84v52H70l-20 20v-20H22z" fill={K} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={46 + i * 18} cy="196" r="5" fill={W} />
      ))}
    </>
  );
}

function Can({ x, y, w, h, color, children }: {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  children: React.ReactNode;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M10 0H${w - 10}L${w} 18V${h - 14}L${w - 10} ${h}H10L0 ${h - 14}V18Z`} fill={color} />
      <rect x="8" y="-9" width={w - 16} height="9" rx="4" fill="#8a8a8a" />
      {children}
      <rect x={w - 16} y="22" width="7" height={h - 42} rx="3" fill={W} opacity=".55" />
    </g>
  );
}

function Cans() {
  return (
    <>
      <circle cx="200" cy="190" r="150" fill={FLOOR} />
      <Floor y={326} color={FLOOR} />
      <Can x={44} y={142} w={96} h={188} color={W}>
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} y={46 + i * 22} width="96" height={4 + i * 3} fill={K} />
        ))}
      </Can>
      <Can x={260} y={142} w={96} h={188} color={W}>
        <circle cx="48" cy="94" r="34" fill={K} />
        <circle cx="48" cy="94" r="15" fill={Y} />
      </Can>
      <Can x={138} y={78} w={124} h={262} color={Y}>
        <Mark x={20} y={92} scale={0.3} dot={W} />
        <path d="M22 186H102M22 200H80" stroke={K} strokeWidth="6" />
      </Can>
    </>
  );
}

function Megaphone() {
  return (
    <g transform="rotate(-14 200 200)">
      <g fill="none" stroke={K} strokeWidth="13" strokeLinecap="round">
        <path d="M306 138Q340 194 306 250" />
        <path d="M336 108Q388 194 336 280" />
        <path d="M368 78Q436 194 368 310" />
      </g>
      <path d="M94 224L122 330H164L142 218Z" fill={K} />
      <path d="M92 158L262 78V310L92 230Z" fill={W} stroke={K} strokeWidth="7" strokeLinejoin="round" />
      <path d="M92 158L140 135V252L92 230Z" fill={K} />
      <rect x="46" y="160" width="52" height="68" rx="16" fill={K} />
      <ellipse cx="262" cy="194" rx="25" ry="116" fill={K} />
      <ellipse cx="264" cy="194" rx="10" ry="46" fill={Y} />
      <Mark x={158} y={166} scale={0.25} />
    </g>
  );
}

function Camera() {
  return (
    <>
      <path d="M318 168L1400 -220V640L318 236Z" fill={Y} />
      <Floor y={352} color={FLOOR} />
      <path d="M176 262L112 366M176 262V366M176 262L240 366" stroke={W} strokeWidth="11" strokeLinecap="round" />
      {[
        [122, 92, 50],
        [226, 104, 38],
      ].map(([x, y, r]) => (
        <g key={x}>
          <circle cx={x} cy={y} r={r} fill={W} />
          {[0, 72, 144, 216, 288].map((a) => (
            <circle
              key={a}
              cx={x + r * 0.58}
              cy={y}
              r={r * 0.2}
              fill={K}
              transform={`rotate(${a} ${x} ${y})`}
            />
          ))}
          <circle cx={x} cy={y} r={r * 0.14} fill={K} />
        </g>
      ))}
      <rect x="82" y="136" width="188" height="128" rx="16" fill={W} />
      <path d="M270 176L320 156V248L270 228Z" fill={W} />
      <Mark x={112} y={164} scale={0.31} />
      <circle cx="244" cy="160" r="8" fill={Y} />
    </>
  );
}

function Tote() {
  return (
    <>
      <circle cx="200" cy="210" r="172" fill={Y} />
      <path d="M-1000 62H1400" stroke={K} strokeWidth="6" />
      <path d="M148 172V112Q148 62 200 62T252 112V172" fill="none" stroke={K} strokeWidth="12" />
      <path d="M96 156H304L326 366H74Z" fill={K} />
      <path d="M96 156H304L306 176H94Z" fill={W} opacity=".18" />
      <Mark x={124} y={204} scale={0.54} color={W} />
      <path d="M190 40h20v34h-20z" fill={W} stroke={K} strokeWidth="5" />
    </>
  );
}

function Billboard() {
  const towers = Array.from({ length: 40 }, (_, i) => ({
    x: -1000 + i * 60,
    height: 60 + ((i * 47) % 5) * 26,
  }));
  return (
    <>
      <circle cx="70" cy="86" r="50" fill={W} />
      {towers.map(({ x, height }, i) => (
        <g key={x}>
          <rect x={x} y={400 - height} width="52" height="1000" fill={K} />
          {i % 2 === 0 && (
            <path
              d={`M${x + 14} ${418 - height}v10M${x + 36} ${418 - height}v10M${x + 14} ${440 - height}v10`}
              stroke={Y}
              strokeWidth="7"
            />
          )}
        </g>
      ))}
      <path d="M130 230V900M270 230V900" stroke={K} strokeWidth="14" />
      <path d="M130 300L270 370M270 300L130 370" stroke={K} strokeWidth="6" />
      <rect x="28" y="58" width="344" height="180" fill={W} stroke={K} strokeWidth="9" />
      <rect x="28" y="58" width="172" height="180" fill={K} />
      <Mark x={50} y={95} scale={0.46} color={W} />
      <path d="M226 106H342M226 134H342M226 162H300" stroke={K} strokeWidth="12" />
      <rect x="226" y="186" width="70" height="28" rx="14" fill={Y} />
      <path d="M90 58V34h22M200 58V34h22M310 58V34h22" fill="none" stroke={K} strokeWidth="6" />
    </>
  );
}

function Coffee() {
  return (
    <>
      <Floor y={330} color={Y} />
      <g fill="none" stroke={W} strokeWidth="9" strokeLinecap="round">
        <path d="M164 92Q144 70 164 50T164 10" />
        <path d="M202 86Q182 62 202 42T202 -2" />
        <path d="M240 92Q220 70 240 50T240 10" />
      </g>
      <ellipse cx="200" cy="350" rx="116" ry="16" fill={K} />
      <path d="M122 142H278L260 352H140Z" fill={W} />
      <path d="M127 194H273L263 302H137Z" fill={K} />
      <Mark x={157} y={211} scale={0.32} color={W} />
      <rect x="110" y="118" width="180" height="28" rx="10" fill={W} stroke={K} strokeWidth="5" />
      <rect x="128" y="102" width="144" height="18" rx="8" fill={W} />
    </>
  );
}

function Clapper() {
  return (
    <>
      <circle cx="290" cy="126" r="104" fill={Y} />
      <g transform="rotate(-4 200 230)">
        <rect x="62" y="166" width="276" height="180" rx="10" fill={K} />
        <path d="M62 214H338M154 214V270M246 214V270M62 270H338" stroke={W} strokeWidth="4" />
        <path d="M180 286L222 308L180 330Z" fill={Y} />
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M${74 + i * 54} 206l20-36h26l-20 36z`} fill={W} />
        ))}
        <g
          transform="rotate(-20 66 160)"
        >
          <rect x="62" y="116" width="276" height="42" rx="6" fill={K} />
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M${94 + i * 54} 154l-20-34h26l20 34z`} fill={W} />
          ))}
        </g>
        <circle cx="76" cy="150" r="9" fill={Y} />
      </g>
    </>
  );
}

function Stationery() {
  return (
    <>
      <g transform="rotate(-10 200 200)">
        <rect x="52" y="22" width="190" height="262" fill={W} />
        <Mark x={74} y={44} scale={0.2} />
        <path d="M74 122H218M74 142H218M74 162H218M74 182H172" stroke={K} strokeWidth="5" opacity=".25" />
        <circle cx="206" cy="250" r="15" fill={Y} />
      </g>
      <g transform="rotate(7 270 270)">
        <rect x="150" y="196" width="222" height="142" fill={Y} />
        <path d="M150 196L261 284L372 196" fill="none" stroke={K} strokeWidth="5" />
        <circle cx="261" cy="276" r="18" fill={K} />
      </g>
      <g transform="rotate(-6 120 320)">
        <rect x="36" y="284" width="142" height="84" fill={W} stroke={K} strokeWidth="6" />
        <Mark x={76} y={306} scale={0.2} />
      </g>
      <g transform="rotate(38 330 100)">
        <rect x="318" y="20" width="24" height="132" fill={W} />
        <path d="M318 152H342L330 182Z" fill={Y} />
        <rect x="318" y="8" width="24" height="18" fill={Y} />
      </g>
    </>
  );
}

const SCENES = [
  { Scene: Storefront, background: Y, ink: K },
  { Scene: PhoneFeed, background: W, ink: K },
  { Scene: Cans, background: K, ink: W },
  { Scene: Megaphone, background: Y, ink: K },
  { Scene: Camera, background: K, ink: W },
  { Scene: Tote, background: W, ink: K },
  { Scene: Billboard, background: Y, ink: K },
  { Scene: Coffee, background: K, ink: W },
  { Scene: Clapper, background: W, ink: K },
  { Scene: Stationery, background: K, ink: W },
];

/** The card and text colors that go with a drawing. */
export function workColors(index: number) {
  const { background, ink } = SCENES[index % SCENES.length];
  return { background, color: ink };
}

/** Fills its parent. Put it in a box with overflow-hidden and workColors(). */
export default function WorkArt({ index }: { index: number }) {
  const { Scene } = SCENES[index % SCENES.length];
  return (
    <svg
      viewBox="0 0 400 400"
      aria-hidden="true"
      className="size-full overflow-visible transition-transform duration-700 ease-out group-hover:scale-107"
    >
      <Scene />
    </svg>
  );
}
