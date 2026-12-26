export type Study = {
  /** One or two sentences under the title. */
  summary: string;
  year: string;
  /** What you made, e.g. ["Logo", "Packaging"]. */
  made: string[];
  /** What the client needed. */
  brief: string;
  /** What you did about it, and why. */
  idea: string;
  results: { value: string; label: string }[];
  quote?: { text: string; person: string; role: string };
  /** Pictures in /public. The first is shown wide. Without any, drawings show. */
  gallery?: string[];
};

export type Work = {
  /** The page address: "cafe-name" becomes /our-works/cafe-name. */
  slug: string;
  title: string;
  service: string;
  /** A picture in /public, e.g. "/works/cafe.jpg". Without one, a drawing shows. */
  image?: string;
  /** The project's story. Without one, its page shows PLACEHOLDER_STUDY. */
  study?: Study;
};

// PLACEHOLDERS: replace these with your real projects. The first six also
// show on the homepage. The filter on Our Works is made from the services.
export const WORKS: Work[] = [
  { slug: "project-one", title: "Project one", service: "Branding" },
  { slug: "project-two", title: "Project two", service: "Social media" },
  { slug: "project-three", title: "Project three", service: "Print" },
  { slug: "project-four", title: "Project four", service: "Digital marketing" },
  { slug: "project-five", title: "Project five", service: "Media production" },
  { slug: "project-six", title: "Project six", service: "Print" },
  {
    slug: "project-seven",
    title: "Project seven",
    service: "Digital marketing",
  },
  { slug: "project-eight", title: "Project eight", service: "Rebranding" },
  { slug: "project-nine", title: "Project nine", service: "Media production" },
  { slug: "project-ten", title: "Project ten", service: "Branding" },
];

// Shown on every project page that has no study of its own yet. Those pages
// are also hidden from Google. Copy this into a project to start its story.
export const PLACEHOLDER_STUDY: Study = {
  summary:
    "Placeholder. Say who the client is and what changed for them, in one or two sentences.",
  year: "Year",
  made: ["First thing", "Second thing", "Third thing"],
  brief:
    "Placeholder. What was the client struggling with? Describe the problem the way they told it to you, before any design talk.",
  idea: "Placeholder. What was the one idea behind the work, and why was it right for them? Then say what you made to bring it to life.",
  results: [
    { value: "00%", label: "A real result, like growth in enquiries" },
    { value: "00k", label: "Another one, like people reached" },
    { value: "0x", label: "One more, like return on ad spend" },
  ],
  quote: {
    text: "Placeholder. The client's own words about the result go here.",
    person: "Client name",
    role: "Role, Company",
  },
};
