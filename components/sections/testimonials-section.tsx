"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const QUOTE_WORDS = [
  "Where", "curiosity", "meets", "quality", "—",
  "TG", "Montessori", "equips", "playschools", "with",
  "the", "tools", "children", "need", "to",
  "grow,", "explore,", "and", "thrive", "from",
  "their", "very", "first", "day", "of", "learning.",
];

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="bg-background/85 overflow-hidden">
      <div ref={sectionRef} className="relative w-full min-h-[620px] md:min-h-[600px] lg:min-h-[680px] overflow-hidden">

        {/* Background image */}
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_g6sowqg6sowqg6so-HjgUncI1LTuNLgL76jx7CQtpgaR1VK.png"
          alt="Bright Montessori classroom with colorful rugs, wooden furniture, and learning materials"
          fill
          className="object-cover object-center"
          priority
        />

        {/* Strong overlay for legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Content layer */}
        <div className="relative z-10 flex h-full min-h-[620px] md:min-h-[600px] lg:min-h-[680px] items-end md:items-center px-0">

          {/* ── Left: Two boys image ── */}
          <div
            className="hidden md:flex absolute left-0 bottom-0 w-72 lg:w-96 xl:w-[28rem] items-end pointer-events-none select-none"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(-48px)",
              transition: "opacity 0.8s ease 0.1s, transform 0.8s ease 0.1s",
            }}
          >
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/manoj-kulkarni-Aqjm3LG9oN4-unsplash-removebg-preview-lBjKaCg5eiddoPhXvNHugn0OCsNzBC.png"
              alt="Two joyful Indian boys"
              width={448}
              height={560}
              className="object-contain object-bottom w-full drop-shadow-2xl"
            />
          </div>

          {/* Mobile-only boys image (bottom-left small) */}
          <div
            className="md:hidden absolute left-0 bottom-0 w-44 pointer-events-none select-none"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(-32px)",
              transition: "opacity 0.8s ease 0.1s, transform 0.8s ease 0.1s",
            }}
          >
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/manoj-kulkarni-Aqjm3LG9oN4-unsplash-removebg-preview-lBjKaCg5eiddoPhXvNHugn0OCsNzBC.png"
              alt="Two joyful Indian boys"
              width={176}
              height={220}
              className="object-contain object-bottom w-full drop-shadow-2xl"
            />
          </div>

          {/* ── Center–Right: Animated quote text ── */}
          <div className="w-full flex justify-center md:justify-end pb-32 md:pb-0 pt-8 md:pt-0 px-6 md:pl-48 lg:pl-72 xl:pl-80 md:pr-12 lg:pr-20 overflow-hidden">
            <div className="w-full max-w-2xl">

              {/* Label */}
              <p
                className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-amber-400"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(16px)",
                  transition: "opacity 0.6s ease 0.2s, transform 0.6s ease 0.2s",
                }}
              >
                Our Mission
              </p>

              {/* Animated word-by-word quote */}
              <p className="text-2xl font-semibold leading-relaxed text-white sm:text-3xl lg:text-[2.25rem] lg:leading-snug text-balance">
                {QUOTE_WORDS.map((word, i) => (
                  <span
                    key={i}
                    className="inline-block mr-[0.28em]"
                    style={{
                      opacity: visible ? 1 : 0,
                      transform: visible ? "translateY(0)" : "translateY(22px)",
                      transition: `opacity 0.45s ease ${0.3 + i * 0.045}s, transform 0.45s ease ${0.3 + i * 0.045}s`,
                    }}
                  >
                    {word}
                  </span>
                ))}
              </p>

              {/* Divider + tagline */}
              <div
                className="mt-8 flex items-center gap-4"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(16px)",
                  transition: "opacity 0.6s ease 1.6s, transform 0.6s ease 1.6s",
                }}
              >
                <div className="h-px w-10 bg-amber-400" />
                <span className="text-sm font-medium tracking-widest text-amber-300 uppercase">
                  TG Montessori
                </span>
              </div>
            </div>
          </div>


        </div>
      </div>
    </section>
  );
}
