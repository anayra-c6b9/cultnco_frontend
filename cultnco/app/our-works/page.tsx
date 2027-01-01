import type { Metadata } from "next";
import CallToAction from "@/app/(home)/_components/CallToAction/call-to-action";
import WorksGrid from "./_components/works-grid";

export const metadata: Metadata = {
  title: "Our Works | Cultnco",
  description:
    "Branding, social media, campaigns, media production and print by Cultnco.",
  alternates: {
    canonical: "/our-works",
  },
};

export default function OurWorks() {
  return (
    <main>
      <header className="flex flex-col gap-8 px-4 pt-20 pb-14 md:px-8 md:pt-32 md:pb-20 lg:flex-row lg:items-end lg:justify-between">
        <h1 className="font-display text-[13vw] leading-[0.95] font-extrabold tracking-[-0.045em] lg:shrink-0 lg:text-[9.5vw]">
          Work worth <br />
          following
          <span className="ml-[0.06em] inline-block size-[0.19em] rounded-full bg-brand" />
        </h1>
        <p className="text-lg leading-relaxed text-pretty text-foreground/80 sm:text-2xl sm:leading-relaxed md:text-3xl md:leading-relaxed lg:max-w-sm lg:text-xl lg:leading-relaxed">
          Some of it stopped the scroll. Some of it stopped traffic. All of it
          started with one good idea.
        </p>
      </header>
      <WorksGrid />
      <CallToAction />
    </main>
  );
}
