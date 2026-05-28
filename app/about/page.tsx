"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/header";
import { FooterSection } from "@/components/sections/footer-section";
import { ChildGlowEffect } from "@/components/child-glow-effect";
import { HeroSlider } from "@/components/hero-slider";

/* ── tiny hook: fires when element enters viewport ── */
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

/* ── animated counter ── */
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const { ref, visible } = useInView(0.4);
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!visible) return;
    let start = 0;
    const step = Math.ceil(to / 50);
    const id = setInterval(() => {
      start += step;
      if (start >= to) { setCount(to); clearInterval(id); }
      else setCount(start);
    }, 30);
    return () => clearInterval(id);
  }, [visible, to]);
  return (
    <div ref={ref}>
      <span>{count}{suffix}</span>
    </div>
  );
}

// Per-card color config: [bg, icon-bg, icon-fg, hover-bg, title-color]
const CARD_COLORS = [
  {
    bg:      "#FFF7ED",   // warm amber tint
    iconBg:  "#C8873A",
    iconFg:  "#ffffff",
    hoverBg: "#FFE8CC",
    title:   "#8B4A0F",
  },
  {
    bg:      "#F0FDF4",   // fresh sage green
    iconBg:  "#4A9E6B",
    iconFg:  "#ffffff",
    hoverBg: "#DCFCE7",
    title:   "#166534",
  },
  {
    bg:      "#EFF6FF",   // sky blue
    iconBg:  "#3B82F6",
    iconFg:  "#ffffff",
    hoverBg: "#DBEAFE",
    title:   "#1D4ED8",
  },
  {
    bg:      "#FFF1F2",   // coral rose
    iconBg:  "#E07A5F",
    iconFg:  "#ffffff",
    hoverBg: "#FFE4E6",
    title:   "#9F1239",
  },
];

const categories = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="3" y="3" width="10" height="10" rx="1" fill="currentColor" opacity=".9"/>
        <rect x="15" y="3" width="10" height="10" rx="1" fill="currentColor" opacity=".5"/>
        <rect x="3" y="15" width="10" height="10" rx="1" fill="currentColor" opacity=".5"/>
        <polygon points="20,15 25,25 15,25" fill="currentColor" opacity=".9"/>
      </svg>
    ),
    title: "Montessori Materials",
    body: "Authentically crafted to Dr. Maria Montessori's precise specifications — sensorial, language, mathematics, practical life, and cultural studies materials that invite independent discovery.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <polygon points="14,3 17,10 24,10 19,15 21,22 14,18 7,22 9,15 4,10 11,10" fill="currentColor" opacity=".25"/>
        <polygon points="14,6 16.5,11 22,11 18,14.5 19.5,20 14,16.5 8.5,20 10,14.5 6,11 11.5,11" fill="currentColor" opacity=".9"/>
      </svg>
    ),
    title: "Wooden Learning Toys",
    body: "From shape sorters and tactile puzzles to sensorial exploration sets — every wooden toy is chosen for natural durability, creative stimulation, and the joy of learning through touch and play.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="10" r="5" fill="currentColor" opacity=".3"/>
        <circle cx="14" cy="10" r="3" fill="currentColor" opacity=".9"/>
        <path d="M7 24c0-3.866 3.134-7 7-7s7 3.134 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" opacity=".7"/>
      </svg>
    ),
    title: "Preschool Supplies",
    body: "Comprehensive learning tools, classroom aids, art supplies, and active-play equipment chosen to meet the developmental needs of every child across every stage of early learning.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M4 8h20v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8z" fill="currentColor" opacity=".25"/>
        <path d="M4 8h20v4H4z" fill="currentColor" opacity=".7"/>
        <path d="M11 4h6v4h-6z" fill="currentColor" opacity=".9"/>
      </svg>
    ),
    title: "Preschool Furniture",
    body: "Durable, ergonomic, and inspiring — our preschool furniture collection includes tables, activity centers, and storage solutions built to support diverse learning activities in busy classrooms.",
  },
];

const values = [
  { label: "Natural Materials", description: "Every product made from real wood and natural materials — safe, durable, and beautiful." },
  { label: "AMI Standards", description: "Designed to meet AMI (Association Montessori Internationale) specifications and principles." },
  { label: "ISO Certified", description: "Our manufacturing processes meet ISO quality standards — because children deserve the best." },
  { label: "Educator Support", description: "We partner with schools and institutions across India, providing tailored solutions and ongoing support." },
];

export default function AboutPage() {
  // hero parallax
  const heroRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onScroll = () => {
      if (heroRef.current) {
        heroRef.current.style.transform = `translateY(${window.scrollY * 0.3}px)`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const intro = useInView();
  const statsBlock = useInView(0.2);
  const galleryBlock = useInView(0.1);
  const missionBlock = useInView();
  const categoriesBlock = useInView(0.05);
  const valuesBlock = useInView();

  return (
    <main className="min-h-screen bg-transparent">
      <Header />

      {/* ── HERO ── */}
      <section className="relative h-[70vh] min-h-[520px] overflow-hidden" aria-label="About TG Montessori">
        {/* Background slider */}
        <HeroSlider
          images={[
            {
              src: "/images/classroom-activity-2024.png",
              alt: "Bright Montessori classroom with children engaged in learning activities",
            },
            {
              src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_69wsgb69wsgb69ws-cRWH1YTmkoensCxJZ6RMQ9RmmK70JI.png",
              alt: "Bright Montessori classroom with large windows and green garden",
            },
          ]}
          interval={4000}
        />
        {/* Overlay — stronger on left for text, dark right edge so neon pops */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(10,5,2,0.82) 0%, rgba(10,5,2,0.52) 50%, rgba(10,5,2,0.78) 100%)",
          }}
        />
        {/* Content row — text left, child right */}
        <div className="absolute inset-0 flex items-center justify-between px-6 pt-32 pb-16 md:px-16 md:pt-40 lg:px-24">
          {/* Left: headline */}
          <div className="max-w-lg z-10">
            {/* Eyebrow */}
            <div
              className="flex items-center gap-3 mb-5"
              style={{ animation: "heroFadeUp 0.7s 0.05s cubic-bezier(0.22,1,0.36,1) both" }}
            >
              <div className="h-px w-8" style={{ background: "#d4a66a" }} />
              <p
                className="text-xs uppercase tracking-[0.35em]"
                style={{ fontFamily: "var(--font-dm-sans)", color: "#d4a66a" }}
              >
                Our Story
              </p>
            </div>

            {/* Main headline — each line slides in separately */}
            <h1 style={{ fontFamily: "var(--font-cormorant)", fontWeight: 600, lineHeight: 1.08 }}>
              <span
                className="block text-white overflow-hidden"
                style={{ fontSize: "clamp(2.6rem, 6vw, 4.5rem)", animation: "heroFadeUp 0.8s 0.15s cubic-bezier(0.22,1,0.36,1) both" }}
              >
                Where Little
              </span>
              <span
                className="block overflow-hidden"
                style={{ fontSize: "clamp(2.6rem, 6vw, 4.5rem)", color: "#e8c07a", fontStyle: "italic", animation: "heroFadeUp 0.8s 0.28s cubic-bezier(0.22,1,0.36,1) both" }}
              >
                Minds Bloom.
              </span>
            </h1>

            {/* Divider line */}
            <div
              className="mt-5 mb-5 h-px w-20"
              style={{ background: "rgba(255,255,255,0.2)", animation: "heroFadeUp 0.7s 0.42s cubic-bezier(0.22,1,0.36,1) both" }}
            />

            {/* Sub copy */}
            <p
              className="text-sm leading-relaxed max-w-xs"
              style={{
                fontFamily: "var(--font-dm-sans)",
                color: "rgba(255,255,255,0.72)",
                animation: "heroFadeUp 0.8s 0.5s cubic-bezier(0.22,1,0.36,1) both",
              }}
            >
              Handcrafted Montessori materials for playschools — inspiring curiosity, creativity, and joy in every child since day one.
            </p>

            {/* Pill tags */}
            <div
              className="mt-6 flex flex-wrap gap-2"
              style={{ animation: "heroFadeUp 0.8s 0.62s cubic-bezier(0.22,1,0.36,1) both" }}
            >
              {["AMI Certified", "Natural Wood", "20+ Years"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border px-3 py-1 text-xs uppercase tracking-widest"
                  style={{ fontFamily: "var(--font-dm-sans)", borderColor: "rgba(255,255,255,0.25)", color: "rgba(255,255,255,0.65)" }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right: child image with neon glow animation */}
          <div
            className="hidden lg:flex items-end justify-center flex-shrink-0"
            style={{
              width: "clamp(200px, 24vw, 320px)",
              height: "100%",
              marginBottom: "-120px",
              animation: "heroFadeUp 1s 0.35s cubic-bezier(0.22,1,0.36,1) both",
            }}
          >
            <ChildGlowEffect />
          </div>
        </div>

        {/* Bottom fade — blends hero into next section */}
        <div
          className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
          style={{ background: "linear-gradient(to bottom, transparent 0%, #f5f0ea 100%)" }}
        />
      </section>

      {/* ── INTRO ── */}
      <section className="bg-background/88 px-6 py-16 md:px-16 md:py-24 lg:px-24">
        <div
          ref={intro.ref}
          className="mx-auto max-w-6xl"
          style={{
            opacity: intro.visible ? 1 : 0,
            transform: intro.visible ? "translateY(0)" : "translateY(40px)",
            transition: "opacity 0.8s ease, transform 0.8s ease",
          }}
        >
          <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-16">
            {/* Video column */}
            <div className="relative w-full lg:w-[42%] flex-shrink-0">
              <div className="relative overflow-hidden rounded-2xl shadow-xl w-full" style={{ paddingBottom: "125%" }}>
                <iframe
                  src="https://www.youtube.com/embed/_oBuIIaKlHw?rel=0&modestbranding=1"
                  title="TG Montessori Workshop Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen={true}
                  className="absolute inset-0 w-full h-full"
                  style={{ border: 0 }}
                />
              </div>
              {/* floating badge */}
              <div
                className="absolute -bottom-3 -right-2 md:-bottom-5 md:-right-4 rounded-xl px-4 py-3 md:px-5 md:py-4 shadow-lg"
                style={{ background: "#2e1a0e", color: "#e8c07a" }}
              >
                <p className="text-xl md:text-2xl font-semibold" style={{ fontFamily: "var(--font-cormorant)" }}>20+</p>
                <p className="text-xs uppercase tracking-widest text-white/70 mt-0.5" style={{ fontFamily: "var(--font-dm-sans)" }}>Years of craft</p>
              </div>
            </div>
            {/* Text column */}
            <div className="flex-1">
              <p className="text-xs uppercase tracking-[0.3em]" style={{ fontFamily: "var(--font-dm-sans)", color: "#c8873a" }}>Who We Are</p>
              <div className="mt-3 h-px w-12" style={{ background: "#c8873a" }} />
              <h2
                className="mt-6 text-3xl leading-snug text-foreground sm:text-4xl md:text-5xl text-balance"
                style={{ fontFamily: "var(--font-cormorant)", fontWeight: 600 }}
              >
                We do more than manufacture —<br className="hidden md:block" />
                <span style={{ color: "#c8873a" }}> we craft futures.</span>
              </h2>
              <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground" style={{ fontFamily: "var(--font-dm-sans)" }}>
                <p>
                  At TG Montessori, we believe that the tools children learn with shape who they become. That&apos;s why every product we create goes beyond the ordinary — thoughtfully designed to support every milestone of a child&apos;s development and built to stand up to years of joyful use.
                </p>
                <p>
                  Since our founding, we have been empowering educators, parents, and playschools across India with scientifically designed Montessori materials and holistic early-learning solutions that genuinely follow AMI standards and Montessori principles.
                </p>
                <p>
                  Whether you are setting up a home learning corner, launching a new Montessori school, or searching for the perfect wooden toy for your little one — TG Montessori is your trusted partner in nurturing curious young minds.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <div
        ref={statsBlock.ref}
        className="bg-foreground px-6 py-10 md:px-16 lg:px-24"
        style={{
          opacity: statsBlock.visible ? 1 : 0,
          transform: statsBlock.visible ? "translateY(0)" : "translateY(32px)",
          transition: "opacity 0.8s ease, transform 0.8s ease",
        }}
      >
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 md:grid-cols-4">
          {[
            { to: 500, suffix: "+", label: "Products" },
            { to: 20, suffix: "+", label: "Years of Craft" },
            { to: 1000, suffix: "+", label: "Schools Equipped" },
            { to: 100, suffix: "%", label: "Natural Materials" },
          ].map((stat, i) => (
            <div
              key={i}
              className="text-center"
              style={{
                opacity: statsBlock.visible ? 1 : 0,
                transform: statsBlock.visible ? "translateY(0)" : "translateY(20px)",
                transition: `opacity 0.6s ease ${0.1 + i * 0.1}s, transform 0.6s ease ${0.1 + i * 0.1}s`,
              }}
            >
              <p
                className="text-3xl font-semibold text-white md:text-4xl"
                style={{ fontFamily: "var(--font-cormorant)", color: "#e8c07a" }}
              >
                <Counter to={stat.to} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-xs uppercase tracking-widest text-white/50" style={{ fontFamily: "var(--font-dm-sans)" }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── PHOTO GALLERY STRIP ── */}
      <section
        ref={galleryBlock.ref}
        className="bg-background/88 px-6 pb-0 pt-10 md:px-16 lg:px-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {[
              {
                src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_o4tnqlo4tnqlo4tn-nwYgkKW7xvEixvHi0CFv0rPj27XgDi.png",
                alt: "Knobless cylinders in red and purple wooden boxes",
                caption: "Sensorial",
                topColor: "rgba(180,80,60,0.55)",
              },
              {
                src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_nwfrtmnwfrtmnwfr-E4EUMu9mdNhHedgGK9QCWHJEgUkVXz.png",
                alt: "Pink geometric shape strip board with blue insets",
                caption: "Geometry",
                topColor: "rgba(60,100,180,0.55)",
              },
              {
                src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_mwtfdzmwtfdzmwtf-zj8F618wkfqAwzRFzmWtLtsVS5VBtd.png",
                alt: "Red and blue addition strip board in walnut tray",
                caption: "Mathematics",
                topColor: "rgba(40,140,100,0.55)",
              },
              {
                src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_sflzn1sflzn1sflz-BhBOWKGL8xa8HcSYhxnCrHc0hb4K0y.png",
                alt: "Small movable alphabet tray with yellow letters",
                caption: "Language",
                topColor: "rgba(160,100,30,0.55)",
              },
            ].map((img, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-xl"
                style={{
                  aspectRatio: "3/4",
                  opacity: galleryBlock.visible ? 1 : 0,
                  transform: galleryBlock.visible ? "translateY(0) scale(1)" : "translateY(36px) scale(0.96)",
                  transition: `opacity 0.7s ease ${0.08 + i * 0.12}s, transform 0.7s ease ${0.08 + i * 0.12}s`,
                }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                {/* Colored tint at top, dissolves to transparent by 55% */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: `linear-gradient(to bottom, ${img.topColor} 0%, rgba(0,0,0,0) 55%)`,
                  }}
                />
                {/* Dark veil at bottom for label legibility */}
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                <p
                  className="absolute bottom-3 left-4 text-xs uppercase tracking-widest text-white/90"
                  style={{ fontFamily: "var(--font-dm-sans)" }}
                >
                  {img.caption}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MISSION ── */}
      <section className="bg-background/88 px-6 py-16 md:px-16 md:py-24 lg:px-24">
        <div
          ref={missionBlock.ref}
          className="mx-auto max-w-6xl"
          style={{
            opacity: missionBlock.visible ? 1 : 0,
            transform: missionBlock.visible ? "translateY(0)" : "translateY(48px)",
            transition: "opacity 0.85s ease, transform 0.85s ease",
          }}
        >
          <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-16">
            {/* Text + values */}
            <div className="flex-1">
              <p className="text-xs uppercase tracking-[0.3em]" style={{ fontFamily: "var(--font-dm-sans)", color: "#c8873a" }}>Our Mission</p>
              <div className="mt-3 h-px w-12" style={{ background: "#c8873a" }} />
              <h2
                className="mt-6 text-3xl leading-snug text-foreground sm:text-4xl text-balance"
                style={{ fontFamily: "var(--font-cormorant)", fontWeight: 600 }}
              >
                Every material matters. <br className="hidden sm:block" />
                Every child deserves the best.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground" style={{ fontFamily: "var(--font-dm-sans)" }}>
                Our mission is simple: to give every playschool — no matter its size or location — access to learning materials that are genuinely good. Good for small hands. Good for curious minds. Good for the teachers who guide them. We achieve this by combining traditional craftsmanship with a deep respect for Montessori pedagogy, using only natural wood and safe materials across our entire range.
              </p>
              {/* Values grid */}
              <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {values.map((v, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-border bg-card/60 p-5"
                    style={{
                      opacity: missionBlock.visible ? 1 : 0,
                      transform: missionBlock.visible ? "translateY(0)" : "translateY(24px)",
                      transition: `opacity 0.7s ease ${0.15 + i * 0.1}s, transform 0.7s ease ${0.15 + i * 0.1}s`,
                    }}
                  >
                    <p className="text-sm font-semibold text-foreground" style={{ fontFamily: "var(--font-dm-sans)" }}>{v.label}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground" style={{ fontFamily: "var(--font-dm-sans)" }}>{v.description}</p>
                  </div>
                ))}
              </div>
            </div>
            {/* Image column */}
            <div className="relative lg:w-[38%] flex-shrink-0">
              {/* tall stacked pair */}
              <div className="flex flex-col gap-4">
                <div className="relative overflow-hidden rounded-2xl shadow-lg aspect-[4/3]">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_g6sowqg6sowqg6so-tKEFXpFgo6RpXNAnyWN8lH8Gyhdyti.png"
                    alt="Colorful kindergarten Montessori classroom with green walls"
                    fill
                    className="object-cover object-center"
                  />
                </div>
                <div className="relative overflow-hidden rounded-2xl shadow-lg aspect-[4/3]">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_d4i90xd4i90xd4i9-E0j1Ke27zKQzvbFb5NUam2Glth2EfG.png"
                    alt="Bright Montessori classroom with children engaged in learning activities"
                    fill
                    className="object-cover object-center"
                  />
                </div>
              </div>
              {/* accent label */}
              <div
                className="absolute -left-5 top-1/2 -translate-y-1/2 hidden lg:flex items-center justify-center rounded-full w-20 h-20 shadow-md"
                style={{ background: "#c8873a", color: "#fff" }}
              >
                <span className="text-center text-xs uppercase tracking-wider leading-tight" style={{ fontFamily: "var(--font-dm-sans)" }}>AMI<br/>Certified</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      <section className="relative overflow-hidden px-6 py-16 md:px-16 md:py-24 lg:px-24" style={{ background: "rgba(246,239,228,0.55)" }}>

        {/* Floating decorative shapes — higher opacity than global layer */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {/* top-left diamond */}
          <svg className="absolute" style={{ left: "3%", top: "8%", opacity: 0.38, animation: "floatShape 9s ease-in-out 0s infinite" }} width="38" height="38" viewBox="0 0 100 100" fill="#C8873A"><path d="M50 2 L98 50 L50 98 L2 50 Z"/></svg>
          {/* top-right 4-point star */}
          <svg className="absolute" style={{ right: "4%", top: "6%", opacity: 0.32, animation: "driftShape 11s ease-in-out 1.5s infinite" }} width="44" height="44" viewBox="0 0 100 100" fill="#E07A5F"><path d="M50 0 L56 44 L100 50 L56 56 L50 100 L44 56 L0 50 L44 44 Z"/></svg>
          {/* mid-left triangle */}
          <svg className="absolute" style={{ left: "6%", top: "45%", opacity: 0.30, animation: "floatShape 13s ease-in-out 3s infinite" }} width="52" height="52" viewBox="0 0 100 100" fill="#4A9E6B"><path d="M50 5 L97 90 L3 90 Z"/></svg>
          {/* mid-right hexagon */}
          <svg className="absolute" style={{ right: "5%", top: "42%", opacity: 0.26, animation: "driftShape 14s ease-in-out 2s infinite" }} width="60" height="60" viewBox="0 0 100 100" fill="#3B82F6"><path d="M50 3 L93 27 L93 73 L50 97 L7 73 L7 27 Z"/></svg>
          {/* bottom-left 6-point star */}
          <svg className="absolute" style={{ left: "10%", bottom: "8%", opacity: 0.28, animation: "floatShape 10s ease-in-out 1s infinite" }} width="40" height="40" viewBox="0 0 100 100" fill="#D4A847"><path d="M50 5 L61 38 L95 38 L68 58 L79 92 L50 72 L21 92 L32 58 L5 38 L39 38 Z"/></svg>
          {/* bottom-right cross */}
          <svg className="absolute" style={{ right: "8%", bottom: "10%", opacity: 0.28, animation: "driftShape 12s ease-in-out 4s infinite" }} width="36" height="36" viewBox="0 0 100 100" fill="#C8873A"><path d="M38 0 H62 V38 H100 V62 H62 V100 H38 V62 H0 V38 H38 Z"/></svg>
          {/* center-top pentagon */}
          <svg className="absolute" style={{ left: "48%", top: "3%", opacity: 0.22, animation: "floatShape 15s ease-in-out 5s infinite" }} width="34" height="34" viewBox="0 0 100 100" fill="#7A9E7E"><path d="M50 2 L97 37 L79 96 L21 96 L3 37 Z"/></svg>
          {/* center-bottom triangle down */}
          <svg className="absolute" style={{ left: "50%", bottom: "5%", opacity: 0.24, animation: "driftShape 8s ease-in-out 0.5s infinite" }} width="32" height="32" viewBox="0 0 100 100" fill="#E07A5F"><path d="M50 95 L3 10 L97 10 Z"/></svg>
        </div>

        <div
          ref={categoriesBlock.ref}
          className="relative z-10 mx-auto max-w-5xl"
        >
          {/* Header */}
          <div
            className="mb-12 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"
            style={{
              opacity: categoriesBlock.visible ? 1 : 0,
              transform: categoriesBlock.visible ? "translateY(0)" : "translateY(32px)",
              transition: "opacity 0.8s ease, transform 0.8s ease",
            }}
          >
            <div>
              <p className="text-xs uppercase tracking-[0.3em]" style={{ fontFamily: "var(--font-dm-sans)", color: "#c8873a" }}>What We Offer</p>
              <h2
                className="mt-2 text-3xl leading-snug text-foreground sm:text-4xl text-balance"
                style={{ fontFamily: "var(--font-cormorant)", fontWeight: 600 }}
              >
                Everything a playschool needs, <br className="hidden md:block" />under one roof.
              </h2>
            </div>
            <Link
              href="/#accessories"
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-xs uppercase tracking-widest text-foreground transition-colors hover:bg-foreground hover:text-background"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              Browse All Products
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Link>
          </div>

          {/* 2×2 Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {categories.map((cat, i) => {
              const c = CARD_COLORS[i];
              return (
                <div
                  key={i}
                  className="group relative flex flex-col gap-5 overflow-hidden rounded-xl border border-white/60 p-7 shadow-sm"
                  style={{
                    background: c.bg,
                    opacity: categoriesBlock.visible ? 1 : 0,
                    transform: categoriesBlock.visible ? "translateY(0)" : "translateY(40px)",
                    transition: `opacity 0.7s ease ${0.05 + i * 0.12}s, transform 0.7s ease ${0.05 + i * 0.12}s, box-shadow 0.3s ease`,
                  }}
                >
                  {/* Hover half-fill: bottom half lights up on hover */}
                  <div
                    className="absolute inset-x-0 bottom-0 h-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-b-xl"
                    style={{ background: c.hoverBg }}
                  />

                  {/* Icon badge */}
                  <div
                    className="relative z-10 flex h-14 w-14 items-center justify-center rounded-lg shadow-md"
                    style={{ background: c.iconBg, color: c.iconFg }}
                  >
                    {cat.icon}
                  </div>

                  {/* Text */}
                  <h3
                    className="relative z-10 text-xl font-semibold text-balance"
                    style={{ fontFamily: "var(--font-cormorant)", fontWeight: 700, color: c.title }}
                  >
                    {cat.title}
                  </h3>
                  <p
                    className="relative z-10 flex-1 text-sm leading-relaxed"
                    style={{ fontFamily: "var(--font-dm-sans)", color: "#44403c" }}
                  >
                    {cat.body}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Mobile browse button */}
          <div className="mt-10 sm:hidden">
            <Link
              href="/#accessories"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-border px-5 py-3 text-xs uppercase tracking-widest text-foreground transition-colors hover:bg-foreground hover:text-background"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              Browse All Products
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ── QUALITY BANNER — classroom image background ── */}
      <section className="relative overflow-hidden px-6 py-20 md:px-16 md:py-28 lg:px-24">
        {/* Background image */}
        <Image
          src="/images/quality-banner-classroom.png"
          alt="Colorful Montessori kindergarten classroom"
          fill
          className="object-cover object-center"
        />
        {/* Strong overlay — dark centre so white text pops */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(20,10,4,0.82) 0%, rgba(20,10,4,0.90) 100%)",
          }}
        />
        {/* Content */}
        <div
          ref={valuesBlock.ref}
          className="relative z-10 mx-auto max-w-4xl text-center"
          style={{
            opacity: valuesBlock.visible ? 1 : 0,
            transform: valuesBlock.visible ? "translateY(0)" : "translateY(40px)",
            transition: "opacity 0.85s ease, transform 0.85s ease",
          }}
        >
          <p
            className="text-xs uppercase tracking-[0.3em]"
            style={{ fontFamily: "var(--font-dm-sans)", color: "#e8c07a" }}
          >
            Quality You Can Trust
          </p>
          <h2
            className="mx-auto mt-4 max-w-2xl text-3xl leading-snug text-white sm:text-4xl md:text-5xl text-balance"
            style={{ fontFamily: "var(--font-cormorant)", fontWeight: 600 }}
          >
            Safe by design.{" "}
            <span style={{ color: "#e8c07a" }}>Built to last.</span>
          </h2>
          <p
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed"
            style={{ fontFamily: "var(--font-dm-sans)", color: "rgba(255,255,255,0.80)" }}
          >
            We are committed to material safety and exceptional craftsmanship at every step. Our ISO-certified manufacturing processes ensure that every toy, every shelf, and every set of Montessori materials meets the highest standards — because children deserve nothing less. We serve educators, schools, and institutions across India and beyond.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/#accessories"
              className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-xs uppercase tracking-widest transition-all hover:scale-105"
              style={{
                fontFamily: "var(--font-dm-sans)",
                background: "#e8c07a",
                color: "#2e1a0e",
                fontWeight: 600,
                boxShadow: "0 4px 24px rgba(232,192,122,0.35)",
              }}
            >
              Explore Our Products
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-xs uppercase tracking-widest font-bold text-white transition-all hover:brightness-90 shadow-2xl"
              style={{ fontFamily: "var(--font-dm-sans)", background: "#1a1a1a" }}
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      <FooterSection />

      <style jsx global>{`
        @keyframes heroFadeUp {
          from { opacity: 0; transform: translateY(32px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </main>
  );
}
