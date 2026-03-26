import PageHero from "@/components/PageHero";
import About from "@/components/About";
import Quote from "@/components/Quote";
import Team from "@/components/Team";
import CallToAction from "@/components/CallToAction";

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Om oss"
        breadcrumbs={[
          { label: "Hjem", href: "/" },
          { label: "Om oss", href: "/om-oss" },
        ]}
      />
      <About />
      <Quote />
      <Team />
      <CallToAction />
    </>
  );
}
