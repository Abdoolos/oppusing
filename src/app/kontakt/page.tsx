import PageHero from "@/components/PageHero";
import Contact from "@/components/Contact";
import CallToAction from "@/components/CallToAction";

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Kontakt oss"
        breadcrumbs={[
          { label: "Hjem", href: "/" },
          { label: "Kontakt", href: "/kontakt" },
        ]}
      />
      <Contact />
      <CallToAction />
    </>
  );
}
