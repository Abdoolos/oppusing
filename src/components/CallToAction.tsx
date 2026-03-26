import Link from "next/link";

export default function CallToAction() {
  return (
    <div className="bg-call-to-action py-12 lg:py-20" style={{ backgroundColor: "var(--secondary)", marginTop: "90px" }}>
      <div className="max-w-[1140px] mx-auto px-4 py-8">
        <div className="flex justify-start">
          <div className="w-full lg:w-1/2">
            <h1 className="text-3xl lg:text-4xl font-bold mb-4" style={{ fontFamily: "'Roboto Condensed', sans-serif" }}>
              Har du et prosjekt?
            </h1>
            <p className="text-lg font-normal" style={{ color: "var(--dark)" }}>
              Enten det er et lite rom eller et stort næringsbygg, er vi klare til å hjelpe. Ta kontakt med oss i dag for en uforpliktende samtale om ditt neste maleprosjekt.
            </p>
            <Link href="/kontakt" className="btn btn-secondary rounded-pill py-3 px-8 mt-4 no-underline">
              Kontakt oss
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
