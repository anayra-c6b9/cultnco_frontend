import Plan from "@/app/why-us/_components/plan";
import CallToAction from "./_components/CallToAction/call-to-action";
import Hero from "./_components/Hero/hero";
import Services from "./_components/Services/services";
import Statement from "./_components/Statement/statement";
import Testimonials from "./_components/Testimonials/testimonials";
import Works from "./_components/Works/works";
import { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main>
      <Hero />
      <Statement />
      <Services />
      <Works />
      <Testimonials />
      <Plan title="h2" />
      <CallToAction />
    </main>
  );
}
