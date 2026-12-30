"use client";

import { useEffect, useRef } from "react";
import { onceInView } from "./once-in-view";

const GROUND = 400;

type Disk = { x: number; r: number };

// From a corner shop to a big company, all standing on the same line.
const DISKS: Disk[] = [
  { x: 8, r: 8 },
  { x: 44, r: 16 },
  { x: 106, r: 30 },
  { x: 208, r: 56 },
  { x: 388, r: 108 },
  { x: 712, r: 200 },
];
const HOME = DISKS[2];
const LARGEST = DISKS[DISKS.length - 1];

// Each move rests on a disk for a moment, then jumps to the next one.
// Five moves of one second: 5 seconds from the smallest to the largest.
const MOVES = [
  ...DISKS.slice(1).map((to, i) => ({
    from: DISKS[i],
    to,
    height: 40 + to.r / 2,
    rest: 250,
    jump: 750,
  })),
  { from: LARGEST, to: HOME, height: 240, rest: 400, jump: 1000 },
];
const DURATION = MOVES.reduce((sum, { rest, jump }) => sum + rest + jump, 0);

const FRAMES_PER_JUMP = 30;

const mix = (from: number, to: number, t: number) => from + (to - from) * t;

/** Fits the yellow disk to a place, a size and a height above the ground. */
const fit = (x: number, r: number, height: number) =>
  `translate(${x - HOME.x}px, ${-height}px) scale(${r / HOME.r})`;

function keyframes() {
  let start = 0;
  return MOVES.flatMap(({ from, to, height, rest, jump }) => {
    const frames = [
      { offset: start / DURATION, transform: fit(from.x, from.r, 0) },
    ];
    for (let i = 0; i <= FRAMES_PER_JUMP; i++) {
      const t = i / FRAMES_PER_JUMP;
      frames.push({
        offset: Math.min((start + rest + jump * t) / DURATION, 1),
        transform: fit(
          mix(from.x, to.x, t),
          mix(from.r, to.r, t),
          height * 4 * t * (1 - t),
        ),
      });
    }
    start += rest + jump;
    return frames;
  });
}

/**
 * Businesses of every size. The first time it is on screen, the yellow disk
 * jumps from the smallest to the largest, growing to fill each one, then goes
 * home to the third. It plays once per visit to the page.
 */
export default function SizesArt() {
  const svgRef = useRef<SVGSVGElement>(null);
  const yellowRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const yellow = yellowRef.current;
    if (!svg || !yellow) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Paused on its first frame, so it waits on the smallest disk.
    const hop = yellow.animate(keyframes(), DURATION);
    hop.pause();

    // Half of the drawing has to be above the bottom quarter of the screen.
    const stop = onceInView(svg, () => hop.play(), {
      threshold: 0.5,
      rootMargin: "0px 0px -25% 0px",
    });
    return () => {
      stop();
      hop.cancel();
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 912 ${GROUND}`}
      aria-hidden="true"
      className="w-full overflow-visible"
    >
      {DISKS.map(({ x, r }) => (
        <circle key={x} cx={x} cy={GROUND - r} r={r} fill="currentColor" />
      ))}
      {/* The thin stroke hides the edge of the disk underneath */}
      <circle
        ref={yellowRef}
        cx={HOME.x}
        cy={GROUND - HOME.r}
        r={HOME.r}
        fill="var(--color-brand)"
        stroke="var(--color-brand)"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
        className="origin-bottom [transform-box:fill-box]"
      />
    </svg>
  );
}
