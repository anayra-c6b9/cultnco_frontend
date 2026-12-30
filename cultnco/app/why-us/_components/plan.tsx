import Road from "./road";
import StepArt from "./step-art";
import { STEPS } from "./steps";

/**
 * How we work: the title and the road with every step. It is the whole Why Us
 * page and also a section of the homepage, where the title is an h2.
 */
export default function Plan({ title: Title }: { title: "h1" | "h2" }) {
  const StepTitle = Title === "h1" ? "h2" : "h3";

  return (
    <section>
      <header className="flex flex-col gap-8 px-4 pt-20 pb-20 md:px-8 md:pt-32 md:pb-28 lg:flex-row lg:items-end lg:justify-between">
        <Title className="font-display text-[12vw] leading-[0.95] font-extrabold tracking-[-0.045em] lg:shrink-0 lg:text-[8vw]">
          There&apos;s always{" "}
          <br />a plan
          <span className="ml-[0.06em] inline-block size-[0.19em] rounded-full bg-brand" />
        </Title>
        <p className="text-lg leading-relaxed text-pretty text-foreground/80 sm:text-2xl sm:leading-relaxed md:text-3xl md:leading-relaxed lg:max-w-sm lg:text-xl lg:leading-relaxed">
          Creative doesn&apos;t have to mean messy. We research, brainstorm and
          agree on a plan with you before we build anything. Follow the dot to
          see how.
        </p>
      </header>

      <Road>
        <ol className="relative pb-32 md:pb-64">
          {STEPS.map(({ title, text }, index) => {
            const left = index % 2 === 0;
            // From tablets up, text sits right beside its number.
            const textPlace = left
              ? "md:col-start-2 md:pr-8 md:pl-20 lg:pl-28"
              : "md:col-start-1 md:justify-self-end md:pr-20 md:pl-8 md:text-right lg:pr-28";
            return (
              <li
                key={title}
                className="group relative py-10 pr-4 pl-32 md:grid md:min-h-96 md:grid-cols-[42%_16%_42%] md:items-center md:px-0"
              >
                {/* The road is drawn through these numbered circles */}
                <span
                  data-node
                  aria-hidden="true"
                  className={`absolute top-16 flex size-12 -translate-1/2 items-center justify-center rounded-full border-4 border-foreground bg-background font-display text-xl font-extrabold transition-colors duration-300 group-data-reached:border-black group-data-reached:bg-brand group-data-reached:text-black md:top-1/2 md:size-24 md:border-6 md:text-4xl ${
                    left ? "left-9 md:left-[42%]" : "left-20 md:left-[58%]"
                  }`}
                >
                  {index + 1}
                </span>
                <div
                  className={`transition-opacity duration-500 group-data-live/road:opacity-40 group-data-live/road:group-data-reached:opacity-100 md:col-span-2 md:row-start-1 md:max-w-xl lg:max-w-2xl ${textPlace}`}
                >
                  <StepTitle className="font-display text-3xl leading-none font-extrabold tracking-tight text-balance md:text-4xl lg:text-5xl xl:text-6xl">
                    {title}
                  </StepTitle>
                  <p className="mt-4 text-lg leading-relaxed lg:mt-6 lg:text-xl lg:leading-relaxed">
                    {text}
                  </p>
                </div>
                <div
                  className={`mt-8 w-40 transition-opacity duration-500 group-data-live/road:opacity-40 group-data-live/road:group-data-reached:opacity-100 md:row-start-1 md:mt-0 md:w-52 md:justify-self-center lg:w-72 xl:w-88 ${
                    left
                      ? "md:col-start-1 md:-translate-x-6"
                      : "md:col-start-3 md:translate-x-6"
                  }`}
                >
                  <StepArt index={index} />
                </div>
              </li>
            );
          })}
        </ol>
      </Road>
    </section>
  );
}
