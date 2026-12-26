export type Step = {
  title: string;
  text: string;
  /** Draws a dashed arrow back to the step before. Only screen readers get the text. */
  loop?: string;
};

export const STEPS: Step[] = [
  {
    title: "We listen",
    text: "You talk, we take notes. We learn what your business does, who it is for and what you need from us.",
  },
  {
    title: "We research and sketch",
    text: "We study your market, brainstorm, and turn the strongest ideas into rough prototypes.",
  },
  {
    title: "You see it early",
    text: "We show you the prototypes while they are still easy to change. You tell us what works and what doesn't.",
    loop: "Steps 2 and 3 can repeat until we agree on a direction.",
  },
  {
    title: "We build the strategy",
    text: "Now the direction becomes a plan: what to make, where it goes and in what order. Then we get to work.",
  },
  {
    title: "We lay the base",
    text: "We build the foundation, get the platforms ready and recheck everything before you see it.",
  },
  {
    title: "You review the real thing",
    text: "We sit down with you again and walk you through what we have built.",
  },
  {
    title: "We refine it",
    text: "We make the changes, then measure the work against what you asked for in step 1.",
    loop: "Steps 6 and 7 can repeat too.",
  },
  {
    title: "We go live",
    text: "You approve it, we publish it. No surprises, because you have seen it all along the way.",
  },
  {
    title: "We grow it",
    text: "Launch is not the finish line. We keep working to bring in attention, customers and sales.",
  },
];
