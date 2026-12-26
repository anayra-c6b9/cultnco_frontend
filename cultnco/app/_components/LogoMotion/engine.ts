// Draws the moving "C." for the first-visit intro.
// A timeline is a list of beats. Each beat gets p, going from 0 to 1.

// The "C" from logo_black.svg. The mark is drawn in a 282 x 225 space.
export const C_PATH =
  "M194.04 51.14L165.10 77.86C150.65 63.81 136.83 55.16 115.97 55.16C79.61 55.16 53.90 81.42 53.90 117.62C53.90 152.99 79.60 179.78 115.35 179.78C137.08 179.78 150.09 171.36 165.09 156.75L194.06 183.44C189.97 187.68 185.99 192.08 181.45 195.86C162.95 211.28 138.25 218.01 114.51 218.01C55.86 218.01 8.18 178.17 8.18 117.51C8.18 56.81 55.64 16.90 114.40 16.90C147.29 16.90 171.32 27.64 194.04 51.14Z";
export const DOT = { x: 239, y: 190, r: 27 };
const WIDTH = 282;
const HEIGHT = 225;
const YELLOW = "#ffdf01";

const MIDDLE = { x: 115, y: 117.5, r: 78 }; // centre line of the C

type Stage = {
  ctx: CanvasRenderingContext2D;
  color: string;
  shape: Path2D;
  cover: (x: number, y: number, size: number) => number;
  // Edges of the canvas, measured in logo units
  left: number;
  right: number;
  top: number;
  bottom: number;
};
type Beat = (stage: Stage, p: number) => void;
export type Timeline = [beat: Beat, seconds: number][];

// ---------- helpers ----------

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const part = (p: number, from: number, to: number) =>
  clamp((p - from) / (to - from));
const easeIn = (t: number) => t * t * t;
const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
const spring = (t: number) =>
  t >= 1 ? 1 : 1 - Math.exp(-6 * t) * Math.cos(t * 14);

/** Out, hold, then snap back with a wobble. */
const outAndBack = (p: number) =>
  p < 0.5 ? easeInOut(part(p, 0, 0.42)) : 1 - spring(part(p, 0.52, 1));

function random(a: number, b: number, c = 0) {
  const n = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453;
  return n - Math.floor(n);
}

/** stretch > 1 makes the dot long in the direction of angle. */
function drawDot(
  { ctx }: Stage,
  x: number,
  y: number,
  { r = DOT.r, stretch = 1, angle = 0, color = YELLOW } = {},
) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, r * stretch, r / stretch, angle, 0, Math.PI * 2);
  ctx.fill();
}

function drawLetter({ ctx, color, shape }: Stage) {
  ctx.fillStyle = color;
  ctx.fill(shape);
}

// ---------- beats ----------

const BRUSH_START = -0.6;
const BRUSH_LENGTH = Math.PI * 2 - 1.2;
function brushPoint(t: number) {
  const angle = BRUSH_START - BRUSH_LENGTH * t;
  return {
    angle,
    x: MIDDLE.x + Math.cos(angle) * MIDDLE.r,
    y: MIDDLE.y + Math.sin(angle) * MIDDLE.r,
  };
}

/** The dot paints the C like a brush, then hops into its place. */
const paint: Beat = (stage, p) => {
  const { ctx, color, shape } = stage;
  const painting = part(p, 0, 0.68);
  const hop = part(p, 0.68, 1);
  const { angle, x, y } = brushPoint(easeInOut(painting));
  ctx.save();
  ctx.clip(shape);
  ctx.strokeStyle = color;
  ctx.lineWidth = 90;
  ctx.beginPath();
  ctx.arc(MIDDLE.x, MIDDLE.y, MIDDLE.r, BRUSH_START, angle, true);
  ctx.stroke();
  ctx.restore();
  if (hop > 0) {
    const height = Math.sin(hop * Math.PI) * 60;
    drawDot(stage, mix(x, DOT.x, hop), mix(y, DOT.y, hop) - height);
    return;
  }
  const speed = Math.sin(painting * Math.PI);
  drawDot(stage, x, y, {
    stretch: 1 + speed * 0.3,
    angle: angle + Math.PI / 2,
  });
};

/** The dot dives into the C, and outlines fly out of it past the viewer. */
const tunnel: Beat = (stage, p) => {
  const { ctx, color, shape } = stage;
  const amount = Math.sin(p * Math.PI);
  const travel = easeInOut(p) * 4;
  ctx.save();
  ctx.translate(MIDDLE.x, MIDDLE.y);
  for (let i = -5; i < 9; i++) {
    const zoom = 1.55 ** (i + (travel % 1));
    ctx.save();
    ctx.rotate((i + (travel % 1)) * 0.22 * amount);
    ctx.scale(zoom, zoom);
    ctx.translate(-MIDDLE.x, -MIDDLE.y);
    ctx.globalAlpha = amount;
    ctx.lineWidth = 3;
    ctx.strokeStyle = (i - Math.floor(travel)) % 2 === 0 ? color : YELLOW;
    ctx.stroke(shape);
    ctx.restore();
  }
  ctx.restore();
  ctx.globalAlpha = clamp(1 - amount * 1.6);
  drawLetter(stage);
  ctx.globalAlpha = 1;
  const dive = easeInOut(clamp(amount * 1.4));
  drawDot(stage, mix(DOT.x, MIDDLE.x, dive), mix(DOT.y, MIDDLE.y, dive), {
    r: DOT.r * (1 - dive * 0.5),
  });
};

/** Zooms out to a wall of logos that spin in a wave, then dives back in. */
const wall: Beat = (stage, p) => {
  const { ctx, color, shape } = stage;
  const zoom = mix(1, 0.2, outAndBack(p));
  const across = Math.ceil((stage.right - stage.left) / zoom / 2 / 300);
  const down = Math.ceil((stage.bottom - stage.top) / zoom / 2 / 250);
  ctx.save();
  ctx.translate(141, 112);
  ctx.scale(zoom, zoom);
  for (let row = -down; row <= down; row++)
    for (let column = -across; column <= across; column++) {
      const delay = Math.min(0.3, Math.hypot(row, column) * 0.045);
      const spin = easeInOut(part(p, 0.12 + delay, 0.55 + delay));
      const swap = (row + column) % 2 !== 0;
      ctx.save();
      ctx.translate(column * 300, row * 250);
      ctx.rotate(spin * Math.PI * 2 * (swap ? -1 : 1));
      ctx.translate(-141, -112);
      ctx.fillStyle = swap ? YELLOW : color;
      ctx.fill(shape);
      drawDot(stage, DOT.x, DOT.y, { color: swap ? color : YELLOW });
      ctx.restore();
    }
  ctx.restore();
};

/** The logo turns to dust and blows away while the black fades to the site. */
const vanish: Beat = (stage, p) => {
  const { ctx, color, cover, left, right, top, bottom } = stage;
  ctx.globalCompositeOperation = "destination-out";
  ctx.globalAlpha = easeInOut(part(p, 0.25, 1));
  ctx.fillRect(left, top, right - left, bottom - top);
  ctx.globalCompositeOperation = "source-over";
  const size = 5;
  for (let y = 0; y < HEIGHT; y += size)
    for (let x = 0; x < WIDTH; x += size) {
      const inDot =
        Math.hypot(x + size / 2 - DOT.x, y + size / 2 - DOT.y) < DOT.r;
      if (!inDot && cover(x, y, size) < 0.5) continue;
      // The left side goes first, like wind passing over it.
      const delay = (x / WIDTH) * 0.35 + random(x, y) * 0.15;
      const t = part(p, delay, delay + 0.5);
      if (t === 1) continue;
      const gust = easeIn(t) * 0.4 + t * 0.6;
      const grain = (size + 0.3) * (1 - t * 0.7);
      ctx.globalAlpha = 1 - t;
      ctx.fillStyle = inDot ? YELLOW : color;
      ctx.fillRect(
        x + gust * (60 + random(y, x) * 160),
        y - gust * (random(x, y, 1) * 130 - 25),
        grain,
        grain,
      );
    }
  ctx.globalAlpha = 1;
};

// ---------- timeline ----------

/** Played once, on a first visit. Adds up to 3 seconds. */
export const INTRO: Timeline = [
  [paint, 0.9],
  [tunnel, 0.75],
  [wall, 0.75],
  [vanish, 0.6],
];
export const VANISH_SECONDS = 0.6;

export const lengthOf = (timeline: Timeline) =>
  timeline.reduce((total, [, seconds]) => total + seconds, 0);

// ---------- drawing ----------

function picture(draw: (ctx: CanvasRenderingContext2D) => void, detail: number) {
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH * detail;
  canvas.height = HEIGHT * detail;
  const ctx = canvas.getContext("2d", { willReadFrequently: detail === 1 })!;
  ctx.scale(detail, detail);
  draw(ctx);
  return canvas;
}

/** Measures the C once, so beats can quickly ask how full a square is. */
function measure(shape: Path2D): Stage["cover"] {
  const canvas = picture((ctx) => ctx.fill(shape), 1);
  const { data } = canvas.getContext("2d")!.getImageData(0, 0, WIDTH, HEIGHT);
  const row = WIDTH + 1;
  const sums = new Float64Array(row * (HEIGHT + 1));
  for (let y = 0; y < HEIGHT; y++)
    for (let x = 0; x < WIDTH; x++)
      sums[(y + 1) * row + x + 1] =
        data[(y * WIDTH + x) * 4 + 3] / 255 +
        sums[y * row + x + 1] +
        sums[(y + 1) * row + x] -
        sums[y * row + x];
  return (x, y, size) => {
    const right = Math.min(WIDTH, x + size);
    const bottom = Math.min(HEIGHT, y + size);
    const total =
      sums[bottom * row + right] -
      sums[y * row + right] -
      sums[bottom * row + x] +
      sums[y * row + x];
    return total / (size * size);
  };
}

/**
 * Returns a function that draws one moment of a timeline.
 * size: how much of the canvas the logo fills, from 0 to 1.
 */
export function createPlayer(
  canvas: HTMLCanvasElement,
  timeline: Timeline,
  { size, background }: { size: number; background?: string },
) {
  const ctx = canvas.getContext("2d")!;
  const shape = new Path2D(C_PATH);
  const cover = measure(shape);

  return (seconds: number, color: string) => {
    const density = Math.min(2, devicePixelRatio);
    const width = Math.round(canvas.clientWidth * density);
    const height = Math.round(canvas.clientHeight * density);
    if (!width || !height) return;
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    const scale = Math.min((width * size) / WIDTH, (height * size) / HEIGHT);
    const left = WIDTH / 2 - width / 2 / scale;
    const top = HEIGHT / 2 - height / 2 / scale;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, width, height);
    if (background) {
      ctx.fillStyle = background;
      ctx.fillRect(0, 0, width, height);
    }
    ctx.setTransform(scale, 0, 0, scale, -left * scale, -top * scale);

    let time = seconds;
    let index = 0;
    while (index < timeline.length - 1 && time >= timeline[index][1]) {
      time -= timeline[index][1];
      index++;
    }
    const [beat, duration] = timeline[index];
    beat(
      {
        ctx,
        color,
        shape,
        cover,
        left,
        top,
        right: left + width / scale,
        bottom: top + height / scale,
      },
      clamp(time / duration),
    );
  };
}
