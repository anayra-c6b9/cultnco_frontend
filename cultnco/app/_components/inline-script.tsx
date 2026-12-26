"use client";

// Runs a small script while the page's HTML is loading, before React starts.
// In the browser React sees it as plain text, which avoids its script warning.
export default function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
