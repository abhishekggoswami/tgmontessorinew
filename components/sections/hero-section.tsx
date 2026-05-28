"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useCallback } from "react";

// Line 2 stays fixed
const TAGLINE_LINE2 = "Build Tomorrow's Leaders.".split("");

// Cycling phrases for line 1 — each pairs with line 2
const TAGLINE_PHRASES = [
  "Ignite Curiosity,",
  "Foster Excellence,",
  "Cultivate Minds,",
  "Inspire Growth,",
  "Empower Learning,",
];

// Each entry is one full column; images[] contains the stacked images top-to-bottom
const sideColumns = [
  {
    position: "left",
    images: [
      { src: "/images/montessori-counting-bars.png", alt: "Montessori counting bars" },
      { src: "/images/hero-col-brown-stair.png",     alt: "Montessori brown stair" },
    ],
  },
  {
    position: "left",
    images: [
      { src: "/images/montessori-bead-cabinet.png",  alt: "Montessori bead cabinet" },
      { src: "/images/hero-col-pink-tower.png",      alt: "Montessori pink tower" },
    ],
  },
  {
    position: "right",
    images: [
      { src: "/images/montessori-spindle-box.png",   alt: "Montessori spindle box" },
      { src: "/images/hero-col-alphabet-cards.png",  alt: "Montessori alphabet cards" },
    ],
  },
  {
    position: "right",
    images: [
      { src: "/images/montessori-geometric-solids.png", alt: "Montessori geometric solids" },
      { src: "/images/hero-col-number-cards.png",       alt: "Montessori number cards" },
    ],
  },
];



export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [charsVisible, setCharsVisible] = useState(false);
  const [phraseIdx, setPhraseIdx]       = useState(0);
  const [phraseVisible, setPhraseVisible] = useState(true);

  // Cycle through phrases every 3.5s: fade out → swap → fade in
  useEffect(() => {
    if (!charsVisible) return;
    const interval = setInterval(() => {
      setPhraseVisible(false);
      setTimeout(() => {
        setPhraseIdx(prev => (prev + 1) % TAGLINE_PHRASES.length);
        setPhraseVisible(true);
      }, 420);
    }, 3500);
    return () => clearInterval(interval);
  }, [charsVisible]);

  // Trigger char animation after a short cinematic pause
  useEffect(() => {
    const t = setTimeout(() => setCharsVisible(true), 600);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      const rect = sectionRef.current.getBoundingClientRect();
      // Use actual section height minus one viewport height as the scrollable range
      const sectionHeight = sectionRef.current.offsetHeight;
      const scrollableHeight = sectionHeight - window.innerHeight;
      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / scrollableHeight));
      
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Text fades out first (0 to 0.2)
  const textOpacity = Math.max(0, 1 - (scrollProgress / 0.2));
  
  // Image transforms start after text fades (0.2 to 1)
  const imageProgress = Math.max(0, Math.min(1, (scrollProgress - 0.2) / 0.8));

  // Logo blooms in during 0.40→0.58 of imageProgress, holds until 0.88, then fades out 0.88→1.0
  const logoRaw = imageProgress < 0.40
    ? 0
    : imageProgress < 0.58
    ? (imageProgress - 0.40) / 0.18
    : imageProgress < 0.88
    ? 1
    : 1 - (imageProgress - 0.88) / 0.12;
  const logoOverlayOpacity = Math.max(0, Math.min(1, logoRaw));
  
  // Smooth interpolations - More balanced distribution
  const centerWidth = 100 - (imageProgress * 80); // 100% to 20% (same as each side image)
  const centerHeight = 100; // Always 100% height
  const sideWidth = imageProgress * 40; // 0% to 40% (20% per image, 2 images = 40%)
  const sideOpacity = imageProgress;
  const sideTranslateLeft = -100 + (imageProgress * 100); // -100% to 0%
  const sideTranslateRight = 100 - (imageProgress * 100); // 100% to 0%
  const borderRadius = 0; // No border radius
  const gap = imageProgress * 8; // 0px to 8px
  
  // Vertical offset for side columns to move them up on mobile
  const sideTranslateY = -(imageProgress * 15); // Move up by 15% when fully expanded

  return (
    <section ref={sectionRef} className="relative bg-background">
      {/* Sticky container for scroll animation */}
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="flex h-full w-full items-center justify-center">
          {/* Bento Grid Container */}
          <div 
            className="relative flex h-full w-full items-stretch justify-center"
            style={{ gap: `${gap}px` }}
          >
            
            {/* Left Columns */}
            <div
              className="flex h-full flex-row will-change-transform"
              style={{
                width: `${sideWidth}%`,
                gap: `${gap}px`,
                transform: `translateX(${sideTranslateLeft}%) translateY(${sideTranslateY}%)`,
                opacity: sideOpacity,
              }}
            >
              {sideColumns.filter(col => col.position === "left").map((col, colIdx) => (
                <div
                  key={colIdx}
                  className="relative flex h-full flex-1 flex-col overflow-hidden will-change-transform"
                  style={{ gap: `${gap}px`, borderRadius: `${borderRadius}px` }}
                >
                  {col.images.map((img, imgIdx) => (
                    <div key={imgIdx} className="relative flex-1 overflow-hidden">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {/* Main Hero Image - Center */}
            <div 
              className="relative overflow-hidden will-change-transform"
              style={{
                width: `${centerWidth}%`,
                height: `${centerHeight}%`,
                flex: "0 0 auto",
                borderRadius: `${borderRadius}px`,
              }}
            >
              {/* Warm branded fill — always visible, ensures no white void ever shows */}
              <div
                className="absolute inset-0 z-0"
                style={{
                  background: "linear-gradient(135deg, #2a1a0e 0%, #3d2410 40%, #1c1008 100%)",
                }}
              />
              {/* Subtle wood-grain texture rings */}
              <div
                className="absolute inset-0 z-0 opacity-20"
                style={{
                  backgroundImage: `radial-gradient(ellipse 80% 60% at 50% 50%, rgba(200,135,58,0.35) 0%, transparent 70%),
                    repeating-linear-gradient(0deg, transparent, transparent 28px, rgba(200,135,58,0.04) 28px, rgba(200,135,58,0.04) 29px)`,
                }}
              />

              {/* Base hero image — fades OUT in first half of imageProgress (0 → 0.5) */}
              <Image
                src="/images/hero-child-playing.png"
                alt="Child deeply absorbed in Montessori play"
                fill
                className="absolute inset-0 z-10 object-cover"
                style={{
                  opacity: Math.max(0, 1 - imageProgress / 0.5),
                }}
                priority
              />

              {/* Product images — fade IN only after base has fully dissolved (0.55 → 1) */}
              <div
                className="absolute inset-x-0 top-0 z-20 overflow-hidden"
                style={{
                  height: "50%",
                  opacity: Math.max(0, Math.min(1, (imageProgress - 0.55) / 0.35)),
                }}
              >
                <Image
                  src="/images/montessori-triangles.png"
                  alt="Montessori constructive triangles"
                  fill
                  className="object-cover"
                />
              </div>

              <div
                className="absolute inset-x-0 bottom-0 z-20 overflow-hidden"
                style={{
                  height: "50%",
                  opacity: Math.max(0, Math.min(1, (imageProgress - 0.55) / 0.35)),
                }}
              >
                <Image
                  src="/images/hero-col-triangle-box.png"
                  alt="Montessori triangle box"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right Columns */}
            <div
              className="flex h-full flex-row will-change-transform"
              style={{
                width: `${sideWidth}%`,
                gap: `${gap}px`,
                transform: `translateX(${sideTranslateRight}%) translateY(${sideTranslateY}%)`,
                opacity: sideOpacity,
              }}
            >
              {sideColumns.filter(col => col.position === "right").map((col, colIdx) => (
                <div
                  key={colIdx}
                  className="relative flex h-full flex-1 flex-col overflow-hidden will-change-transform"
                  style={{ gap: `${gap}px`, borderRadius: `${borderRadius}px` }}
                >
                  {col.images.map((img, imgIdx) => (
                    <div key={imgIdx} className="relative flex-1 overflow-hidden">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>



          {/* ── Logo bloom overlay — fades in at center during scroll transition ── */}
          {logoOverlayOpacity > 0 && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"
              style={{
                opacity: logoOverlayOpacity,
                transition: "opacity 0.1s linear",
                zIndex: 40,
              }}
            >
              {/* Soft dark radial veil so logo reads cleanly */}
              <div
                className="absolute inset-0"
                style={{
                  background: "radial-gradient(ellipse 50% 40% at 50% 50%, rgba(0,0,0,0.45) 0%, transparent 100%)",
                }}
              />
              <div className="relative flex flex-col items-center gap-3">
                <Image
                  src="/images/tg-montessori-logo.png"
                  alt="TG Montessori"
                  width={88}
                  height={88}
                  className="drop-shadow-2xl"
                  style={{
                    filter: "drop-shadow(0 0 24px rgba(255,255,255,0.35))",
                    transform: `scale(${0.8 + logoOverlayOpacity * 0.2})`,
                  }}
                />
                <span
                  className="tracking-[0.22em] text-white/90"
                  style={{
                    fontFamily: "var(--font-cormorant), serif",
                    fontSize: "clamp(18px, 2vw, 26px)",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    textShadow: "0 2px 16px rgba(0,0,0,0.6)",
                  }}
                >
                  TG Montessori
                </span>
                <span
                  className="tracking-[0.3em] text-white/55"
                  style={{
                    fontFamily: "var(--font-dm-sans), sans-serif",
                    fontSize: "clamp(10px, 1vw, 12px)",
                    fontWeight: 500,
                    textTransform: "uppercase",
                    letterSpacing: "0.3em",
                  }}
                >
                  Handcrafted for Curious Minds
                </span>
              </div>
            </div>
          )}

          {/* ── Bottom-only corner vignettes ── */}
          <div
            className="pointer-events-none absolute inset-0 z-20"
            style={{
              background: `
                radial-gradient(ellipse at bottom left,  rgba(0,0,0,0.60) 0%, transparent 48%),
                radial-gradient(ellipse at bottom right, rgba(0,0,0,0.60) 0%, transparent 48%)
              `,
              opacity: textOpacity,
            }}
          />

          {/* ── Bottom gradient band for legibility ── */}
          <div
            className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 h-56"
            style={{
              background: "linear-gradient(to top, rgba(0,0,0,0.70) 0%, transparent 100%)",
              opacity: textOpacity,
            }}
          />

          {/* ── Cinematic tagline ── */}
          <div
            className="pointer-events-none absolute bottom-0 left-0 right-0 z-30 flex flex-col items-center pb-14 md:pb-20"
            style={{ opacity: textOpacity }}
          >
            {/* Eyebrow */}
            <p
              className="mb-4 uppercase tracking-[0.2em] md:tracking-[0.4em] text-white/70 text-center px-4"
              style={{
                opacity: charsVisible ? 1 : 0,
                transform: charsVisible ? "translateY(0)" : "translateY(8px)",
                transition: "opacity 1s ease 0.1s, transform 1s ease 0.1s",
                fontFamily: "var(--font-dm-sans)",
                fontSize: "clamp(10px, 2vw, 13px)",
                lineHeight: 1.3,
                letterSpacing: "0.2em",
              }}
            >
              Montessori Materials Crafted for Educational Excellence
            </p>

            {/* Line 1 — cycles through phrases */}
            <div
              className="overflow-hidden"
              style={{ fontSize: "clamp(2rem, 5vw, 3.8rem)", lineHeight: 1, minHeight: "1.15em" }}
              aria-live="polite"
            >
              <p
                className="text-center leading-none text-white"
                style={{
                  letterSpacing: "-0.01em",
                  opacity:   phraseVisible && charsVisible ? 1 : 0,
                  transform: phraseVisible && charsVisible ? "translateY(0)" : "translateY(-22px)",
                  transition: "opacity 0.38s cubic-bezier(0.4,0,0.2,1), transform 0.38s cubic-bezier(0.4,0,0.2,1)",
                }}
              >
                {TAGLINE_PHRASES[phraseIdx]}
              </p>
            </div>

            {/* Line 2 */}
            <p
              className="mt-1 flex flex-wrap justify-center text-center text-white/80"
              style={{ fontSize: "clamp(1.3rem, 3vw, 2.4rem)", letterSpacing: "0.01em", fontWeight: 300, lineHeight: 1.4 }}
              aria-label="Build Tomorrow's Leaders."
            >
              {TAGLINE_LINE2.map((char, i) => (
                <span
                  key={i}
                  className="inline-block"
                  style={{
                    opacity:   charsVisible ? 1 : 0,
                    transform: charsVisible ? "translateY(0)" : "translateY(20px)",
                    transition: `opacity 0.5s ease ${0.3 + i * 0.022}s, transform 0.5s cubic-bezier(0.22,1,0.36,1) ${0.3 + i * 0.022}s`,
                    whiteSpace: char === " " ? "pre" : "normal",
                  }}
                >
                  {char}
                </span>
              ))}
            </p>
          </div>

        </div>
      </div>
      </div>

      {/* Scroll space to enable animation */}
      <div className="h-[200vh]" />
    </section>
  );
}
