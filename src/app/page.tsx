import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Quote from "@/components/Quote";
import Team from "@/components/Team";
import Testimonials from "@/components/Testimonials";
import Blog from "@/components/Blog";
import CallToAction from "@/components/CallToAction";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Quote />
      <Team />
      <Testimonials />
      <Blog />
      <CallToAction />
    </>
  );
}
