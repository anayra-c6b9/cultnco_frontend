const TEXT =
  "Real results come from marketing that turns attention into growth. We build momentum across social media and turn targeted ads into sales you can see for yourself.";
const HIGHLIGHT = ["attention", "growth.", "sales"];

/** One big sentence. Its words light up as you scroll (see globals.css). */
export default function Statement({ text = TEXT, highlight = HIGHLIGHT }) {
  return (
    <section className="px-4 py-28 md:px-8 md:py-48">
      <p className="light-up mx-auto max-w-5xl font-display text-3xl leading-[1.25] font-bold tracking-tight md:text-5xl lg:text-6xl lg:leading-[1.2]">
        {text.split(" ").map((word, index) => (
          <span key={index} style={{ "--i": index } as React.CSSProperties}>
            {highlight.includes(word) ? (
              <span className="bg-brand box-decoration-clone px-[0.15em] text-black">
                {word}
              </span>
            ) : (
              word
            )}{" "}
          </span>
        ))}
      </p>
    </section>
  );
}
