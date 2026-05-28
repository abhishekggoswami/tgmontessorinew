"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const IMAGES = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_9420.JPEG-mJsZR6yQkUUj3meYTh3punGdVIWRiW.jpeg",
    alt: "Wooden box with blue geometric solids for sensorial exploration",
    tall: true,
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_9425.JPEG-UxsVHI0dx1mSGGV7WW9ken36NA7eXF.jpeg",
    alt: "Brown wooden stairs teaching progression and size differentiation",
    tall: false,
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_9429.JPEG-Pb1U2cxG2sndQdK3onwLWP8lFQ4pO1.jpeg",
    alt: "Numbered dividers with colored cards for mathematical learning",
    tall: true,
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_9432.JPEG-u0LsNONazDuDSfVnjXRR1QAGt3HmXP.jpeg",
    alt: "Wooden box with colored beads and counters for numeracy",
    tall: false,
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_9424.JPEG-CcM6AdFKtlZnhSW00FkdIDlyhSIH0m.jpeg",
    alt: "Beaded bars in red and blue for mathematical operations",
    tall: false,
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_9427.JPEG-440aDS0AvlpQEvTCuG1UzeOL7xUhiI.jpeg",
    alt: "Pink letter tiles in wooden storage for language development",
    tall: false,
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_9422.JPEG-H7X5wdB2D5EZrZnrtGmK3yInDm4HU2.jpeg",
    alt: "Geometric triangles and shapes for sensorial classification",
    tall: true,
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_9423.JPEG-DrLGGXnZCFkVqCpnzr3i5rUoJ6pS5F.jpeg",
    alt: "Wooden number box with numbered compartments for quantity recognition",
    tall: false,
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_9433.JPEG-9hobbMKGYV9VNCDRvAHZjqTbW13MGr.jpeg",
    alt: "Colorful cubic puzzle and blocks for spatial reasoning",
    tall: false,
  },
];

function GalleryCard({
  src,
  alt,
  tall,
  index,
}: {
  src: string;
  alt: string;
  tall: boolean;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="relative overflow-hidden rounded-2xl cursor-pointer"
      style={{
        height: tall ? "clamp(260px, 60vw, 420px)" : "clamp(260px, 50vw, 280px)",
        opacity: visible ? 1 : 0,
        transform: visible
          ? "translateY(0) scale(1)"
          : `translateY(${index % 2 === 0 ? 32 : -32}px) scale(0.96)`,
        transition: `opacity 0.65s ease ${index * 0.07}s, transform 0.65s ease ${index * 0.07}s`,
        boxShadow: hovered
          ? "0 24px 56px -12px rgba(26,15,7,0.22)"
          : "0 2px 12px -4px rgba(26,15,7,0.08)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        style={{
          objectPosition: "center center",
          transform: hovered ? "scale(1.07)" : "scale(1)",
          transition: "transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        }}
        sizes="(max-width: 768px) 100vw, 40vw"
      />

      {/* bottom gradient */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

      {/* hover caption */}
      <div
        className="absolute inset-x-0 bottom-0 p-4"
        style={{
          opacity: hovered ? 1 : 0,
          transform: hovered ? "translateY(0)" : "translateY(6px)",
          transition: "opacity 0.3s ease, transform 0.3s ease",
        }}
      >
        <span className="text-xs font-medium uppercase tracking-wide text-white/90">
          {alt}
        </span>
      </div>

      {/* shimmer */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(120deg, transparent 25%, rgba(255,255,255,0.10) 50%, transparent 75%)",
          transform: hovered ? "translateX(100%)" : "translateX(-100%)",
          transition: "transform 0.75s ease",
        }}
      />
    </div>
  );
}

export function GallerySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [logoVisible, setLogoVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setLogoVisible(true);
        else setLogoVisible(false);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="bg-background/88"
      aria-label="Montessori classroom gallery"
    >
      {/* Two-column sticky layout */}
      <div className="flex min-h-screen flex-col md:flex-row">

        {/* ── LEFT: Sticky logo card ── */}
        <div className="relative md:w-[340px] lg:w-[400px] shrink-0">
          <div className="md:sticky md:top-0 md:h-screen flex flex-col">

            {/* Logo card — dark brand panel */}
            <div
              className="flex flex-col items-center justify-center px-10 py-10 md:flex-1 md:py-0"
              style={{
                background: "linear-gradient(160deg, #2A1F0E 0%, #1A0F07 60%, #3B2A10 100%)",
                opacity: logoVisible ? 1 : 0,
                transform: logoVisible ? "translateX(0)" : "translateX(-24px)",
                transition: "opacity 0.8s ease, transform 0.8s ease",
              }}
            >
              {/* Subtle texture overlay */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "radial-gradient(ellipse at 30% 20%, rgba(200,135,58,0.12) 0%, transparent 60%)",
                }}
              />

              {/* Logo */}
              <div className="relative mb-5 md:mb-8 flex h-20 w-20 md:h-24 md:w-24 items-center justify-center">
                <Image
                  src="/images/logo.png"
                  alt="TG Montessori logo"
                  width={96}
                  height={96}
                  className="relative object-contain drop-shadow-lg"
                  onError={(e) => {
                    // fallback SVG-based TG circle if local logo missing
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
                {/* Fallback circular logo mark */}
                <svg
                  viewBox="0 0 96 96"
                  className="absolute inset-0 h-24 w-24"
                  aria-hidden="true"
                >
                  <circle cx="48" cy="48" r="46" fill="none" stroke="rgba(200,135,58,0.3)" strokeWidth="1" />
                  <path
                    d="M48 10 A38 38 0 0 1 86 48"
                    fill="none"
                    stroke="#2563EB"
                    strokeWidth="9"
                    strokeLinecap="round"
                  />
                  <path
                    d="M86 48 A38 38 0 0 1 48 86"
                    fill="none"
                    stroke="#2563EB"
                    strokeWidth="9"
                    strokeLinecap="round"
                  />
                  <path
                    d="M48 86 A38 38 0 0 1 10 48"
                    fill="none"
                    stroke="#DC2626"
                    strokeWidth="9"
                    strokeLinecap="round"
                  />
                  <path
                    d="M10 48 A38 38 0 0 1 48 10"
                    fill="none"
                    stroke="#DC2626"
                    strokeWidth="9"
                    strokeLinecap="round"
                  />
                  <text
                    x="48"
                    y="55"
                    textAnchor="middle"
                    fontSize="22"
                    fontWeight="700"
                    fill="white"
                    fontFamily="serif"
                  >
                    TG
                  </text>
                </svg>
              </div>

              {/* Brand name */}
              <h2
                className="mb-2 text-center text-2xl font-bold tracking-[0.18em] text-white uppercase"
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif", letterSpacing: "0.2em" }}
              >
                TG Montessori
              </h2>

              {/* Tagline */}
              <p
                className="mb-6 md:mb-10 text-center text-[12px] font-semibold uppercase tracking-[0.35em] text-amber-700"
              >
                Handcrafted for Curious Minds
              </p>

              {/* Divider */}
              <div
                className="hidden md:block mb-10 h-px w-16"
                style={{ background: "rgba(200,135,58,0.4)" }}
              />

              {/* Section label */}
              <p
                className="hidden md:block mb-3 text-center text-[11px] font-semibold uppercase tracking-[0.32em] text-amber-700"
              >
                Imagine the Space
              </p>
              <h3
                className="hidden md:block text-center text-xl font-semibold leading-snug text-white/90 text-balance"
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
              >
                What a Montessori
                <br />
                Classroom Could
                <br />
                Look Like
              </h3>

              <div
                className="hidden md:block mt-10 h-px w-16"
                style={{ background: "rgba(200,135,58,0.4)" }}
              />

              {/* Note */}
              <p className="hidden md:block mt-10 max-w-[220px] text-center text-[12px] leading-relaxed text-white/50 font-serif">
                Illustrative imagery — not specific client schools of TG Montessori.
              </p>
              <h3
                className="text-center text-xl font-semibold leading-snug text-white/90 text-balance"
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
              >
                What a Montessori
                <br />
                Classroom Could
                <br />
                Look Like
              </h3>

              <div
                className="mt-10 h-px w-16"
                style={{ background: "rgba(200,135,58,0.4)" }}
              />

              {/* Note */}
              <p className="mt-10 max-w-[220px] text-center text-[12px] leading-relaxed text-white/50 font-serif">
                Illustrative imagery — not specific client schools of TG Montessori.
              </p>
            </div>
          </div>
        </div>

        {/* ── RIGHT: Scrolling image grid ── */}
        <div className="flex-1 w-full px-4 py-12 md:px-8 md:py-16">
          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
            {IMAGES.map((img, i) => (
              <div key={i} className="break-inside-avoid w-full">
                <GalleryCard
                  src={img.src}
                  alt={img.alt}
                  tall={img.tall}
                  index={i}
                />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
