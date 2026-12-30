"use client";

import { useEffect, useRef } from "react";
import { onceInView } from "./once-in-view";

/** Holds the CSS animations inside it on their first frame until 30% of the card is visible. */
export default function PlayOnce({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    // Watch the whole card, not just the drawing at the top of it.
    const card = box.closest("article") ?? box;
    const stop = onceInView(card, () => box.setAttribute("data-playing", ""), {
      threshold: 0.3,
    });
    return () => {
      stop();
      box.removeAttribute("data-playing");
    };
  }, []);

  return (
    <div ref={ref} className="play-once">
      {children}
    </div>
  );
}
