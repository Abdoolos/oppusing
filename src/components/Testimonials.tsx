"use client";

import { useState } from "react";
import Image from "next/image";
import { FaQuoteLeft } from "react-icons/fa";
import { BsArrowLeft, BsArrowRight } from "react-icons/bs";

const testimonials = [
  {
    text: "Painter gjorde en fantastisk jobb med å male hele huset vårt. Teamet var profesjonelt, punktlig og resultatet overgikk alle forventninger. Vi anbefaler dem varmt til alle som trenger maletjenester.",
    name: "Anna Johansen",
    role: "Huseier",
    image: "/img/testimonial-1.jpg",
  },
  {
    text: "Vi har brukt Painter til flere prosjekter på kontoret vårt. Kvaliteten er konsekvent høy, og de er alltid fleksible med tidsskjemaet. Et pålitelig og dyktig malerfirma som vi gjerne bruker igjen.",
    name: "Ole Nordmann",
    role: "Kontorsjef",
    image: "/img/testimonial-2.jpg",
  },
];

interface TestimonialsProps {
  margin?: string;
}

export default function Testimonials({ margin = "90px 0" }: TestimonialsProps) {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  const t = testimonials[current];

  return (
    <div className="bg-testimonial py-12 lg:py-20" style={{ backgroundColor: "var(--primary)", margin }}>
      <div className="max-w-[1140px] mx-auto px-4 py-8">
        <div className="flex justify-end">
          <div className="w-full lg:w-1/2">
            <h1 className="text-3xl lg:text-4xl font-bold mb-6" style={{ fontFamily: "'Roboto Condensed', sans-serif" }}>
              Tilbakemeldinger
            </h1>
            <div>
              <p className="text-lg font-normal" style={{ color: "var(--dark)" }}>
                <FaQuoteLeft className="inline mr-3" style={{ color: "var(--secondary)" }} />
                {t.text}
              </p>
              <div className="flex items-center mt-4">
                <Image
                  src={t.image}
                  alt={t.name}
                  width={60}
                  height={60}
                  className="p-0.5"
                  style={{ backgroundColor: "var(--secondary)" }}
                />
                <div className="pl-3">
                  <h3 className="text-xl font-bold">{t.name}</h3>
                  <span className="uppercase text-sm">{t.role}</span>
                </div>
              </div>
            </div>
            <div className="flex mt-8">
              <button onClick={prev} className="testimonial-nav-btn" aria-label="Forrige">
                <BsArrowLeft />
              </button>
              <button onClick={next} className="testimonial-nav-btn" aria-label="Neste">
                <BsArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
