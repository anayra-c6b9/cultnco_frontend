import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CallToAction from "@/app/(home)/_components/CallToAction/call-to-action";
import WorkArt, { workColors } from "@/app/_components/Works/work-art";
import { PLACEHOLDER_STUDY, WORKS } from "@/app/_components/Works/works-data";

// Everything here depends on the project, so there is nothing to show before
// it is known. Links to this page use prefetch={true} to load it early instead.
export const instant = false;

export function generateStaticParams() {
  return WORKS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/our-works/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const work = WORKS.find((work) => work.slug === slug);
  if (!work) return {};
  return {
    title: `${work.title}, ${work.service} | Cultnco`,
    description: work.study?.summary,
    // Keeps Google away from pages that still have placeholder text.
    robots: work.study ? undefined : { index: false },
  };
}

// Which part of the drawing each gallery frame zooms in on.
const CLOSE_UPS = ["50% 42%", "36% 62%", "64% 34%"];

export default async function CaseStudy({
  params,
}: PageProps<"/our-works/[slug]">) {
  const { slug } = await params;
  const index = WORKS.findIndex((work) => work.slug === slug);
  if (index === -1) notFound();

  const { title, service, image, study = PLACEHOLDER_STUDY } = WORKS[index];
  const { summary, year, made, brief, idea, results, quote, gallery } = study;
  const nextIndex = (index + 1) % WORKS.length;
  const next = WORKS[nextIndex];
  const frames: (string | undefined)[] =
    gallery ?? CLOSE_UPS.map(() => undefined);

  return (
    <main>
      <header style={workColors(index)} className="overflow-hidden">
        <div className="px-4 pt-16 md:px-8 md:pt-24">
          <h1 className="font-display text-[13vw] leading-[round(0.95em,1px)] font-extrabold tracking-[-0.045em] text-balance lg:text-[9.5vw]">
            {title}
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-7 md:text-2xl md:leading-10">
            {summary}
          </p>
        </div>
        <div className="relative mt-12 h-[26rem] md:h-[40rem]">
          {image ? (
            <Image
              src={image}
              alt={title}
              fill
              preload
              sizes="100vw"
              className="object-cover"
            />
          ) : (
            <WorkArt index={index} />
          )}
        </div>
      </header>

      <dl className="grid grid-cols-2 gap-8 px-4 py-12 md:grid-cols-[1fr_1fr_2fr] md:px-8 md:py-16">
        <Fact label="Service">{service}</Fact>
        <Fact label="Year">{year}</Fact>
        <div className="col-span-2 md:col-span-1">
          <Fact label="What we made">{made.join(", ")}</Fact>
        </div>
      </dl>

      <section className="space-y-20 px-4 py-16 md:space-y-32 md:px-8 md:py-28">
        <Chapter title="The brief">{brief}</Chapter>
        <Chapter title="The idea">{idea}</Chapter>
      </section>

      <section
        aria-label="Pictures of the project"
        className="grid gap-3 px-4 md:grid-cols-2 md:gap-4 md:px-8"
      >
        {frames.map((picture, frame) => (
          <div
            key={frame}
            style={workColors(index)}
            className={`relative h-80 overflow-hidden rounded-3xl border border-foreground/10 md:h-[34rem] ${
              frame % 3 === 0 ? "md:col-span-2" : ""
            }`}
          >
            {picture ? (
              <Image
                src={picture}
                alt={`${title}, picture ${frame + 1}`}
                fill
                sizes="100vw"
                className="object-cover"
              />
            ) : (
              <div
                className="size-full scale-[2.1]"
                style={{ transformOrigin: CLOSE_UPS[frame] }}
              >
                <WorkArt index={index} />
              </div>
            )}
          </div>
        ))}
      </section>

      <section className="px-4 py-24 md:px-8 md:py-36">
        <h2 className="mb-12 font-display text-5xl font-extrabold tracking-tight md:mb-16 md:text-7xl">
          What changed
        </h2>
        <ul className="grid gap-12 md:grid-cols-3 md:gap-8">
          {results.map(({ value, label }) => (
            <li key={label}>
              <p className="font-display text-7xl leading-none font-extrabold tracking-tight md:text-[8.5vw]">
                {value}
              </p>
              <p className="mt-4 max-w-64 text-lg text-foreground/70">
                {label}
              </p>
            </li>
          ))}
        </ul>
        {quote && (
          <figure className="mt-24 max-w-4xl md:mt-36 md:ml-auto">
            <blockquote className="font-display text-3xl leading-tight font-bold tracking-tight md:text-5xl md:leading-tight">
              {quote.text}
            </blockquote>
            <figcaption className="mt-8 text-lg">
              <span className="font-semibold">{quote.person}</span>
              <span className="block text-foreground/60">{quote.role}</span>
            </figcaption>
          </figure>
        )}
      </section>

      <Link
        href={`/our-works/${next.slug}`}
        prefetch={true}
        style={workColors(nextIndex)}
        className="group mx-4 mb-16 grid overflow-hidden rounded-3xl border border-foreground/10 md:mx-8 md:mb-24 md:grid-cols-2"
      >
        <div className="relative z-10 flex flex-col justify-between gap-10 p-6 md:p-10">
          <p className="text-lg">Next project</p>
          <h2 className="font-display text-4xl leading-none font-extrabold tracking-tight md:text-6xl">
            {next.title}
          </h2>
        </div>
        <div className="relative h-72 overflow-hidden md:h-96">
          {next.image ? (
            <Image
              src={next.image}
              alt=""
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            <WorkArt index={nextIndex} />
          )}
        </div>
      </Link>

      <CallToAction />
    </main>
  );
}

function Fact({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <dt className="text-foreground/60">{label}</dt>
      <dd className="mt-1 text-lg font-semibold md:text-xl">{children}</dd>
    </div>
  );
}

function Chapter({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-6 md:grid-cols-[1fr_2fr] md:gap-8">
      <h2 className="font-display text-3xl font-extrabold tracking-tight md:text-4xl">
        {title}
      </h2>
      <p className="max-w-3xl text-2xl leading-snug md:text-4xl md:leading-snug">
        {children}
      </p>
    </div>
  );
}
