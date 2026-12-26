import CallToAction from "./_components/CallToAction/call-to-action";
import Hero from "./_components/Hero/hero";
import Services from "./_components/Services/services";
import Statement from "./_components/Statement/statement";
import Testimonials from "./_components/Testimonials/testimonials";
import Works from "./_components/Works/works";

export default function Home() {
  return (
    <main>
      <Hero />
      <Statement />
      <Services />
      <Works />
      <Testimonials />
      <CallToAction />
    </main>
  );
}
