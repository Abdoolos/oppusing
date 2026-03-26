import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <div className="py-12 lg:py-20">
      <div className="max-w-[1140px] mx-auto px-4">
        {/* First Row */}
        <div className="flex flex-wrap mb-3 lg:mb-0">
          <div className="w-full lg:w-1/2 lg:my-10 lg:py-10">
            <div className="about-start p-8 lg:p-12" style={{ backgroundColor: "#1B3A5C" }}>
              <h1 className="text-3xl lg:text-4xl font-bold mb-4" style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", color: "var(--accent)", letterSpacing: "0.02em" }}>
                Velkommen til Oppusing Team
              </h1>
              <p style={{ color: "#FFFFFF", lineHeight: 1.8, textShadow: "0 2px 6px rgba(0,0,0,0.7)" }}>
                Vi er et profesjonelt malerfirma med lang erfaring innen innendørs og utendørs maling. Vårt dedikerte team leverer resultater av høyeste kvalitet, og vi er stolte av å forvandle hjem og næringsbygg med farger som varer.
              </p>
              <Link href="/kontakt" className="btn btn-secondary rounded-pill py-3 px-8 mt-4 no-underline">
                Kontakt oss
              </Link>
            </div>
          </div>
          <div className="w-full lg:w-1/2 relative" style={{ minHeight: "400px" }}>
            <Image
              src="/img/g2 (2).png"
              alt="Om Painter"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Second Row */}
        <div className="flex flex-wrap">
          <div className="w-full lg:w-1/2 relative" style={{ minHeight: "400px" }}>
            <Image
              src="/img/g3.png"
              alt="Hvorfor velge oss"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="w-full lg:w-1/2 lg:my-10 lg:py-10">
            <div className="about-end p-8 lg:p-12" style={{ backgroundColor: "#1B3A5C" }}>
              <h1 className="text-3xl lg:text-4xl font-bold mb-4" style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", color: "var(--accent)", letterSpacing: "0.02em" }}>
                Hvorfor velge oss?
              </h1>
              <p style={{ color: "#FFFFFF", lineHeight: 1.8, textShadow: "0 2px 6px rgba(0,0,0,0.7)" }}>
                Med mange års erfaring i bransjen tilbyr vi kvalitetsarbeid til konkurransedyktige priser. Vi bruker kun de beste materialene og sikrer at hvert prosjekt fullføres med presisjon og profesjonalitet.
              </p>
              <Link href="/kontakt" className="btn btn-secondary rounded-pill py-3 px-8 mt-4 no-underline">
                Få et tilbud
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
