import PageHero from "@/components/PageHero";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import About from "@/components/About";
import CallToAction from "@/components/CallToAction";

export default function ServicePage() {
  return (
    <>
      <PageHero
        title="Våre tjenester"
        breadcrumbs={[
          { label: "Hjem", href: "/" },
          { label: "Tjenester", href: "/tjenester" },
        ]}
      />
      <Services />
      <Testimonials />
      <About />
      <CallToAction />
    </>
  );
}
