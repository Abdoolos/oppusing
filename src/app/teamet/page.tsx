import PageHero from "@/components/PageHero";
import Team from "@/components/Team";
import CallToAction from "@/components/CallToAction";

const allMembers = [
  { name: "Erik Hansen", role: "Daglig leder", image: "/img/team-1.jpg" },
  { name: "Maria Olsen", role: "Prosjektleder", image: "/img/team-2.jpg" },
  { name: "Lars Berg", role: "Seniormaler", image: "/img/team-3.jpg" },
  { name: "Kari Nordmann", role: "Interiørdesigner", image: "/img/team-2.jpg" },
  { name: "Jonas Lie", role: "Fargerådgiver", image: "/img/team-3.jpg" },
  { name: "Ingrid Dahl", role: "Kundeansvarlig", image: "/img/team-1.jpg" },
  { name: "Per Nilsen", role: "Maler", image: "/img/team-3.jpg" },
  { name: "Sofie Vik", role: "Maler", image: "/img/team-1.jpg" },
  { name: "Thomas Lund", role: "Lærling", image: "/img/team-2.jpg" },
];

export default function TeamPage() {
  return (
    <>
      <PageHero
        title="Teamet"
        breadcrumbs={[
          { label: "Hjem", href: "/" },
          { label: "Teamet", href: "/teamet" },
        ]}
      />
      <Team members={allMembers} />
      <CallToAction />
    </>
  );
}
