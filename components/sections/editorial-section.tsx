"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";

const stats = [
  { label: "Products",  value: "500+" },
  { label: "Schools",   value: "200+" },
  { label: "Children",  value: "50K+" },
  { label: "Years",     value: "5+"   },
];

const quotes = [
  "Every child deserves tools that respect their intelligence.",
  "We don't sell toys. We craft the first steps of a lifelong journey.",
  "Five years of work. One mission — make learning beautiful.",
];

export function EditorialSection() {
  const sectionRef              = useRef<HTMLDivElement>(null);
  const [inView, setInView]     = useState(false);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [quoteVis, setQuoteVis] = useState(true);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) io.observe(sectionRef.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setQuoteVis(false);
      setTimeout(() => {
        setQuoteIdx(p => (p + 1) % quotes.length);
        setQuoteVis(true);
      }, 380);
    }, 4200);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="mission"
      ref={sectionRef}
      className="relative overflow-hidden bg-background"
    >
      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center px-4 py-12 md:px-12 md:py-24 lg:px-16 lg:py-32 mx-auto w-full max-w-7xl overflow-hidden">
        
        {/* LEFT — Founder Photo */}
        <div
          className="relative z-10 order-2 md:order-1 rounded-2xl overflow-hidden w-full"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(28px)",
            transition: "opacity 0.8s ease 0.1s, transform 0.8s ease 0.1s",
            aspectRatio: "3/4",
          }}
        >
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_ewu5s2ewu5s2ewu5-PSO9vgy02cVBoK7kBkDCpYrI0hFykQ.png"
            alt="Illiyas T. Founder of TG Montessori"
            fill
            style={{ objectFit: "cover", objectPosition: "center top" }}
            priority
          />
          
          {/* Gold Experience Badge — covers watermark */}
          <div
            className="absolute m-1 bottom-0 right-0 rounded-full flex items-center justify-center"
            style={{
              width: "72px",
              height: "72px",
              background: "linear-gradient(145deg, #D4A853 0%, #C8873A 30%, #B8762F 60%, #D4A853 100%)",
              boxShadow: "0 4px 20px rgba(200,135,58,0.5), inset 0 1px 2px rgba(255,255,255,0.4), inset 0 -1px 2px rgba(0,0,0,0.2)",
              border: "2px solid #E5C06E",
            }}
          >
            <div className="text-center">
              <p
                className="font-bold"
                style={{ 
                  fontSize: "20px", 
                  color: "#1a1a1a", 
                  lineHeight: 1,
                  textShadow: "0 1px 1px rgba(255,255,255,0.3)"
                }}
              >
                5+
              </p>
              <p
                className="uppercase tracking-[0.08em] font-bold"
                style={{ 
                  fontSize: "7px", 
                  color: "#2a2a2a", 
                  marginTop: "2px",
                  textShadow: "0 1px 1px rgba(255,255,255,0.2)"
                }}
              >
                Years Exp.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT — Content */}
        <div
          className="relative z-10 order-1 md:order-2 flex flex-col justify-start gap-8"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateX(0)" : "translateX(28px)",
            transition: "opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s",
          }}
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <div className="h-px w-8" style={{ background: "#C8873A" }} />
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-700">
              The Founder
            </p>
          </div>

          {/* Name */}
          <div>
            <h2
              className="leading-tight text-balance mb-4"
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(2.5rem, 4vw, 3.5rem)",
                fontWeight: 600,
                color: "#1a1a1a",
              }}
            >
              Illiyas{" "}
              <span style={{ color: "#C8873A" }}>T.</span>
            </h2>

            {/* Role pill */}
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mt-3"
              style={{
                background: "rgba(200,135,58,0.1)",
                border: "1px solid rgba(200,135,58,0.25)",
              }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full flex-shrink-0"
                style={{ background: "#C8873A" }}
              />
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-700">
                Founder &amp; Visionary
              </span>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px w-12" style={{ background: "rgba(200,135,58,0.3)" }} />

          {/* Rotating Quote */}
          <div
            className="rounded-lg px-6 py-5 border"
            style={{
              background: "rgba(200,135,58,0.05)",
              borderColor: "rgba(200,135,58,0.15)",
              opacity: quoteVis ? 1 : 0,
              transition: "opacity 0.3s ease",
              minHeight: "80px",
              display: "flex",
              alignItems: "center"
            }}
          >
            <p
              className="text-lg leading-relaxed italic font-serif"
              style={{ color: "#2a2a2a" }}
            >
              "{quotes[quoteIdx]}"
            </p>
          </div>

          {/* Bio text */}
          <div className="space-y-4">
            <p
              className="text-base leading-relaxed font-serif"
              style={{ color: "#4a4a4a" }}
            >
              Over five years ago, Illiyas T set out from a modest workshop in India with one conviction—every child deserves Montessori-quality learning tools. He personally sourced every plank of hardwood and every drop of child-safe finish.
            </p>
            <p
              className="text-base leading-relaxed font-serif"
              style={{ color: "#4a4a4a" }}
            >
              Today TG Montessori reaches 200+ schools and 50,000 children. Every piece still carries the same quiet integrity: made by hand, built to last, designed to ignite curiosity.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mt-8 pt-8 border-t" style={{ borderColor: "rgba(200,135,58,0.15)" }}>
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "clamp(1.5rem, 2.5vw, 2.2rem)",
                    fontWeight: 600,
                    color: "#1a1a1a",
                    lineHeight: 1,
                  }}
                >
                  {s.value}
                </p>
                <p
                  className="uppercase tracking-wider mt-2"
                  style={{ fontSize: "10px", fontWeight: 700, color: "#C8873A", letterSpacing: "0.08em" }}
                >
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
