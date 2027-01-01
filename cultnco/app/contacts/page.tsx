import type { Metadata } from "next";
import { EMAIL } from "@/app/_components/contact-details";
import EnquiryForm from "./_components/enquiry-form";
import ScratchCard from "./_components/scratch-card";

export const metadata: Metadata = {
  title: "Contacts | Cultnco",
  description:
    "Tell Cultnco about your brand. Send an enquiry or email us about branding, social media, marketing, media production and print.",
  alternates: {
    canonical: "/contacts",
  },
};

const NEXT = [
  "We read it ourselves. There are two of us, so it won't get lost.",
  "We write back with questions, or a time to talk.",
  "We suggest a plan, and you decide.",
];

export default function Contacts() {
  return (
    <main>
      <section className="grid items-center gap-16 px-4 pt-12 pb-20 md:px-8 md:pt-16 md:pb-28 lg:grid-cols-[2fr_3fr]">
        <div className="max-lg:order-last">
          <ScratchCard />
        </div>
        <div>
          <h1 className="font-display text-[13vw] leading-[0.95] font-extrabold tracking-[-0.045em] lg:text-[7.5vw]">
            Let&apos;s get you <br />
            started
            <span className="ml-[0.06em] inline-block size-[0.19em] rounded-full bg-brand" />
          </h1>
          <p className="mt-8 text-lg leading-relaxed text-pretty text-foreground/80 sm:text-2xl sm:leading-relaxed md:text-3xl md:leading-relaxed lg:max-w-lg lg:text-xl lg:leading-relaxed">
            A new brand, a tired one, or a feed that needs waking up. Tell us
            where you are and we&apos;ll work out the rest together.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-6">
            <a
              href="#enquiry"
              className="rounded-full bg-foreground px-8 py-5 text-lg font-semibold text-background transition-colors hover:bg-brand hover:text-black"
            >
              Send an enquiry
            </a>
            <p className="text-lg">
              or mail us at{" "}
              <a
                href={`mailto:${EMAIL}`}
                className="font-semibold underline decoration-brand decoration-2 underline-offset-4"
              >
                {EMAIL}
              </a>
            </p>
          </div>
        </div>
      </section>

      <section
        id="enquiry"
        className="grid scroll-mt-16 gap-14 px-4 py-20 md:px-8 md:py-28 lg:grid-cols-[2fr_3fr] lg:gap-16"
      >
        <div>
          <h2 className="font-display text-5xl leading-none font-extrabold tracking-tight md:text-7xl">
            Tell us everything
          </h2>
          <h3 className="mt-10 text-lg font-semibold md:mt-14">
            What happens next
          </h3>
          <ol className="mt-4 space-y-4 text-lg leading-relaxed text-foreground/80 md:text-xl md:leading-relaxed lg:max-w-md lg:text-lg lg:leading-relaxed">
            {NEXT.map((step, index) => (
              <li key={step} className="flex gap-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand text-base font-bold text-black">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>
        <EnquiryForm />
      </section>
    </main>
  );
}
