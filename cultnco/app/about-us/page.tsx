import type { Metadata } from "next";
import CallToAction from "@/app/(home)/_components/CallToAction/call-to-action";
import Statement from "@/app/(home)/_components/Statement/statement";
import { ChosenArt, RememberedArt, SeenArt } from "./_components/goals-art";
import PlayOnce from "./_components/play-once";
import SizesArt from "./_components/sizes-art";
import { LaptopArt, LogoHalves, StudioArt } from "./_components/founders-art";

export const metadata: Metadata = {
  title: "About Us | Cultnco",
  description:
    "Cultnco is a social media and brand marketing agency started by Aryan Gurung and Tisha Singh.",
  alternates: {
    canonical: "/about-us",
  },
};

const DARK_CARD = "border border-white/15 bg-[#1c1c1c] text-white";
const YELLOW_CARD = "bg-brand text-black";

const GOALS = [
  { word: "seen", Art: SeenArt, card: DARK_CARD },
  { word: "remembered", Art: RememberedArt, card: DARK_CARD },
  { word: "chosen", Art: ChosenArt, card: YELLOW_CARD },
];

const RESULTS = [
  "Search Visibility",
  "More Inquiries",
  "Lasting Impression",
  "Higher Conversion",
];

export default function AboutUs() {
  return (
    <main>
      <header className="grid items-end gap-12 px-4 pt-20 pb-20 md:px-8 md:pt-32 md:pb-28 lg:grid-cols-[3fr_2fr]">
        <div>
          <h1 className="font-display text-[17vw] leading-[0.95] font-extrabold tracking-[-0.045em] lg:text-[11vw]">
            It takes <br />
            two
            <span className="ml-[0.06em] inline-block size-[0.19em] rounded-full bg-brand" />
          </h1>
          <p className="mt-10 max-w-xl text-lg leading-relaxed text-foreground/80 md:text-xl">
            Cultnco. began with two minds: Creativity and Direction, just like a
            C and a dot. Alone a letter, together an impact.
          </p>
        </div>
        <div className="max-w-sm max-lg:hidden lg:justify-self-end">
          <LogoHalves />
        </div>
      </header>

      <section aria-label="The founders" className="px-4 md:px-8">
        <h2 className="max-w-4xl font-display text-2xl leading-tight font-bold tracking-tight text-pretty md:text-4xl md:leading-tight">
          Meet the two minds behind Cultnco, a creative marketing agency
          building brands through strategy, social media and storytelling.
        </h2>
        <div className="mt-10 grid gap-3 md:mt-14 md:grid-cols-2 md:gap-4">
          <article
            className={`group flex flex-col gap-6 overflow-hidden rounded-3xl p-6 lg:flex-row lg:items-center lg:gap-8 lg:p-8 ${YELLOW_CARD}`}
          >
            <div className="w-44 shrink-0 lg:w-40 xl:w-52">
              <StudioArt />
            </div>
            <div>
              <h3 className="font-display text-2xl leading-none font-extrabold tracking-tight xl:text-3xl">
                Tisha Singh
              </h3>
              <p className="mt-2 font-semibold">Co-founder</p>
              <p className="mt-3 leading-relaxed">
                The creative half. Works in marketing and graphics, with
                professional experience in graphic design, video editing,
                creatives and social media marketing.
              </p>
            </div>
          </article>
          <article
            className={`group flex flex-col gap-6 overflow-hidden rounded-3xl p-6 lg:flex-row lg:items-center lg:gap-8 lg:p-8 ${DARK_CARD}`}
          >
            <div className="w-44 shrink-0 lg:w-40 xl:w-52">
              <LaptopArt />
            </div>
            <div>
              <h3 className="font-display text-2xl leading-none font-extrabold tracking-tight xl:text-3xl">
                Aryan Gurung
              </h3>
              <p className="mt-2 font-semibold">Co-founder</p>
              <p className="mt-3 leading-relaxed">
                The technical half. Currently doing a master&apos;s in IT in
                Kyoto, Japan.
              </p>
            </div>
          </article>
        </div>
      </section>

      <Statement
        text="The idea stayed with us for a long time. So we built it: one agency where a brand can find its identity, its audience and its next sale."
        highlight={["identity,", "audience", "sale."]}
      />

      <section className="px-4 pb-24 md:px-8 md:pb-36">
        <div className="grid items-end gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="font-display text-5xl leading-none font-extrabold tracking-tight text-balance md:text-6xl lg:text-7xl">
              For every size of business
            </h2>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-foreground/80 md:text-xl">
              Whether you run a corner shop or a large company, your brand
              deserves to be seen, remembered and chosen. We, Cultnco, are your
              very own creative branding and marketing agency that will turn
              attention into sales.
            </p>
          </div>
          <SizesArt />
        </div>

        <div className="mt-24 grid gap-3 md:mt-36 md:grid-cols-3 md:gap-4">
          {GOALS.map(({ word, Art, card }) => (
            <article
              key={word}
              className={`group flex flex-col justify-between gap-12 overflow-hidden rounded-3xl p-6 md:gap-20 lg:p-8 ${card}`}
            >
              <PlayOnce>
                <Art />
              </PlayOnce>
              <h3 className="font-display text-3xl leading-none font-extrabold tracking-tight uppercase min-[22rem]:text-4xl md:text-[2.6vw] lg:text-[3.1vw] 2xl:text-5xl">
                Be <br />
                {word}
              </h3>
            </article>
          ))}
        </div>

        <ul className="mt-10 grid gap-x-4 gap-y-5 min-[26rem]:grid-cols-2 md:mt-14 lg:flex lg:justify-between">
          {RESULTS.map((result) => (
            <li
              key={result}
              className="flex items-center gap-3 font-display text-lg font-bold tracking-tight max-sm:text-base md:text-2xl lg:text-xl xl:text-2xl"
            >
              <span className="size-3 shrink-0 rounded-full bg-brand" />
              {result}
            </li>
          ))}
        </ul>
      </section>

      <CallToAction />
    </main>
  );
}
