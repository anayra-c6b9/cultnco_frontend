"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import {
  INTRO,
  VANISH_SECONDS,
  createPlayer,
  lengthOf,
} from "@/app/_components/LogoMotion/engine";

// Plays once, on a visitor's first visit. The site loads underneath meanwhile.
// The script in app/layout.tsx sets data-intro="play" on <html> before the page
// is painted, and globals.css shows this overlay only while that is set.
const SEEN_KEY = "intro-seen";

function shouldPlay() {
  // Add ?intro to the address to replay it while working on the site.
  if (location.search === "?intro") return true;
  try {
    if (localStorage.getItem(SEEN_KEY)) return false;
  } catch {
    return false;
  }
  return !matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function Intro() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Put the attribute back if React redraws <html> and drops it.
  useLayoutEffect(() => {
    if (shouldPlay()) document.documentElement.dataset.intro = "play";
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const overlay = overlayRef.current;
    const canvas = canvasRef.current;
    if (root.dataset.intro !== "play" || !overlay || !canvas) return;

    // Keep the keyboard and screen out of the page until it is revealed.
    const behind = [...(overlay.parentElement?.children ?? [])].filter(
      (element) => element !== overlay && element.tagName !== "SCRIPT",
    );
    const release = () => {
      root.style.overflow = "";
      behind.forEach((element) => element.removeAttribute("inert"));
    };
    root.style.overflow = "hidden";
    behind.forEach((element) => element.setAttribute("inert", ""));

    const drawMoment = createPlayer(canvas, INTRO, {
      size: 0.42,
      background: "#0a0a0a",
    });
    const length = lengthOf(INTRO);
    let elapsed = 0;
    let last = performance.now();
    let frame = 0;

    const draw = (now: number) => {
      elapsed += Math.min(0.1, (now - last) / 1000);
      last = now;
      if (elapsed >= length) {
        try {
          localStorage.setItem(SEEN_KEY, "1");
        } catch {}
        delete root.dataset.intro;
        release();
        return;
      }
      drawMoment(elapsed, "#ffffff");
      // The canvas is now the background, so it can fade to show the site.
      overlay.style.background = "transparent";
      overlay.style.animation = "none";
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);

    // Clicking anywhere or pressing Escape jumps to the ending.
    const skip = () => {
      elapsed = Math.max(elapsed, length - VANISH_SECONDS);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") skip();
    };
    overlay.addEventListener("click", skip);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(frame);
      overlay.removeEventListener("click", skip);
      window.removeEventListener("keydown", onKeyDown);
      release();
    };
  }, []);

  return (
    <div ref={overlayRef} className="intro fixed inset-0 z-100 bg-[#0a0a0a]">
      <canvas ref={canvasRef} aria-hidden="true" className="size-full" />
    </div>
  );
}
