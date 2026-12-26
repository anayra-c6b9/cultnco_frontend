export type Testimonial = {
  company: string;
  quote: string;
  person: string;
  role: string;
};

// PLACEHOLDERS: replace with real clients and their real words before launch.
export const TESTIMONIALS: Testimonial[] = [
  {
    company: "Company one",
    quote:
      "Placeholder. A client's words go here, ideally about what changed for their business after working with you.",
    person: "Client name",
    role: "Founder",
  },
  {
    company: "Company two",
    quote:
      "Placeholder. Short quotes work best. One clear result is stronger than a long list of compliments.",
    person: "Client name",
    role: "Marketing manager",
  },
  {
    company: "Company three",
    quote:
      "Placeholder. Ask for a real number here, like growth in followers, reach, enquiries or sales.",
    person: "Client name",
    role: "Owner",
  },
  {
    company: "Company four",
    quote:
      "Placeholder. A quote about what your team is like to work with helps new clients feel at ease.",
    person: "Client name",
    role: "Director",
  },
  {
    company: "Company five",
    quote:
      "Placeholder. A client who came back for a second project is a great person to quote.",
    person: "Client name",
    role: "Brand lead",
  },
];
