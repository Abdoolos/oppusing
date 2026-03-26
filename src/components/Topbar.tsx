"use client";

import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, FaYoutube } from "react-icons/fa";
import { BsTelephone, BsEnvelope } from "react-icons/bs";

export default function Topbar() {
  return (
    <div className="hidden lg:block" style={{ backgroundColor: "var(--primary)" }}>
      <div className="max-w-[1140px] mx-auto px-4">
        <div className="flex flex-wrap items-center">
          <div className="w-1/2 text-left mb-0">
            <div className="inline-flex items-center">
              <a
                className="py-2 pr-3 text-dark no-underline"
                href="tel:+4712345678"
                style={{ borderRight: "1px solid rgba(47,42,37,0.2)", color: "var(--dark)" }}
              >
                <BsTelephone className="inline mr-2" style={{ color: "var(--secondary)" }} />
                +47 123 45 678
              </a>
              <a className="py-2 px-3 no-underline" href="mailto:info@painter.no" style={{ color: "var(--dark)" }}>
                <BsEnvelope className="inline mr-2" style={{ color: "var(--secondary)" }} />
                info@painter.no
              </a>
            </div>
          </div>
          <div className="w-1/2 text-right">
            <div className="inline-flex items-center">
              {[FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram].map((Icon, i) => (
                <a
                  key={i}
                  className="py-2 px-3 no-underline"
                  href="#"
                  style={{ borderRight: "1px solid rgba(47,42,37,0.2)", color: "var(--dark)" }}
                >
                  <Icon style={{ color: "var(--secondary)" }} />
                </a>
              ))}
              <a className="py-2 pl-3 no-underline" href="#" style={{ color: "var(--dark)" }}>
                <FaYoutube style={{ color: "var(--secondary)" }} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
