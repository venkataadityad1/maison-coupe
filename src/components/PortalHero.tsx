"use client";

import React, { useEffect, useRef, useState } from "react";

export function PortalHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;

    if (mq.matches) {
      rafId = requestAnimationFrame(() => {
        setReducedMotion(true);
        setProgress(1);
      });
      return () => cancelAnimationFrame(rafId);
    }

    const updateProgress = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const raw = -rect.top / scrollable;
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const p = reducedMotion ? 1 : progress;

  // Portal opening math (reversible, bound strictly to scroll progress p)
  const panelTranslate = p * 105; // % outward past own width (52% panels clear frame)
  const imageScale = 1.14 - p * 0.14; // 1.14 -> 1.00
  const duotoneOpacity = p * 0.28; // 0 -> 0.28

  // Signature portal title: scale UP + tighten tracking + split halves outward
  const titleScale = 1 + p * 0.22;
  const titleTracking = 0.12 - p * 0.15; // 0.12em -> -0.03em
  const halfTranslate = p * 44; // % outward

  // Two accent dots travelling from near center toward opposite corners
  const dotX = p * 42; // vw
  const dotY = p * 36; // vh

  // When shutter panels are closed (p < 0.28), ink is obsidian (#111214) on alabaster (#FAF8F5).
  // Once panels part to reveal the photograph, ink shifts to warm bone (#FAF8F5) for crisp contrast.
  const isRevealed = p > 0.28;

  return (
    <section
      ref={sectionRef}
      aria-label="Maison Delacroix Portal Hero"
      className="relative h-[250vh] bg-ground"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden isolate bg-ground">
        {/* 1. Full-bleed male bespoke tailoring image starting slightly overscaled */}
        <img
          src="/images/hero-male-atelier.jpg"
          alt="Maison Delacroix Automne-Hiver 2026 Male Bespoke Tailoring Campaign in Paris"
          style={{
            transform: `scale(${imageScale.toFixed(4)})`,
          }}
          className="absolute inset-0 w-full h-full object-cover object-center will-change-transform"
        />

        {/* 2. Duotone wash blending amber & teal at mix-blend-mode overlay */}
        <div
          aria-hidden="true"
          style={{
            opacity: duotoneOpacity,
            background: "linear-gradient(135deg, #C87424 0%, #235C63 100%)",
            mixBlendMode: "overlay",
          }}
          className="absolute inset-0 pointer-events-none"
        />

        {/* 3. Radial veil darkening edges once photo is revealed */}
        <div
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(circle at center, rgba(17,18,20,0.12) 20%, rgba(17,18,20,0.62) 100%)",
          }}
          className="absolute inset-0 pointer-events-none"
        />

        {/* 4. TWO solid alabaster panels meeting in the middle (begins CLOSED in light theme) */}
        <div
          aria-hidden="true"
          style={{
            transform: `translate3d(-${panelTranslate.toFixed(3)}%, 0, 0)`,
          }}
          className="absolute top-0 bottom-0 left-0 w-[52%] bg-ground will-change-transform pointer-events-none z-10"
        />
        <div
          aria-hidden="true"
          style={{
            transform: `translate3d(${panelTranslate.toFixed(3)}%, 0, 0)`,
          }}
          className="absolute top-0 bottom-0 right-0 w-[52%] bg-ground will-change-transform pointer-events-none z-10"
        />

        {/* 5. Two small accent dots starting near center and travelling to opposite corners */}
        <div
          aria-hidden="true"
          style={{
            transform: `translate3d(calc(-50% - ${dotX.toFixed(2)}vw), calc(-50% - 44px - ${dotY.toFixed(2)}vh), 0)`,
          }}
          className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full bg-amber z-20 pointer-events-none will-change-transform"
        />
        <div
          aria-hidden="true"
          style={{
            transform: `translate3d(calc(-50% + ${dotX.toFixed(2)}vw), calc(-50% + 44px + ${dotY.toFixed(2)}vh), 0)`,
          }}
          className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full bg-teal z-20 pointer-events-none will-change-transform"
        />

        {/* 6. Wordmark on top, split into two spans on one line */}
        <div className="relative z-30 h-full w-full flex items-center justify-center px-4 pointer-events-none">
          <h1
            style={{
              transform: `scale(${titleScale.toFixed(4)})`,
              letterSpacing: `${titleTracking.toFixed(4)}em`,
            }}
            className={`font-display font-extrabold uppercase text-[clamp(24px,4.8vw,68px)] leading-none whitespace-nowrap flex items-center gap-[0.28em] will-change-transform select-none transition-colors duration-300 ${
              isRevealed ? "text-[#FAF8F5]" : "text-bone"
            }`}
          >
            <span
              style={{
                transform: `translate3d(-${halfTranslate.toFixed(2)}%, 0, 0)`,
              }}
              className="inline-block will-change-transform"
            >
              MAISON
            </span>
            <span
              style={{
                transform: `translate3d(${halfTranslate.toFixed(2)}%, 0, 0)`,
              }}
              className="inline-block will-change-transform"
            >
              DELACROIX<span className="text-amber">.</span>
            </span>
          </h1>
        </div>

        {/* 7. Corner Metadata pinned to top (below 58px nav) and bottom edges */}
        <div
          className={`absolute top-[74px] left-5 sm:left-8 lg:left-12 right-5 sm:right-8 lg:right-12 z-30 flex items-center justify-between text-[10.5px] uppercase tracking-[0.14em] pointer-events-none transition-colors duration-300 ${
            isRevealed ? "text-[#FAF8F5]/85" : "text-ink-secondary"
          }`}
        >
          <span>18 Place Vendôme · Paris</span>
          <span className="text-amber">Automne–Hiver 2026</span>
        </div>

        <div
          className={`absolute bottom-6 left-5 sm:left-8 lg:left-12 right-5 sm:right-8 lg:right-12 z-30 flex items-center justify-between text-[10.5px] uppercase tracking-[0.14em] pointer-events-none transition-colors duration-300 ${
            isRevealed ? "text-[#FAF8F5]/85" : "text-ink-secondary"
          }`}
        >
          <span>Haute Couture &amp; Sartoria · Est. 1924</span>
          <span className={isRevealed ? "text-[#FAF8F5]" : "text-bone"}>
            {p < 0.85 ? "Scroll to Open ↓" : "L'Ombre et la Soie"}
          </span>
        </div>
      </div>
    </section>
  );
}
