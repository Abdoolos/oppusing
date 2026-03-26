import PageHero from "@/components/PageHero";
import Testimonials from "@/components/Testimonials";
import CallToAction from "@/components/CallToAction";

export default function TestimonialPage() {
  return (
    <>
      <PageHero
        title="Tilbakemeldinger"
        breadcrumbs={[
          { label: "Hjem", href: "/" },
          { label: "Tilbakemeldinger", href: "/tilbakemeldinger" },
        ]}
      />
      <Testimonials margin="180px 0" />
      <CallToAction />
    </>
  );
}
