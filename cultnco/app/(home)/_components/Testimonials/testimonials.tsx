"use client";

import Link from "next/link";
import { useState } from "react";
import { WORKS } from "@/app/_components/Works/works-data";

/** The reviews from works-data.ts. Client names on one side. Picking one shows what they said. */
export default function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section className="px-4 py-20 md:px-8 md:py-32">
      <h2 className="mb-12 font-display text-5xl font-extrabold tracking-tight md:mb-20 md:text-7xl">
        Clients on Cultnco
      </h2>
      <div className="grid gap-10 md:grid-cols-[2fr_3fr] md:gap-16">
        <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:flex-col md:gap-0 md:px-0">
          {WORKS.map(({ slug, title }, index) => (
            <li key={slug} className="shrink-0">
              <button
                type="button"
                aria-pressed={index === active}
                onClick={() => setActive(index)}
                className="group flex w-full cursor-pointer items-center gap-3 rounded-full border border-foreground/25 px-5 py-3 text-left font-display font-bold text-foreground/60 transition-colors hover:text-foreground aria-pressed:border-foreground aria-pressed:text-foreground md:rounded-none md:border-0 md:px-0 md:text-3xl"
              >
                <span className="size-3 scale-0 rounded-full bg-brand transition-transform duration-300 group-aria-pressed:scale-100 max-md:hidden md:size-4" />
                <span className="transition-transform duration-300 md:-translate-x-7 md:group-aria-pressed:translate-x-0">
                  {title}
                </span>
              </button>
            </li>
          ))}
        </ul>

        {/* All quotes share one spot, so the page doesn't jump between them */}
        <div aria-live="polite" className="grid">
          {WORKS.map(({ slug, review }, index) => (
            <div
              key={slug}
              className={`col-start-1 row-start-1 flex flex-col gap-8 transition duration-500 ${
                index === active ? "" : "invisible translate-y-4 opacity-0"
              }`}
            >
              <figure className="flex flex-col gap-8">
                <blockquote className="font-display text-2xl leading-snug font-bold tracking-tight md:text-4xl md:leading-tight">
                  {review.text}
                </blockquote>
                <figcaption className="text-lg">
                  <span className="font-semibold">{review.person}</span>
                  <span className="block text-foreground/60">
                    {review.role}
                  </span>
                </figcaption>
              </figure>
              <Link
                href={`/our-works/${slug}`}
                className="self-start border-b-2 border-brand pb-1 font-semibold transition-colors hover:bg-brand hover:text-black"
              >
                See the project
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
