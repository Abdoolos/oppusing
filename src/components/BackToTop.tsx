"use client";

import { useState, useEffect } from "react";
import { BsArrowUp } from "react-icons/bs";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      className="back-to-top btn btn-secondary btn-lg-square rounded-full"
      aria-label="Tilbake til toppen"
    >
      <BsArrowUp />
    </button>
  );
}
