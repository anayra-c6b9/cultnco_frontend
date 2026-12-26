"use client";

import { useLayoutEffect } from "react";

// Switches between light and dark by setting data-theme on <html>.
// The saved choice is applied on page load by the script in app/layout.tsx.
export default function ThemeToggle() {
  // Put the saved theme back if React redraws <html>. Dark is the default.
  useLayoutEffect(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved) document.documentElement.dataset.theme = saved;
    } catch {}
  }, []);

  function toggleTheme() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be blocked (e.g. private mode); the toggle still works.
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Switch between light and dark theme"
      className="flex h-8 w-14 cursor-pointer items-center rounded-full bg-foreground/15 p-1"
    >
      <span className="flex size-6 items-center justify-center rounded-full bg-brand text-black transition-transform dark:translate-x-6">
        {/* Sun, shown in light mode */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
          className="size-4 dark:hidden"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
        {/* Moon, shown in dark mode */}
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="hidden size-4 dark:block"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
      </span>
    </button>
  );
}
