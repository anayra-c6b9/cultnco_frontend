"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/our-works", label: "Our Works" },
  { href: "/about-us", label: "About Us" },
  { href: "/why-us", label: "Why Us" },
  { href: "/contacts", label: "Contacts" },
];

export default function Menu() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // While the menu is open: stop the page scrolling, block clicks and
  // keyboard focus behind the mask, and close on Escape or browser back.
  useEffect(() => {
    if (!open) return;

    const root = document.documentElement;
    const page = document.getElementById("page-content");
    const close = () => setOpen(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      buttonRef.current?.focus();
    };

    root.style.overflow = "hidden";
    page?.setAttribute("inert", "");
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("popstate", close);

    return () => {
      root.style.overflow = "";
      page?.removeAttribute("inert");
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("popstate", close);
    };
  }, [open]);

  const bar = "h-0.5 w-6 rounded-full bg-current transition";

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="site-menu"
        className="flex size-10 cursor-pointer flex-col items-center justify-center gap-1.5"
      >
        <span className={`${bar} ${open ? "translate-y-2 rotate-45" : ""}`} />
        <span className={`${bar} ${open ? "opacity-0" : ""}`} />
        <span className={`${bar} ${open ? "-translate-y-2 -rotate-45" : ""}`} />
      </button>

      {/* Covers everything below the navbar (top-16 = the navbar's h-16) */}
      <div
        id="site-menu"
        hidden={!open}
        className="fixed inset-x-0 top-16 bottom-0"
      >
        <div
          onClick={() => setOpen(false)}
          className="absolute inset-0 bg-black/60"
        />
        <ul className="absolute inset-y-0 right-0 w-4/5 max-w-sm overflow-y-auto bg-background p-6">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="block border-b border-foreground/10 py-4 text-2xl font-semibold hover:bg-brand hover:text-black hover:px-3 transition-all"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
