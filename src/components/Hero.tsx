"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const BRAND_COLOR = "#B07C4F";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const brushRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      if (revealRef.current) {
        revealRef.current.style.clipPath = "inset(0 0% 0 0)";
        (revealRef.current.style as unknown as Record<string, string>)["webkitClipPath"] = "inset(0 0% 0 0)";
      }
      if (brushRef.current) brushRef.current.style.display = "none";
      if (textRef.current) textRef.current.style.opacity = "1";
      return;
    }

    const tl = gsap.timeline({ delay: 0.4 });

    // Stage 1: Brush moves left → right using x transform (GPU-accelerated for mobile)
    tl.fromTo(
      brushRef.current,
      { x: 0 },
      {
        x: () => window.innerWidth + 120,
        duration: 1.5,
        ease: "power1.inOut",
      },
      0
    );

    // Reveal grows in sync using webkitClipPath + clipPath for mobile Safari
    tl.fromTo(
      revealRef.current,
      {
        clipPath: "inset(0 100% 0 0)",
        webkitClipPath: "inset(0 100% 0 0)",
      },
      {
        clipPath: "inset(0 0% 0 0)",
        webkitClipPath: "inset(0 0% 0 0)",
        duration: 1.5,
        ease: "power1.inOut",
      },
      0
    );

    // Stage 2: Brush fades out as it exits right
    tl.to(
      brushRef.current,
      { opacity: 0, duration: 0.3 },
      1.2
    );

    // Stage 3: Text subtle glow finish
    tl.fromTo(
      textRef.current,
      { opacity: 0.85 },
      { opacity: 1, duration: 0.6, ease: "power2.out" },
      1.5
    );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div
      ref={heroRef}
      className="relative overflow-hidden flex items-center justify-center"
      style={{
        height: "100dvh",
        minHeight: "500px",
        backgroundColor: "var(--light)",
        marginBottom: "90px",
      }}
    >
      {/* Brush stroke + text — revealed progressively via clipPath */}
      <div
        ref={revealRef}
        className="absolute inset-0 flex items-center justify-center"
        style={{
          clipPath: "inset(0 100% 0 0)",
          WebkitClipPath: "inset(0 100% 0 0)",
          zIndex: 1,
          willChange: "clip-path",
        }}
      >
        {/* SVG brush stroke background — full width, centered, covers entire text */}
        <svg
          className="absolute w-full"
          style={{
            top: "50%",
            transform: "translateY(-50%)",
            height: "clamp(180px, 40vw, 400px)",
          }}
          viewBox="0 0 1200 400"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,60 C40,25 100,5 200,30 C320,60 380,75 500,55 C620,35 700,15 850,35 C1000,55 1060,80 1120,60 C1160,45 1185,35 1200,45 L1200,350 C1185,365 1160,370 1120,355 C1060,335 1000,320 850,345 C700,370 620,385 500,360 C380,335 320,310 200,340 C100,365 40,375 0,355 Z"
            fill={BRAND_COLOR}
          />
          <path
            d="M0,60 C40,25 100,5 200,30 C320,60 380,75 500,55 C620,35 700,15 850,35 C1000,55 1060,80 1120,60 C1160,45 1185,35 1200,45 L1200,350 C1185,365 1160,370 1120,355 C1060,335 1000,320 850,345 C700,370 620,385 500,360 C380,335 320,310 200,340 C100,365 40,375 0,355 Z"
            fill="rgba(255,255,255,0.06)"
          />
        </svg>

        {/* Logo text on top of brush stroke */}
        <div ref={textRef} className="relative flex flex-col items-center px-6" style={{ zIndex: 2, opacity: 0.85 }}>
          <h1
            className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-9xl text-center"
            style={{
              color: "#FFFFFF",
              fontFamily: "var(--font-playfair), 'Playfair Display', serif",
              fontWeight: 800,
              textShadow: "0 3px 20px rgba(0,0,0,0.3)",
              letterSpacing: "0.03em",
              lineHeight: 1.1,
              margin: 0,
            }}
          >
            Oppusing Team
          </h1>
          <span
            className="text-[10px] sm:text-xs md:text-sm lg:text-base tracking-[0.25em] sm:tracking-[0.3em] uppercase mt-3 sm:mt-4"
            style={{
              color: "rgba(255,255,255,0.85)",
              fontFamily: "'Roboto', sans-serif",
              fontWeight: 400,
            }}
          >
            Profesjonelt Malerfirma
          </span>
        </div>
      </div>

      {/* Paintbrush icon — moves from left to right (GPU-accelerated transform) */}
      <div
        ref={brushRef}
        className="absolute"
        style={{
          top: "50%",
          left: "-120px",
          transform: "translateY(-50%) translateZ(0)",
          zIndex: 3,
          filter: "drop-shadow(0 4px 16px rgba(0,0,0,0.25))",
          willChange: "transform, opacity",
        }}
      >
        <div
          className="w-[60px] h-[60px] sm:w-[80px] sm:h-[80px] md:w-[110px] md:h-[110px]"
          style={{
            backgroundColor: BRAND_COLOR,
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
      </div>
    </div>
  );
}
