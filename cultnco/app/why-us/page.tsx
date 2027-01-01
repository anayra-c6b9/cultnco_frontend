import type { Metadata } from "next";
import CallToAction from "@/app/(home)/_components/CallToAction/call-to-action";
import Plan from "./_components/plan";

export const metadata: Metadata = {
  title: "Why Us | Cultnco",
  description:
    "How Cultnco works, step by step: brand discovery, market research, strategy, branding and content, review and launch.",
  alternates: {
    canonical: "/why-us",
  },
};

export default function WhyUs() {
  return (
    <main>
      <Plan title="h1" />
      <CallToAction />
    </main>
  );
}
