"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { flushSync } from "react-dom";
import WorkArt, { workColors } from "@/app/_components/Works/work-art";
import { WORKS } from "@/app/_components/Works/works-data";

const ALL = "All";
const FILTERS = [ALL, ...new Set(WORKS.map(({ service }) => service))];

const big = "col-span-2 row-span-2";
const tall = "row-span-2";
const small = "";

// Sizes that always fit together without gaps, four projects at a time.
const BLOCKS = [
  [big, tall, small, small],
  [tall, small, big, small],
];
// What to do with the last one, two or three projects.
const ENDINGS = [
  [],
  ["col-span-2 row-span-2 lg:col-span-4"],
  ["col-span-2 row-span-2 lg:col-span-3", "col-span-2 row-span-2 lg:col-span-1"],
  [big, tall, tall],
];

function sizeOf(position: number, count: number) {
  const block = Math.floor(position / 4);
  const fullBlocks = Math.floor(count / 4);
  return block < fullBlocks
    ? BLOCKS[block % BLOCKS.length][position % 4]
    : ENDINGS[count % 4][position % 4];
}

export default function WorksGrid() {
  const [filter, setFilter] = useState(ALL);
  const shown = WORKS.map((work, index) => ({ ...work, index })).filter(
    ({ service }) => filter === ALL || service === filter,
  );

  // Lets the browser glide cards to their new places, where it can.
  function choose(next: string) {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || !document.startViewTransition) return setFilter(next);
    document.startViewTransition(() => flushSync(() => setFilter(next)));
  }

  return (
    <section className="px-4 pb-24 md:px-8 md:pb-36">
      <div
        role="group"
        aria-label="Filter works by service"
        className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0"
      >
        {FILTERS.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={filter === name}
            onClick={() => choose(name)}
            className="shrink-0 cursor-pointer rounded-full border border-foreground/25 px-5 py-3 font-medium transition-colors hover:border-foreground aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-black"
          >
            {name}
          </button>
        ))}
      </div>

      <ul className="grid auto-rows-[13rem] grid-flow-dense grid-cols-2 gap-3 md:auto-rows-[18rem] md:gap-4 lg:grid-cols-4">
        {shown.map(({ slug, title, service, image, index }, position) => (
          <li
            key={slug}
            style={{
              ...workColors(index),
              viewTransitionName: `work-${index}`,
            }}
            className={`group relative overflow-hidden rounded-3xl border border-foreground/10 ${sizeOf(position, shown.length)}`}
          >
            <Link
              href={`/our-works/${slug}`}
              prefetch={true}
              className="flex h-full flex-col rounded-3xl -outline-offset-4"
            >
              <div className="relative min-h-0 flex-1 p-4 md:p-6">
                {image ? (
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                ) : (
                  <WorkArt index={index} />
                )}
              </div>
              <div
                style={workColors(index)}
                className="relative px-4 py-3 md:px-6 md:py-4"
              >
                <h2 className="font-display leading-tight font-bold md:text-xl">
                  {title}
                </h2>
                <p className="text-sm opacity-70 md:text-base">{service}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
