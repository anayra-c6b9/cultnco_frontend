import Link from "next/link";
import WorkPicture from "@/app/_components/Works/work-picture";
import { WORKS } from "@/app/_components/Works/works-data";
import WorksSlider from "./works-slider";

export default function Works() {
  return (
    <section id="our-works" className="scroll-mt-16 py-20 md:py-28">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6 px-4 md:px-8">
        <h2 className="font-display text-5xl font-extrabold tracking-tight md:text-7xl">
          Our works
        </h2>
        <Link
          href="/our-works"
          className="rounded-full bg-foreground px-7 py-4 font-semibold text-background transition-colors hover:bg-brand hover:text-black"
        >
          See all
        </Link>
      </div>
      <WorksSlider>
        {WORKS.slice(0, 6).map(({ slug, title, service, color, cover }, index) => (
          <li
            key={slug}
            className={`w-[80vw] shrink-0 snap-start ${index % 2 ? "md:w-88" : "md:w-150"}`}
          >
            <Link
              href={`/our-works/${slug}`}
              prefetch={true}
              className="group block"
            >
              <div
                style={{ background: color }}
                className="relative h-96 overflow-hidden rounded-3xl border border-foreground/10 md:h-120"
              >
                <WorkPicture picture={cover} />
              </div>
              <h3 className="mt-4 text-xl font-semibold">{title}</h3>
              <p className="text-foreground/60">{service}</p>
            </Link>
          </li>
        ))}
      </WorksSlider>
    </section>
  );
}
