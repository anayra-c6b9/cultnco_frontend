"use client";

import { useEffect, useRef, useState } from "react";
import { IDEAS } from "./ideas";

const COLUMNS = 6;
const ROWS = 8;
const BRUSH = 64; // width of a scratch, in pixels
const ENOUGH = 0.5; // how much to scratch before the rest clears by itself

// Your yellow dot is the coin.
const COIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='44' height='44'%3E%3Ccircle cx='22' cy='22' r='19' fill='%23ffdf01' stroke='%230a0a0a' stroke-width='3'/%3E%3C/svg%3E") 22 22, pointer`;

export default function ScratchCard() {
  const [card, setCard] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const revealButton = useRef<HTMLButtonElement>(null);
  const anotherButton = useRef<HTMLButtonElement>(null);
  const idea = IDEAS[card % IDEAS.length];

  // Each button hides itself, so keyboard users are moved to the other one.
  function moveFocus(button: React.RefObject<HTMLButtonElement | null>) {
    requestAnimationFrame(() => button.current?.focus({ preventScroll: true }));
  }

  function reveal() {
    setRevealed(true);
    moveFocus(anotherButton);
  }

  function another() {
    setCard(card + 1);
    setRevealed(false);
    moveFocus(revealButton);
  }

  return (
    <div className="mx-auto w-full max-w-md lg:max-w-sm">
      <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] border-4 border-foreground bg-brand text-black select-none">
        <div aria-live="polite" className="h-full">
          {/* inert: nothing under the cover can be read or pressed early */}
          <div
            inert={!revealed}
            className="flex h-full flex-col items-center justify-between p-7 text-center"
          >
            <p className="font-semibold">A free idea for your brand</p>
            <div>
              <p className="font-display text-4xl leading-none font-extrabold tracking-tight text-balance">
                {idea.title}
              </p>
              <p className="mt-5 text-lg leading-relaxed text-balance">
                {idea.text}
              </p>
            </div>
            <button
              ref={anotherButton}
              type="button"
              onClick={another}
              className="cursor-pointer rounded-full bg-black px-6 py-3 font-semibold text-white transition-transform hover:scale-105"
            >
              Give me another one
            </button>
          </div>
        </div>
        <Cover
          key={card}
          revealed={revealed}
          onReveal={() => setRevealed(true)}
        />
      </div>
      <button
        ref={revealButton}
        type="button"
        onClick={reveal}
        className={`mx-auto mt-5 block cursor-pointer px-4 py-2 font-medium underline decoration-brand decoration-2 underline-offset-4 ${
          revealed ? "invisible" : ""
        }`}
      >
        Reveal it without scratching
      </button>
    </div>
  );
}

/** The checkerboard on top. Dragging over it rubs it away. */
function Cover({
  revealed,
  onReveal,
}: {
  revealed: boolean;
  onReveal: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const cleared = useRef(new Set<number>());
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    // Paints a fresh checkerboard, also when the card changes size.
    const observer = new ResizeObserver(() => {
      const { clientWidth: width, clientHeight: height } = canvas;
      const scale = window.devicePixelRatio || 1;
      // Next.js keeps a page you left hidden, with no size. Leave the card as
      // it was then, and when it comes back at the same size.
      if (!width || canvas.width === Math.floor(width * scale)) return;
      canvas.width = Math.floor(width * scale);
      canvas.height = Math.floor(height * scale);
      context.scale(scale, scale);
      for (let row = 0; row < ROWS; row++) {
        for (let column = 0; column < COLUMNS; column++) {
          context.fillStyle = (row + column) % 2 ? "#ffffff" : "#0a0a0a";
          const x = Math.floor((column * width) / COLUMNS);
          const y = Math.floor((row * height) / ROWS);
          context.fillRect(x, y, width / COLUMNS + 1, height / ROWS + 1);
        }
      }
      cleared.current.clear();
      setStarted(false);
    });
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  function scratch(event: React.PointerEvent<HTMLCanvasElement>) {
    const canvas = event.currentTarget;
    const context = canvas.getContext("2d");
    if (!last.current || !context) return;
    const box = canvas.getBoundingClientRect();
    const from = last.current;
    const to = { x: event.clientX - box.left, y: event.clientY - box.top };

    context.globalCompositeOperation = "destination-out";
    context.lineWidth = BRUSH;
    context.lineCap = "round";
    context.beginPath();
    context.moveTo(from.x, from.y);
    context.lineTo(to.x, to.y);
    context.stroke();
    last.current = to;

    // Keep count on a 20 by 20 grid of small cells.
    const steps = Math.ceil(Math.hypot(to.x - from.x, to.y - from.y) / 10) + 1;
    for (let step = 0; step <= steps; step++) {
      const x = from.x + ((to.x - from.x) * step) / steps;
      const y = from.y + ((to.y - from.y) * step) / steps;
      for (let cell = 0; cell < 400; cell++) {
        const cellX = (((cell % 20) + 0.5) * box.width) / 20;
        const cellY = ((Math.floor(cell / 20) + 0.5) * box.height) / 20;
        if (Math.hypot(cellX - x, cellY - y) < BRUSH / 2) {
          cleared.current.add(cell);
        }
      }
    }
    if (cleared.current.size / 400 > ENOUGH) onReveal();
  }

  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 transition-opacity duration-500 ${
        revealed ? "pointer-events-none opacity-0" : ""
      }`}
    >
      <canvas
        ref={canvasRef}
        style={{ cursor: COIN }}
        // pan-y: on phones, a straight swipe up or down still scrolls the page
        className="size-full touch-pan-y select-none"
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          const box = event.currentTarget.getBoundingClientRect();
          last.current = {
            x: event.clientX - box.left,
            y: event.clientY - box.top,
          };
          setStarted(true);
          scratch(event);
        }}
        onPointerMove={scratch}
        onPointerUp={() => (last.current = null)}
        onPointerCancel={() => (last.current = null)}
      />
      <p
        className={`pointer-events-none absolute top-1/2 left-1/2 w-max -translate-1/2 rounded-2xl border-3 border-black bg-white px-6 py-4 text-center font-display text-2xl leading-tight font-extrabold text-black transition-opacity duration-300 md:text-3xl ${
          started ? "opacity-0" : ""
        }`}
      >
        Scratch for
        <br />a free idea
      </p>
    </div>
  );
}
