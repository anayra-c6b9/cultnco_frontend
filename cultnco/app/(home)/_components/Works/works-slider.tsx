"use client";

import { useRef } from "react";

const button =
  "flex size-14 cursor-pointer items-center justify-center rounded-full border border-foreground/30 transition-colors hover:border-brand hover:bg-brand hover:text-black";

/** Swipe or scroll sideways, or use the arrows. */
export default function WorksSlider({
  children,
}: {
  children: React.ReactNode;
}) {
  const listRef = useRef<HTMLUListElement>(null);

  function slide(direction: 1 | -1) {
    const list = listRef.current;
    const card = list?.firstElementChild;
    if (!list || !card) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollBy({
      left: direction * card.clientWidth,
      behavior: reduced ? "auto" : "smooth",
    });
  }

  return (
    <>
      <ul
        ref={listRef}
        className="flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 [scrollbar-width:none] md:scroll-px-8 md:px-8"
      >
        {children}
      </ul>
      <div className="mt-8 flex gap-3 px-4 md:px-8">
        <button
          type="button"
          onClick={() => slide(-1)}
          aria-label="Previous works"
          className={button}
        >
          <Arrow className="rotate-180" />
        </button>
        <button
          type="button"
          onClick={() => slide(1)}
          aria-label="Next works"
          className={button}
        >
          <Arrow />
        </button>
      </div>
    </>
  );
}

function Arrow({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      className={`size-6 ${className}`}
    >
      <path d="M4 12h16M13 5l7 7-7 7" />
    </svg>
  );
}
