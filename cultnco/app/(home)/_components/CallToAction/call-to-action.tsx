import Link from "next/link";
import LogoMark from "@/app/_components/logo-mark";

export default function CallToAction() {
  return (
    <section className="relative overflow-hidden bg-brand px-4 py-28 text-black md:px-8 md:py-44">
      <svg
        viewBox="0 0 282 225"
        aria-hidden="true"
        className="absolute -right-[30vw] -bottom-[14vw] w-[95vw] opacity-10 md:-right-[2vw] md:-bottom-[3vw] md:w-[46vw] md:opacity-100"
      >
        <LogoMark dot="#ffffff" />
      </svg>
      <div className="relative max-w-3xl">
        <h2 className="font-display text-5xl leading-none font-extrabold tracking-tight text-balance md:text-7xl">
          Your next chapter starts here.
        </h2>
        <div className="mt-6 max-w-xl space-y-4 text-lg md:text-xl">
          <p>
            From digital culture and social media trends to brand strategy,
            creative campaigns and marketing.
          </p>
          <p>
            Explore with us to do what moves people, shapes conversation and
            influences your brand&apos;s growth.
          </p>
        </div>
        <Link
          href="/contacts"
          className="mt-10 inline-block rounded-full bg-black px-9 py-5 text-lg font-semibold text-white transition-transform hover:scale-105"
        >
          Contact us
        </Link>
      </div>
    </section>
  );
}
