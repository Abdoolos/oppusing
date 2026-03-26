"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaMobileAlt } from "react-icons/fa";

const navLinks = [
  { href: "/", label: "Hjem" },
  { href: "/om-oss", label: "Om oss" },
  { href: "/tjenester", label: "Tjenester" },
];

const dropdownLinks = [
  { href: "/blogg", label: "Blogg" },
  { href: "/blogg/detaljer", label: "Blogginnlegg" },
  { href: "/teamet", label: "Teamet" },
  { href: "/tilbakemeldinger", label: "Tilbakemeldinger" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isDropdownActive = dropdownLinks.some((l) => pathname === l.href);

  return (
    <nav
      className={`flex flex-wrap items-center justify-between px-5 py-3 lg:py-0 shadow-sm ${isSticky ? "fixed top-0 left-0 right-0 z-50" : ""}`}
      style={{ backgroundColor: "var(--dark)" }}
    >
      <Link href="/" className="p-0 no-underline flex items-center gap-3">
        <div
          className="w-[36px] h-[36px] sm:w-[42px] sm:h-[42px]"
          style={{
            backgroundColor: "var(--secondary)",
            WebkitMaskImage: "url(/img/paintbrush.png)",
            WebkitMaskSize: "contain",
            WebkitMaskRepeat: "no-repeat",
            WebkitMaskPosition: "center",
            maskImage: "url(/img/paintbrush.png)",
            maskSize: "contain",
            maskRepeat: "no-repeat",
            maskPosition: "center",
          }}
        />
        <div className="flex flex-col leading-none">
          <span
            className="text-lg sm:text-xl"
            style={{
              fontFamily: "var(--font-playfair), 'Playfair Display', serif",
              fontWeight: 800,
              color: "var(--secondary)",
              letterSpacing: "0.06em",
            }}
          >
            OPPUSING
          </span>
          <span
            className="text-[9px] sm:text-[10px] tracking-[0.35em] uppercase"
            style={{
              fontFamily: "'Roboto', sans-serif",
              fontWeight: 400,
              color: "var(--primary)",
              marginTop: "2px",
            }}
          >
            TEAM
          </span>
        </div>
      </Link>

      <button
        className="lg:hidden text-white border border-gray-500 rounded px-3 py-2"
        onClick={() => setIsOpen(!isOpen)}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
        </svg>
      </button>

      <div className={`${isOpen ? "block" : "hidden"} w-full lg:flex lg:w-auto lg:items-center`}>
        <div className="flex flex-col lg:flex-row lg:ml-auto lg:py-0 lg:pr-4" style={{ borderRight: "5px solid var(--primary)" }}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`navbar-link ${pathname === link.href ? "active" : ""}`}
            >
              {link.label}
            </Link>
          ))}

          {/* Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              className={`navbar-link flex items-center gap-1 bg-transparent border-0 cursor-pointer ${isDropdownActive ? "active" : ""}`}
              onClick={() => setDropdownOpen(!dropdownOpen)}
              onMouseEnter={() => {
                if (window.innerWidth >= 992) setDropdownOpen(true);
              }}
            >
              Sider
              <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div
              className={`dropdown-menu ${dropdownOpen ? "show" : ""} lg:absolute lg:left-0 lg:top-full`}
              onMouseLeave={() => {
                if (window.innerWidth >= 992) setDropdownOpen(false);
              }}
            >
              {dropdownLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`dropdown-item ${pathname === link.href ? "active" : ""}`}
                  onClick={() => setDropdownOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <Link
            href="/kontakt"
            className={`navbar-link ${pathname === "/kontakt" ? "active" : ""}`}
          >
            Kontakt
          </Link>
        </div>

        <div className="hidden lg:flex items-center pl-4">
          <FaMobileAlt className="text-3xl mr-3" style={{ color: "var(--secondary)" }} />
          <div>
            <h5 className="text-sm mb-1" style={{ color: "var(--primary)" }}>Ring nå</h5>
            <h6 className="text-sm m-0 text-gray-200">+47 123 45 678</h6>
          </div>
        </div>
      </div>
    </nav>
  );
}
