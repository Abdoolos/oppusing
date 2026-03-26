"use client";

import Link from "next/link";
import { FaAngleRight, FaMapMarkerAlt, FaEnvelope, FaPhoneAlt, FaTwitter, FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";

const services = [
  "Vanlig maling",
  "Veggmaling",
  "Gulvbelegg",
  "Graffitifjerning",
  "Muggfjerning",
  "Vinduspuss",
];

const quickLinks = [
  { label: "Hjem", href: "/" },
  { label: "Om oss", href: "/om-oss" },
  { label: "Tjenester", href: "/tjenester" },
  { label: "Teamet", href: "/teamet" },
  { label: "Blogg", href: "/blogg" },
  { label: "Kontakt", href: "/kontakt" },
];

const socialLinks = [
  { icon: FaTwitter, href: "#" },
  { icon: FaFacebookF, href: "#" },
  { icon: FaLinkedinIn, href: "#" },
  { icon: FaInstagram, href: "#" },
];

export default function Footer() {
  return (
    <>
      <div className="bg-footer text-gray-200 py-12 lg:py-20" style={{ backgroundColor: "var(--dark)" }}>
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Get In Touch */}
            <div>
              <h4 className="text-lg font-bold mb-2" style={{ color: "var(--primary)" }}>Kontakt oss</h4>
              <hr className="w-1/4 mb-4 border-2" style={{ borderColor: "var(--secondary)", opacity: 1 }} />
              <p className="mb-4 text-gray-300">Vi er alltid tilgjengelige for å hjelpe deg med ditt neste maleprosjekt.</p>
              <p className="mb-2 text-gray-300"><FaMapMarkerAlt className="inline mr-3" style={{ color: "var(--primary)" }} />Karl Johans gate 1, Oslo</p>
              <p className="mb-2 text-gray-300"><FaEnvelope className="inline mr-3" style={{ color: "var(--primary)" }} />info@painter.no</p>
              <p className="mb-0 text-gray-300"><FaPhoneAlt className="inline mr-3" style={{ color: "var(--primary)" }} />+47 123 45 678</p>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg font-bold mb-2" style={{ color: "var(--primary)" }}>Våre tjenester</h4>
              <hr className="w-1/4 mb-4 border-2" style={{ borderColor: "var(--secondary)", opacity: 1 }} />
              <div className="flex flex-col">
                {services.map((s, i) => (
                  <a key={i} className="text-gray-300 mb-2 no-underline hover:text-white transition" href="#">
                    <FaAngleRight className="inline mr-2" />{s}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-bold mb-2" style={{ color: "var(--primary)" }}>Hurtiglenker</h4>
              <hr className="w-1/4 mb-4 border-2" style={{ borderColor: "var(--secondary)", opacity: 1 }} />
              <div className="flex flex-col">
                {quickLinks.map((l) => (
                  <Link key={l.href} href={l.href} className="text-gray-300 mb-2 no-underline hover:text-white transition">
                    <FaAngleRight className="inline mr-2" />{l.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="text-lg font-bold mb-2" style={{ color: "var(--primary)" }}>Nyhetsbrev</h4>
              <hr className="w-1/4 mb-4 border-2" style={{ borderColor: "var(--secondary)", opacity: 1 }} />
              <form>
                <div className="flex">
                  <input
                    type="email"
                    className="form-control p-3 border-0 flex-1"
                    placeholder="Din e-post"
                  />
                  <button className="btn btn-primary px-4" type="submit">Meld på</button>
                </div>
              </form>
              <h6 className="mt-4 mb-3 text-sm font-bold" style={{ color: "var(--primary)" }}>Følg oss</h6>
              <div className="flex gap-2">
                {socialLinks.map(({ icon: Icon, href }, i) => (
                  <a
                    key={i}
                    href={href}
                    className="btn btn-secondary btn-lg-square rounded-full text-sm no-underline"
                    style={{ color: "#FFFFFF" }}
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="py-4" style={{ backgroundColor: "var(--primary)" }}>
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="mb-0 text-center md:text-left" style={{ color: "var(--dark)" }}>
              Copyright &copy; <a href="#" className="font-bold no-underline" style={{ color: "var(--dark)" }}>Oppusing Team</a>. Alle rettigheter forbeholdt.
            </p>
            <p className="mb-0 text-center md:text-right" style={{ color: "var(--dark)" }}>
              Designet av <a href="#" className="font-bold no-underline" style={{ color: "var(--dark)" }}>Abdoolos</a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
