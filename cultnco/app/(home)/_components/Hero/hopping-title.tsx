"use client";

import { useEffect, useRef } from "react";

const LINES = ["Manifesting", "Creativity"];
const HOP_MS = 520;
const REST_MS = 260;
const START_DELAY_MS = 900;
const STEPS = 10; // points used to draw each curved hop

/** The yellow full stop hops across the four i's once, then stays put. */
export default function HoppingTitle() {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const title = titleRef.current;
    const dot = title?.querySelector<HTMLElement>("[data-dot]");
    if (!title || !dot) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let animation: Animation | undefined;
    let stopped = false; // finished, or the page was left

    const start = () => {
      // First-time visitors see the intro first, so wait for it to end.
      if (stopped || document.documentElement.dataset.intro) return;
      animation?.cancel();
      const center = (element: Element) => {
        const box = element.getBoundingClientRect();
        return {
          x: box.left + box.width / 2,
          y: box.top + box.height / 2,
          size: box.width,
        };
      };
      const home = center(dot);
      const stops = [...title.querySelectorAll("[data-tittle]")].map((i) => {
        const place = center(i);
        return {
          x: place.x - home.x,
          y: place.y - home.y,
          // Slightly bigger, so it fully covers the dot it lands on
          size: (place.size / home.size) * 1.12,
        };
      });
      const rest = { x: 0, y: 0, size: 1 };
      const route = [rest, ...stops, rest];

      const total =
        START_DELAY_MS + (route.length - 1) * HOP_MS + stops.length * REST_MS;
      const frames: Keyframe[] = [];
      let time = 0;
      const add = (x: number, y: number, sx: number, sy: number) =>
        frames.push({
          offset: Math.min(1, time / total),
          transform: `translate(${x}px, ${y}px) scale(${sx}, ${sy})`,
        });

      add(0, 0, 1, 1);
      time = START_DELAY_MS;
      route.slice(1).forEach((to, index) => {
        const from = route[index];
        const distance = Math.hypot(to.x - from.x, to.y - from.y);
        const height = home.size * 1.6 + distance * 0.12;
        const begin = time;
        for (let step = 0; step <= STEPS; step++) {
          const t = step / STEPS;
          const size = from.size + (to.size - from.size) * t;
          time = begin + HOP_MS * t;
          add(
            from.x + (to.x - from.x) * t,
            from.y + (to.y - from.y) * t - Math.sin(t * Math.PI) * height,
            size,
            size,
          );
        }
        // Squash on landing, then settle
        const landed = time;
        if (index === route.length - 2) return;
        time = landed + REST_MS * 0.3;
        add(to.x, to.y, to.size * 1.3, to.size * 0.75);
        time = landed + REST_MS;
        add(to.x, to.y, to.size, to.size);
      });

      animation = dot.animate(frames, {
        duration: total,
      });
      animation.onfinish = () => {
        stopped = true;
      };
    };

    // Measure again whenever the title changes size, e.g. on rotation.
    const observer = new ResizeObserver(start);
    observer.observe(title);
    document.fonts.ready.then(start);
    const introWatcher = new MutationObserver(start);
    introWatcher.observe(document.documentElement, {
      attributeFilter: ["data-intro"],
    });

    return () => {
      stopped = true;
      observer.disconnect();
      introWatcher.disconnect();
      animation?.cancel();
    };
  }, []);

  return (
    <h1
      ref={titleRef}
      className="font-display text-[min(15vw,28svh)] leading-[0.95] font-extrabold tracking-[-0.045em]"
    >
      {/* The real "i" is invisible, with a dotless one drawn over it */}
      <span>
        {LINES.map((line, row) => (
          <span key={line} className="block whitespace-nowrap">
            {[...line].map((letter, index) =>
              letter === "i" ? (
                <span key={index} className="relative">
                  <span className="text-transparent">i</span>
                  <span className="absolute left-0 before:content-['ı']" />
                  <span
                    data-tittle
                    className="absolute bottom-[0.86em] left-1/2 size-[0.17em] -translate-x-1/2 rounded-full bg-current"
                  />
                </span>
              ) : (
                letter
              ),
            )}{" "}
            {row === LINES.length - 1 && (
              <span
                data-dot
                className="relative z-10 ml-[0.06em] inline-block size-[0.19em] rounded-full bg-brand"
              />
            )}
          </span>
        ))}
      </span>
    </h1>
  );
}
