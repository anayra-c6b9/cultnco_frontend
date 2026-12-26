import {
  BrandingArt,
  MarketingArt,
  MediaArt,
  PrintArt,
  RebrandArt,
  SocialArt,
} from "./illustrations";

// --card is the card's background, for parts of a drawing that "cut out".
const soft =
  "bg-(--card) [--accent:var(--color-brand)] [--card:color-mix(in_srgb,var(--foreground)_8%,var(--background))]";
const solid =
  "bg-(--card) text-background [--accent:var(--color-brand)] [--card:var(--foreground)]";
const yellow =
  "bg-(--card) text-black [--accent:#fff] [--card:var(--color-brand)]";

const SERVICES = [
  {
    title: "Branding and identity",
    text: "Logo, colors, type and voice, built to be recognised at a glance.",
    Art: BrandingArt,
    className: `${soft} md:col-span-2`,
  },
  {
    title: "Rebranding",
    text: "Keep what people love and lose what holds you back.",
    Art: RebrandArt,
    className: yellow,
  },
  {
    title: "Social media management",
    text: "Planning, posting and replying, so your feed never goes quiet.",
    Art: SocialArt,
    className: solid,
  },
  {
    title: "Digital marketing",
    text: "Targeted ads and campaigns that bring in customers as well as clicks.",
    Art: MarketingArt,
    className: `${soft} md:col-span-2`,
  },
  {
    title: "Creative and media production",
    text: "Photos, videos and reels, from the first idea to the final cut.",
    Art: MediaArt,
    className: `${solid} md:col-span-2`,
  },
  {
    title: "Print and offline branding",
    text: "Cards, posters, packaging and signs that feel like you.",
    Art: PrintArt,
    className: yellow,
  },
];

export default function Services() {
  return (
    <section className="px-4 py-20 md:px-8">
      <h2 className="mb-12 font-display text-5xl font-extrabold tracking-tight md:text-7xl">
        What we do
      </h2>
      <ul className="grid gap-4 md:grid-cols-3">
        {SERVICES.map(({ title, text, Art, className }) => (
          <li
            key={title}
            className={`group flex min-h-105 flex-col justify-between gap-8 overflow-hidden rounded-3xl p-6 md:p-8 ${className}`}
          >
            <div className="h-56 md:h-60">
              <Art />
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
                {title}
              </h3>
              <p className="mt-2 max-w-md text-lg opacity-75">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
