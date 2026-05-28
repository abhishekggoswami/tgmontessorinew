"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const TITLES = [
  "Learning Through Play.",
  "Built for Little Minds.",
  "Safe. Fun. Bright.",
  "Crafted with Care.",
];

/*
  Toy images positioned around the panel.
  mobileHide: true → hidden on small screens to reduce clutter.
*/
const TOY_IMAGES = [
  {
    src:        "/images/toy-pink-tower.png",
    alt:        "Pink Tower",
    x: "3%", y: "15%",
    width: 110, height: 220,
    opacity: 0.18,
    enterClass: "toy-enter-left",
    floopClass: "toy-float-loop",
    enterDelay: "0.1s",
    floopDelay: "1.2s",
    rotate: -6,
    mobileHide: false,
  },
  {
    src:        "/images/toy-triangle-box.png",
    alt:        "Triangle Box",
    x: "74%", y: "4%",
    width: 180, height: 160,
    opacity: 0.18,
    enterClass: "toy-enter-top",
    floopClass: "toy-drift-loop",
    enterDelay: "0.35s",
    floopDelay: "1.45s",
    rotate: 8,
    mobileHide: false,
  },
  {
    src:        "/images/toy-alphabet-cards.png",
    alt:        "Alphabet Card Box",
    x: "5%", y: "62%",
    width: 170, height: 150,
    opacity: 0.18,
    enterClass: "toy-enter-bottom",
    floopClass: "toy-float-loop",
    enterDelay: "0.55s",
    floopDelay: "1.65s",
    rotate: -10,
    mobileHide: false,
  },
  {
    src:        "/images/toy-geometric-solids.png",
    alt:        "Geometric Solids Box",
    x: "72%", y: "60%",
    width: 200, height: 160,
    opacity: 0.18,
    enterClass: "toy-enter-right",
    floopClass: "toy-drift-loop",
    enterDelay: "0.2s",
    floopDelay: "1.3s",
    rotate: 7,
    mobileHide: false,
  },
  // Extra mobile-visible toys
  {
    src:        "/images/toy-geometric-solids.png",
    alt:        "Geometric Solids center",
    x: "38%", y: "3%",
    width: 130, height: 110,
    opacity: 0.15,
    enterClass: "toy-enter-top",
    floopClass: "toy-drift-loop",
    enterDelay: "0.45s",
    floopDelay: "1.55s",
    rotate: -5,
    mobileHide: false,
  },
  {
    src:        "/images/toy-pink-tower.png",
    alt:        "Pink Tower right",
    x: "80%", y: "38%",
    width: 75, height: 150,
    opacity: 0.15,
    enterClass: "toy-enter-right",
    floopClass: "toy-float-loop",
    enterDelay: "0.6s",
    floopDelay: "1.7s",
    rotate: 10,
    mobileHide: false,
  },
  {
    src:        "/images/toy-triangle-box.png",
    alt:        "Triangle Box bottom center",
    x: "42%", y: "75%",
    width: 140, height: 120,
    opacity: 0.15,
    enterClass: "toy-enter-bottom",
    floopClass: "toy-drift-loop",
    enterDelay: "0.75s",
    floopDelay: "1.85s",
    rotate: -8,
    mobileHide: false,
  },
  // Smaller duplicates — hidden on mobile
  {
    src:        "/images/toy-pink-tower.png",
    alt:        "Pink Tower small",
    x: "86%", y: "28%",
    width: 65, height: 130,
    opacity: 0.07,
    enterClass: "toy-enter-right",
    floopClass: "toy-float-loop",
    enterDelay: "0.7s",
    floopDelay: "1.8s",
    rotate: 12,
    mobileHide: true,
  },
  {
    src:        "/images/toy-triangle-box.png",
    alt:        "Triangle Box small",
    x: "38%", y: "76%",
    width: 110, height: 98,
    opacity: 0.07,
    enterClass: "toy-enter-bottom",
    floopClass: "toy-drift-loop",
    enterDelay: "0.9s",
    floopDelay: "2s",
    rotate: -14,
    mobileHide: true,
  },
  {
    src:        "/images/toy-alphabet-cards.png",
    alt:        "Alphabet small",
    x: "56%", y: "3%",
    width: 100, height: 88,
    opacity: 0.07,
    enterClass: "toy-enter-top",
    floopClass: "toy-float-loop",
    enterDelay: "1.1s",
    floopDelay: "2.2s",
    rotate: 5,
    mobileHide: true,
  },
  {
    src:        "/images/toy-geometric-solids.png",
    alt:        "Geometric Solids small",
    x: "18%", y: "42%",
    width: 120, height: 96,
    opacity: 0.07,
    enterClass: "toy-enter-left",
    floopClass: "toy-drift-loop",
    enterDelay: "1.3s",
    floopDelay: "2.4s",
    rotate: -8,
    mobileHide: true,
  },
  // Extra toys — hidden on mobile
  {
    src:        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_k7ro8qk7ro8qk7ro-removebg-preview-YvkjzUBwBcb139hyA8GjZHEpkzVsNx.png",
    alt:        "Wooden Tablet Box",
    x: "48%", y: "8%",
    width: 170, height: 140,
    opacity: 0.10,
    enterClass: "toy-enter-top",
    floopClass: "toy-float-loop",
    enterDelay: "0.45s",
    floopDelay: "1.55s",
    rotate: -5,
    mobileHide: true,
  },
  {
    src:        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_b56lzsb56lzsb56l-removebg-preview-3bKXwscEk5SLIwjOe6kr7OOANlfzVs.png",
    alt:        "Counting Spindle Tray",
    x: "62%", y: "70%",
    width: 185, height: 155,
    opacity: 0.10,
    enterClass: "toy-enter-bottom",
    floopClass: "toy-drift-loop",
    enterDelay: "0.65s",
    floopDelay: "1.75s",
    rotate: 9,
    mobileHide: true,
  },
  {
    src:        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_ke95h6ke95h6ke95-removebg-preview-QJjiPGeKQRi8FbKtJYgAGnHflyhtBI.png",
    alt:        "Geometric Insets Tray",
    x: "20%", y: "70%",
    width: 195, height: 145,
    opacity: 0.10,
    enterClass: "toy-enter-bottom",
    floopClass: "toy-float-loop",
    enterDelay: "0.80s",
    floopDelay: "1.90s",
    rotate: -12,
    mobileHide: true,
  },
  {
    src:        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_vtzwkovtzwkovtzw__1_-removebg-preview-9t28t4rSEK2DbYkUp8teMTYZfFXG57.png",
    alt:        "Colored Disc Box",
    x: "80%", y: "42%",
    width: 175, height: 135,
    opacity: 0.10,
    enterClass: "toy-enter-right",
    floopClass: "toy-drift-loop",
    enterDelay: "0.25s",
    floopDelay: "1.35s",
    rotate: 6,
    mobileHide: true,
  },
];

export function PhilosophySection() {
  const descriptionRef  = useRef<HTMLDivElement>(null);
  const [titleIdx, setTitleIdx]         = useState(0);
  const [titleVisible, setTitleVisible] = useState(true);
  const [descriptionProgress, setDescriptionProgress] = useState(0);
  const [sectionVisible, setSectionVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Auto-cycle titles
  useEffect(() => {
    const interval = setInterval(() => {
      setTitleVisible(false);
      setTimeout(() => {
        setTitleIdx((prev) => (prev + 1) % TITLES.length);
        setTitleVisible(true);
      }, 400);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  // Fade-in on entry
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setSectionVisible(true); },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Description word-reveal on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (!descriptionRef.current) return;
      const descRect    = descriptionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const startTrigger = windowHeight * 0.85;
      const endTrigger   = windowHeight * 0.1;
      if (descRect.top < startTrigger) {
        const p = Math.max(0, Math.min(1, (startTrigger - descRect.top) / (startTrigger - endTrigger)));
        setDescriptionProgress(p);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="products" className="bg-background overflow-hidden w-full">

      {/* ── Hero panel — fixed height, toys in background, cycling title ── */}
      <div
        ref={sectionRef}
        className="relative w-full flex items-center justify-center"
        style={{ minHeight: "100vh" }}
      >
        {/* Toy image background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {TOY_IMAGES.map((toy, i) => (
            <div
              key={i}
              className={`${toy.enterClass} ${toy.mobileHide ? "hidden md:block" : ""}`}
              style={{
                position:           "absolute",
                left:               toy.x,
                top:                toy.y,
                animationDelay:     toy.enterDelay,
                animationFillMode:  "both",
                willChange:         "transform, opacity",
              }}
            >
              <div
                className={toy.floopClass}
                style={{
                  animationDelay: toy.floopDelay,
                  transform:      `rotate(${toy.rotate}deg)`,
                }}
              >
                <Image
                  src={toy.src}
                  alt={toy.alt}
                  width={toy.width}
                  height={toy.height}
                  style={{ opacity: toy.opacity }}
                  draggable={false}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Cycling title */}
        <div
          className="relative z-10 px-4 text-center"
          style={{
            opacity:    sectionVisible ? 1 : 0,
            transform:  sectionVisible ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.8s ease, transform 0.8s ease",
          }}
        >
          <h2
            className="text-[9vw] sm:text-[7vw] md:text-[5.5vw] lg:text-[4.5vw] font-medium leading-tight tracking-tighter text-foreground"
            style={{
              opacity:    titleVisible ? 1 : 0,
              transform:  titleVisible ? "translateY(0)" : "translateY(-16px)",
              transition: "opacity 0.38s ease, transform 0.38s ease",
            }}
          >
            {TITLES[titleIdx]}
          </h2>
        </div>
      </div>

      {/* ── Description ── */}
      <div
        ref={descriptionRef}
        className="px-6 pt-12 pb-16 md:px-12 md:pt-16 md:pb-24 lg:px-20"
      >
        <div className="text-center max-w-3xl mx-auto">
          <p className="leading-relaxed text-foreground/85 text-lg md:text-2xl lg:text-3xl text-center">
            {(() => {
              const text = "At TG Montessori, we supply premium educational toys and playschool equipment designed to spark curiosity, creativity, and joy in every child. From colorful building blocks to sensory play sets, our products are crafted with safety and learning in mind.";
              const words = text.split(" ");
              const elements: React.ReactNode[] = [];
              let i = 0;
              while (i < words.length) {
                const wordProgress = Math.max(0, Math.min(1, descriptionProgress * words.length - i));
                const revealStyle = {
                  opacity:    wordProgress,
                  filter:     `blur(${(1 - wordProgress) * 30}px)`,
                  transition: "opacity 0.3s ease, filter 0.3s ease",
                };
                if (words[i] === "TG" && words[i + 1]?.startsWith("Montessori")) {
                  const w2Progress = Math.max(0, Math.min(1, descriptionProgress * words.length - (i + 1)));
                  const combinedOpacity = Math.min(wordProgress, w2Progress);
                  elements.push(
                    <span
                      key={i}
                      style={{
                        opacity:    combinedOpacity,
                        filter:     `blur(${(1 - combinedOpacity) * 30}px)`,
                        transition: "opacity 0.3s ease, filter 0.3s ease",
                        display:    "inline",
                      }}
                    >
                      <span className="brand-highlight">TG&nbsp;{words[i + 1]}</span>
                    </span>
                  );
                  elements.push(" ");
                  i += 2;
                } else {
                  elements.push(
                    <span key={i} style={revealStyle}>
                      {words[i]}
                      {i < words.length - 1 ? " " : ""}
                    </span>
                  );
                  i++;
                }
              }
              return elements;
            })()}
          </p>
        </div>
      </div>

      {/* ── Classroom Gallery ── */}
      <ClassroomGallery />
    </section>
  );
}


const CLASSROOM_IMAGES = [
  {
    src: "/images/montessori-classroom-modern.png",
    alt: "Wide modern Montessori classroom with wooden shelves and garden view",
    span: "md:col-span-2 md:row-span-1",
  },
  {
    src: "/images/spaces-inspire-classroom-new.png",
    alt: "Children in uniforms working independently at Montessori tables",
    span: "md:col-span-1 md:row-span-2",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_8d5s0n8d5s0n8d5s-DdEkgYzbRQDC84rK9TyKkMhij3W5sb.png",
    alt: "Educators and children laughing together with colorful wooden toys",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_1fphyt1fphyt1fph-uNWq0UHKgUfWlv8ZWzw5CktYQUGzQf.png",
    alt: "Toddler building the pink tower beside a full Montessori shelf",
    span: "md:col-span-1 md:row-span-2",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_isj03nisj03nisj0-heD4vyCisgNUvx5k94LxbPaU557uTQ.png",
    alt: "Bright mint classroom with rainbow blinds and children on floor mats",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_d4i90xd4i90xd4i9-Jubl2ruM2Vofv1i0POyWAscibvZqXd.png",
    alt: "Home-style classroom with children on mats using cylinders and beads",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_d53wxsd53wxsd53w-NdXxMz4nvfoglHJYj3ddzGK3bMUyiz.png",
    alt: "Montessori shelf flat-lay with pencil boxes and color cylinders",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_69wsgb69wsgb69ws-lKKoh9QrCsUcjprzX0Mea9oxfkJkyu.png",
    alt: "Clean modern empty Montessori classroom with glass walls and garden",
    span: "md:col-span-1 md:row-span-1",
  },
];

function ClassroomGallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef} className="w-full overflow-hidden px-4 pb-24 md:px-8 lg:px-12">
      {/* Header */}
      <div
        className="mb-10 text-center"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(28px)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
        }}
      >
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-amber-700 mb-3">
          Spaces That Inspire
        </p>
        <h3
          className="text-3xl font-semibold text-foreground text-balance md:text-4xl"
          style={{ fontFamily: "var(--font-cormorant), serif" }}
        >
          What a Montessori Environment Could Look Like
        </h3>
        <p className="mt-3 text-base leading-relaxed text-foreground/80 max-w-xl mx-auto font-serif">
          Thoughtfully arranged materials, low open shelves, and child-centered spaces — this is the environment our tools are designed to bring to life.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="w-full grid grid-cols-1 md:grid-cols-3 md:grid-rows-3 gap-3 md:h-[820px]">
        {CLASSROOM_IMAGES.map((img, i) => (
          <div
            key={i}
            className={`relative w-full overflow-hidden rounded-2xl bg-card ${img.span} group h-[200px] md:h-auto`}
            style={{
              opacity: visible ? 1 : 0,
              transform: visible
                ? "scale(1) translateY(0)"
                : `scale(0.93) translateY(${i % 2 === 0 ? "40px" : "-40px"})`,
              transition: `opacity 0.65s ease ${i * 0.08}s, transform 0.65s ease ${i * 0.08}s`,
            }}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover  transition-transform duration-700 ease-out group-hover:scale-105  ]"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            {/* subtle bottom vignette for legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
        ))}
      </div>

      {/* Footnote */}
      <p className="mt-5 text-center text-xs text-foreground/50 tracking-wide">
        Illustrative environments — not representations of specific TG Montessori client schools.
      </p>
    </div>
  );
}
