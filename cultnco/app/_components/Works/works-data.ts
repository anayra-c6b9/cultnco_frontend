import type { StaticImageData } from "next/image";
import bitesColors from "@/public/works/bites-on-top/logo-colors.png";
import bitesLogo from "@/public/works/bites-on-top/logo.png";
import bitesMenu from "@/public/works/bites-on-top/menu.png";
import shellyLogo from "@/public/works/dj-shelly/logo.png";
import shellyChrome from "@/public/works/dj-shelly/poster-chrome.png";
import shellyPink from "@/public/works/dj-shelly/poster-pink.png";
import litwitsMore from "@/public/works/litwits/more-posters.png";
import litwitsPosters from "@/public/works/litwits/posters.png";
import shivauraLogo from "@/public/works/shivaura-mortgage/logo.png";
import shivauraDubai from "@/public/works/shivaura-mortgage/reel-dubai.png";
import shivauraUae from "@/public/works/shivaura-mortgage/reel-uae.png";

export type Picture = {
  src: StaticImageData;
  /** What the picture shows, for screen readers and Google. */
  alt: string;
  /** The color around it. Without one, the project's color. */
  background?: string;
};

export type Review = {
  text: string;
  person: string;
  role: string;
  /** Dummy words. Delete this line once the client's real words are in. */
  sample?: true;
};

export type Work = {
  /** The page address: "cafe-name" becomes /our-works/cafe-name. */
  slug: string;
  title: string;
  service: string;
  /** The project's own color, dark enough for white text. */
  color: string;
  /** Shown on the cards and at the top of the project's page. */
  cover: Picture;
  /** One or two sentences under the title. */
  summary: string;
  year?: string;
  /** What you made, e.g. ["Logo", "Packaging"]. */
  made: string[];
  /** What the client needed. */
  brief: string;
  /** What you did about it, and why. */
  idea: string;
  gallery: Picture[];
  /** Real numbers only. Without any, the page leaves this part out. */
  results?: { value: string; label: string }[];
  review?: Review;
};

// The first six also show on the homepage. The filter on Our Works is made
// from the services.
export const WORKS: Work[] = [
  {
    slug: "bites-on-top",
    title: "Bites on Top",
    service: "Branding",
    color: "#111c86",
    cover: { src: bitesLogo, alt: "Bites on Top logo, a hand holding a burger" },
    summary:
      "A growing café startup in Delhi. We are building its brand with the team, from the ground up.",
    made: ["Brand strategy", "Visual identity", "Creative direction", "Marketing"],
    brief:
      "A new café needs more than good food. Bites on Top wanted its own character and its own space in the market, on a foundation it can grow on.",
    idea: "One distinct identity and one clear voice, on everything the café touches. We define how the brand looks and speaks, then develop ideas that connect with its audience. The work is still going.",
    gallery: [
      {
        src: bitesMenu,
        alt: "Bites on Top menu with hand-drawn dishes in blue",
        background: "#fdfcc4",
      },
      { src: bitesColors, alt: "Bites on Top logo in four color versions" },
    ],
    review: {
      text: "They treated our small café like a big brand from day one. Now the logo, the menu and the way we talk all feel like us.",
      person: "Client name",
      role: "Founder, Bites on Top",
      sample: true,
    },
  },
  {
    slug: "dj-shelly",
    title: "DJ Shelly",
    service: "Digital marketing",
    color: "#c2185b",
    cover: { src: shellyLogo, alt: "DJ Shelly name logo with a star" },
    summary:
      "We are DJ Shelly's digital marketing and brand growth partner, from her logo to her ads.",
    made: [
      "Logo",
      "Visual identity",
      "Portfolio",
      "Social media management",
      "Content strategy",
      "Paid advertising",
    ],
    brief:
      "DJ Shelly needed a strong, consistent brand, and a way to reach the right audience on every platform.",
    idea: "Make her recognizable before the music starts. We crafted her logo, portfolio, visual identity and creatives, and we manage her social media, community and paid ads. It is an ongoing collaboration.",
    gallery: [
      {
        src: shellyPink,
        alt: "Pink Techno Bolly Night poster with DJ Shelly at the decks",
        background: "#1c1c1c",
      },
      {
        src: shellyChrome,
        alt: "Black and chrome Techno Bolly Night poster with DJ Shelly",
      },
    ],
    review: {
      text: "They got my sound before they designed anything. My posters, my page and my logo finally look like the same artist.",
      person: "Client name",
      role: "DJ and music producer",
      sample: true,
    },
  },
  {
    slug: "shivaura-mortgage",
    title: "Shivaura Mortgage",
    service: "Social media",
    color: "#0a0a0a",
    cover: { src: shivauraLogo, alt: "Shivaura Mortgage logo in gold on black" },
    summary:
      "A mortgage company in Dubai. We gave it a consistent voice and content people want to watch.",
    made: [
      "Content strategy",
      "Content planning",
      "Content calendar",
      "Reel production",
      "Creative direction",
    ],
    brief:
      "Shivaura Mortgage wanted a stronger digital presence, and a way to make mortgages engaging, accessible and relevant to its audience.",
    idea: "Balance industry expertise with a modern, audience-first approach. We took the content from ideation to execution: the plan, the calendar, the reels and the creative direction, all in one brand voice.",
    gallery: [
      {
        src: shivauraUae,
        alt: "Reel about buying a home, with the words In the UAE over Dubai towers",
        background: "#b98a2f",
      },
      {
        src: shivauraDubai,
        alt: "Reel with the word Dubai over the city's roads at night",
        background: "#1c1c1c",
      },
    ],
    review: {
      text: "Mortgages are not easy to make interesting. They made ours simple to follow, and we always knew what was going out next.",
      person: "Client name",
      role: "Marketing lead, Shivaura Mortgage",
      sample: true,
    },
  },
  {
    slug: "litwits",
    title: "Litwits",
    service: "Social media",
    color: "#9c1016",
    cover: {
      src: litwitsPosters,
      alt: "Four Litwits posters for essay, debate and writing competitions",
    },
    summary:
      "An educational training platform that connects students across countries and cultures.",
    made: [
      "Graphic design",
      "Social media creatives",
      "Content ideation",
      "Creative direction",
      "Visual communication",
    ],
    brief:
      "Litwits wanted to show students what an international community can open up for them, from global connections to working together across cultures.",
    idea: "Make it feel youthful, inclusive and globally connected. We developed visual creatives and communication concepts for students who want to learn and collaborate beyond borders.",
    gallery: [
      {
        src: litwitsMore,
        alt: "Four more Litwits posters for debate, travel writing and essay competitions",
        background: "#f3e3cc",
      },
    ],
    review: {
      text: "Our students are young and curious, and the designs finally speak their language. Every idea came back clearer than we sent it.",
      person: "Client name",
      role: "Program lead, Litwits",
      sample: true,
    },
  },
];

/** Sample reviews only show while developing, never on the real site. */
export function reviewOf({ review }: Work) {
  if (review?.sample && process.env.NODE_ENV === "production") return undefined;
  return review;
}
