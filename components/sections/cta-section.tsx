"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-br from-background via-white/50 to-background"
      aria-label="Get in touch"
    >
      <div className="mx-auto max-w-7xl px-6 py-24 md:px-12 lg:px-20 lg:py-32 relative z-10">
        
        {/* Two-column layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_1fr] items-center">

          {/* Left column — blurred image background with overlay */}
          <div
            className="relative h-80 md:h-96 lg:h-[500px] overflow-hidden rounded-2xl"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(-40px)",
              transition: "opacity 0.9s ease 0.2s, transform 0.9s ease 0.2s",
            }}
          >
            {/* Background image — clear and unblurred */}
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_d53wxsd53wxsd53w-bZBTYkqWNQtwrpTk7YqFWIv0HYaGWh.png"
              alt="Montessori classroom with wooden learning materials"
              fill
              className="object-cover"
              style={{
                filter: "brightness(1) contrast(1.05)",
              }}
            />

            {/* Soft overlay gradient */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "linear-gradient(135deg, rgba(240,232,216,0.08) 0%, rgba(200,135,58,0.05) 100%)",
              }}
            />

            {/* Accent element */}
            <div
              className="absolute bottom-6 left-6 w-24 h-24 rounded-full"
              style={{
                background: "radial-gradient(circle at 30% 30%, rgba(200,135,58,0.3), rgba(200,135,58,0.05))",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(200,135,58,0.2)",
              }}
            />
          </div>

          {/* Right column — CTA content */}
          <div
            className="flex flex-col justify-center"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(40px)",
              transition: "opacity 0.9s ease 0.3s, transform 0.9s ease 0.3s",
            }}
          >
            {/* Eyebrow */}
            <p className="mb-3 text-xs uppercase tracking-[0.35em] text-amber-700 font-sans font-semibold">
              Get In Touch
            </p>

            {/* Main heading */}
            <h2
              className="mb-6 text-4xl md:text-5xl lg:text-6xl font-serif tracking-tight text-foreground"
              style={{ lineHeight: 1.15 }}
            >
              Let&apos;s Talk
            </h2>

            {/* Description */}
            <p className="mb-8 text-base md:text-lg leading-relaxed text-foreground/75 max-w-md">
              Whether you&apos;re a school administrator, educator, or parent, we&apos;d love to discuss how TG Montessori materials can transform learning experiences. Reach out today.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground text-background px-7 py-3 text-sm font-semibold transition-all hover:gap-3 hover:shadow-lg hover:scale-105 font-sans"
              >
                Contact Us
                <ArrowUpRight size={16} />
              </Link>

              <Link
                href="#"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-white/40 backdrop-blur-sm text-foreground px-7 py-3 text-sm font-semibold transition-all hover:bg-white/60 hover:border-foreground/40 font-sans"
              >
                Learn More
                <ArrowUpRight size={16} />
              </Link>
            </div>

            {/* Contact info snippet */}
            <div
              className="mt-12 pt-8 border-t border-border/40"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(12px)",
                transition: "opacity 0.9s ease 0.5s, transform 0.9s ease 0.5s",
              }}
            >
              <p className="text-xs uppercase tracking-[0.25em] text-amber-700 font-sans font-semibold mb-4 text-center">
                Reach Out
              </p>
              <div className="space-y-3 text-sm text-foreground font-sans text-center">
                <p>
                  <a
                    href="tel:+918593940777"
                    className="font-semibold text-amber-700 hover:text-amber-900 transition-colors"
                  >
                    +91 8593-940777
                  </a>
                </p>
                <p>
                  <a
                    href="tel:+918608263119"
                    className="font-semibold text-amber-700 hover:text-amber-900 transition-colors"
                  >
                    +91 86082 63119
                  </a>
                </p>
                <p>
                  <a
                    href="tel:+918891888388"
                    className="font-semibold text-amber-700 hover:text-amber-900 transition-colors"
                  >
                    +91 88918 88388
                  </a>
                </p>
                <p>
                  Email:{" "}
                  <a
                    href="mailto:tgmontindia@gmail.com"
                    className="font-semibold text-amber-700 hover:text-amber-900 transition-colors"
                  >
                    tgmontindia@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
