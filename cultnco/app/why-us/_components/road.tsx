"use client";

import { useEffect, useRef, useState } from "react";

type Point = { x: number; y: number };
type Shape = { width: number; height: number; road: string; loops: string[] };

// The road runs on a little, so the dot rolls into the yellow section below.
const OVERRUN = 48;

// How far down the screen the dot travels: 0 is the top, 1 the bottom.
const DOT_LINE = 0.6;

const curve = (from: Point, to: Point) => {
  const bend = (to.y - from.y) * 0.55;
  return `C${from.x} ${from.y + bend} ${to.x} ${to.y - bend} ${to.x} ${to.y}`;
};

/**
 * Draws a road through every [data-node] inside it, wherever the layout puts
 * them, and rolls the yellow dot along it as the page scrolls. Steps with
 * data-loop also get a dashed arrow back to the step before.
 */
export default function Road({ children }: { children: React.ReactNode }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [shape, setShape] = useState<Shape | null>(null);

  // Measure the steps and draw the road, again whenever the size changes.
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;

    function measure() {
      if (!box) return;
      const area = box.getBoundingClientRect();
      // Next.js keeps a page you left hidden, with no size. Nothing to measure.
      if (!area.width) return;
      const nodes = [...box.querySelectorAll<HTMLElement>("[data-node]")];
      const points = nodes.map((node) => {
        const { left, top, width, height } = node.getBoundingClientRect();
        return {
          x: left - area.left + width / 2,
          y: top - area.top + height / 2,
        };
      });
      // On phones the drawings sit beside the road, so it ends straight down.
      const phone = area.width < 768;
      const end = {
        x: phone ? points[points.length - 1].x : area.width / 2,
        y: area.height + OVERRUN,
      };
      let road = `M${points[0].x} 0L${points[0].x} ${points[0].y}`;
      [...points, end].forEach((point, index, all) => {
        if (index > 0) road += curve(all[index - 1], point);
      });

      const r = nodes[0].offsetWidth / 2;
      const loops = nodes.flatMap((node, index) => {
        if (!("loop" in node.dataset)) return [];
        const from = points[index];
        const to = points[index - 1];
        const x = to.x + r * 0.85;
        const y = to.y + r * 1.05;
        return `M${from.x + r * 1.25} ${from.y}C${to.x + r * 0.9} ${from.y} ${to.x + r * 1.7} ${from.y - (from.y - to.y) * 0.4} ${x} ${y}`;
      });
      setShape({ width: area.width, height: area.height, road, loops });
    }

    const observer = new ResizeObserver(measure);
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  // Move the dot.
  useEffect(() => {
    const box = boxRef.current;
    const done = doneRef.current;
    const dot = dotRef.current;
    if (!shape || !box || !done || !dot) return;

    const total = done.getTotalLength();
    const nodes = [...box.querySelectorAll<HTMLElement>("[data-node]")];
    const tops = nodes.map((node) => {
      const { top, height } = node.getBoundingClientRect();
      return top - box.getBoundingClientRect().top + height / 2;
    });
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

    function draw(y: number) {
      if (!done || !dot) return;
      // The road only ever goes down, so search for the length at this height.
      let low = 0;
      let high = total;
      for (let i = 0; i < 16; i++) {
        const middle = (low + high) / 2;
        if (done.getPointAtLength(middle).y < y) low = middle;
        else high = middle;
      }
      const point = done.getPointAtLength(high);
      done.style.strokeDasharray = `${high} ${total}`;
      dot.style.transform = `translate(${point.x}px, ${point.y}px)`;
      nodes.forEach((node, index) => {
        node.closest("li")?.toggleAttribute("data-reached", tops[index] <= y + 1);
      });
    }

    if (still) {
      draw(shape.height + OVERRUN);
      return;
    }

    const goal = () => {
      const y = innerHeight * DOT_LINE - box.getBoundingClientRect().top;
      return Math.min(Math.max(y, 0), shape.height + OVERRUN);
    };
    let now = goal();
    let frame = 0;
    function step() {
      const distance = goal() - now;
      now = Math.abs(distance) < 0.5 ? goal() : now + distance * 0.16;
      draw(now);
      frame = now === goal() ? 0 : requestAnimationFrame(step);
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(step);
    }
    draw(now);
    box.dataset.live = "";
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [shape]);

  return (
    <div ref={boxRef} className="group/road relative mx-auto max-w-[90rem]">
      {shape && (
        <svg
          viewBox={`0 0 ${shape.width} ${shape.height}`}
          aria-hidden="true"
          className="absolute inset-0 size-full overflow-visible"
          fill="none"
          strokeLinecap="round"
        >
          <path
            d={shape.road}
            className="stroke-foreground/15 [stroke-width:16] md:[stroke-width:30]"
          />
          <path
            ref={doneRef}
            d={shape.road}
            className="stroke-brand [stroke-width:16] md:[stroke-width:30]"
          />
          <defs>
            <marker
              id="back"
              viewBox="0 0 10 10"
              refX="5"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto"
            >
              <path d="M0 0L10 5L0 10Z" className="fill-foreground" />
            </marker>
          </defs>
          {shape.loops.map((loop, index) => (
            <path
              key={index}
              d={loop}
              markerEnd="url(#back)"
              strokeLinecap="butt"
              strokeDasharray="9 7"
              className="stroke-foreground [stroke-width:2.5] md:[stroke-width:4]"
            />
          ))}
        </svg>
      )}
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`absolute top-0 left-0 ${shape ? "" : "hidden"}`}
      >
        <div className="size-9 -translate-1/2 rounded-full border-4 border-background bg-brand md:size-16 md:border-6" />
      </div>
      {children}
    </div>
  );
}
