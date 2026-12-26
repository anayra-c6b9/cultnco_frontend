import type { Metadata } from "next";
import CallToAction from "@/app/(home)/_components/CallToAction/call-to-action";
import Statement from "@/app/(home)/_components/Statement/statement";
import {
  LaptopArt,
  LogoHalves,
  SizesArt,
  StudioArt,
} from "./_components/founders-art";

export const metadata: Metadata = {
  title: "About Us | Cultnco",
  description:
    "Cultnco is a social media and brand marketing agency started by Aryan Gurung and Tisha Singh.",
};

const HELP = [
  { goal: "Be recognised", how: "An identity that is clearly yours" },
  { goal: "Be seen", how: "Ads that hold their own, run and managed for you" },
  { goal: "Be around", how: "Social media and a website people can find" },
  { goal: "Be remembered", how: "Content and creatives worth stopping for" },
];

export default function AboutUs() {
  return (
    <main>
      <header className="grid items-end gap-12 px-4 pt-20 pb-20 md:px-8 md:pt-32 md:pb-28 lg:grid-cols-[3fr_2fr]">
        <div>
          <h1 className="font-display text-[17vw] leading-[0.95] font-extrabold tracking-[-0.045em] lg:text-[11vw]">
            It takes{" "}
            <br />
            two
            <span className="ml-[0.06em] inline-block size-[0.19em] rounded-full bg-brand" />
          </h1>
          <p className="mt-10 max-w-xl text-lg leading-relaxed text-foreground/80 md:text-xl">
            Our logo has two parts, a C and a dot. Cultnco started the same
            way: with two people, Aryan Gurung and Tisha Singh, and an idea
            that needed them both.
          </p>
        </div>
        <div className="max-w-sm max-lg:hidden lg:justify-self-end">
          <LogoHalves />
        </div>
      </header>

      <section
        aria-label="The founders"
        className="grid gap-3 px-4 md:grid-cols-2 md:gap-4 md:px-8"
      >
        <article className="group flex flex-col gap-10 overflow-hidden rounded-3xl bg-brand p-6 text-black md:p-10">
          <LaptopArt />
          <div>
            <h2 className="font-display text-4xl leading-none font-extrabold tracking-tight md:text-5xl">
              Aryan Gurung
            </h2>
            <p className="mt-2 font-semibold">Co-founder</p>
            <p className="mt-5 max-w-md text-lg leading-relaxed">
              The technical half. Currently doing a master&apos;s in IT in
              Kyoto, Japan.
            </p>
          </div>
        </article>
        <article className="group flex flex-col gap-10 overflow-hidden rounded-3xl border border-white/15 bg-[#1c1c1c] p-6 text-white md:p-10">
          <StudioArt />
          <div>
            <h2 className="font-display text-4xl leading-none font-extrabold tracking-tight md:text-5xl">
              Tisha Singh
            </h2>
            <p className="mt-2 font-semibold">Co-founder</p>
            <p className="mt-5 max-w-md text-lg leading-relaxed">
              The creative half. Works in marketing and graphics, with
              professional experience in graphic design, video editing,
              creatives and social media marketing.
            </p>
          </div>
        </article>
      </section>

      <Statement
        text="The idea stayed with us for a long time. So we built it: one agency where a brand can find its identity, its audience and its next sale."
        highlight={["identity,", "audience", "sale."]}
      />

      <section className="px-4 pb-24 md:px-8 md:pb-36">
        <div className="grid items-end gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="font-display text-5xl leading-none font-extrabold tracking-tight text-balance md:text-7xl">
              For every size of business
            </h2>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-foreground/80 md:text-xl">
              Our vision is a place where any brand, in any field, can put its
              products and services out there and bring in sales. The corner
              shop deserves that as much as the big company does.
            </p>
          </div>
          <SizesArt />
        </div>

        <ul className="mt-24 md:mt-36">
          {HELP.map(({ goal, how }) => (
            <li
              key={goal}
              className="group -mx-4 grid items-baseline gap-2 px-4 py-6 transition-colors duration-300 hover:bg-brand hover:text-black md:-mx-8 md:grid-cols-2 md:gap-16 md:px-8 md:py-8"
            >
              <h3 className="font-display text-4xl leading-none font-extrabold tracking-tight transition-transform duration-300 group-hover:translate-x-3 md:text-6xl">
                {goal}
              </h3>
              <p className="text-lg md:text-xl">{how}</p>
            </li>
          ))}
        </ul>
      </section>

      <CallToAction />
    </main>
  );
}
