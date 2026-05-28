"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from "lucide-react";

const DETAILS = [
  {
    icon: MapPin,
    label: "Address",
    lines: ["TG Montessori Materials Manufacturers", "KSEB Rd, Manoor, Othukkungal,", "Ponmala, Kerala 676528"],
  },
  {
    icon: Phone,
    label: "Phone",
    lines: ["+91 8593-940777", "+91 88918 88388"],
  },
  {
    icon: Mail,
    label: "Email",
    lines: ["tgmontessori@gmail.com"],
  },
  {
    icon: Clock,
    label: "Hours",
    lines: ["Monday – Saturday: 9 AM – 6 PM", "Sunday: Closed"],
  },
];

export function MapSection() {
  const sectionRef = useRef<HTMLElement>(null);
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
    <section
      id="location"
      ref={sectionRef}
      className="border-t border-border bg-background/85 relative overflow-hidden"
      aria-label="Our location"
    >
      {/* Animated background wooden shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Floating cube */}
        <div
          className="absolute top-10 left-12 w-16 h-16 rounded-md opacity-25"
          style={{
            background: "linear-gradient(135deg, #d4a574 0%, #c8873a 50%, #9a6c30 100%)",
            animation: "float 6s ease-in-out infinite",
          }}
          aria-hidden="true"
        />
        {/* Floating rectangle */}
        <div
          className="absolute top-1/2 right-6 w-16 h-10 rounded-lg opacity-20"
          style={{
            background: "linear-gradient(135deg, #b8955f 0%, #a67c3a 50%, #7a5d28 100%)",
            animation: "float 8s ease-in-out infinite 1s",
          }}
          aria-hidden="true"
        />
        {/* Floating cylinder */}
        <div
          className="absolute bottom-20 left-1/3 w-12 h-20 rounded-full opacity-18"
          style={{
            background: "linear-gradient(90deg, #d4a574 0%, #c8873a 50%, #9a6c30 100%)",
            animation: "float 7s ease-in-out infinite 2s",
          }}
          aria-hidden="true"
        />
        {/* Floating triangle */}
        <div
          className="absolute top-1/3 right-1/4 w-0 h-0 opacity-20"
          style={{
            borderLeft: "16px solid transparent",
            borderRight: "16px solid transparent",
            borderBottom: "28px solid #c8873a",
            animation: "float 9s ease-in-out infinite 0.5s",
          }}
          aria-hidden="true"
        />
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotateZ(0deg); opacity: 0.15; }
          50% { transform: translateY(-20px) rotateZ(5deg); opacity: 0.25; }
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 lg:px-20 lg:py-28 relative z-10">

        {/* Section header */}
        <div
          className="mb-14 transition-all duration-700"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(32px)",
          }}
        >
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-amber-700">
            Find Us
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Visit Our Workshop
          </h2>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.6fr]">

          {/* Left — info panel */}
          <div
            className="flex flex-col gap-8 transition-all duration-700 delay-100"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(-32px)",
            }}
          >
            {DETAILS.map(({ icon: Icon, label, lines }) => (
              <div key={label} className="flex items-start gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-secondary">
                  <Icon size={16} className="text-foreground" />
                </div>
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-amber-700">
                    {label}
                  </p>
                  {lines.map((line) => (
                    <p key={line} className="text-sm leading-relaxed text-foreground font-serif">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}

            {/* Get directions CTA */}
            <a
              href="https://www.google.com/maps/place/TG+MONTESSORI+MATERIALS+MANUFACTURERS/@11.0275783,76.0341427,17z"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-2 flex w-fit items-center gap-3 border-b border-foreground pb-1 text-sm font-semibold text-foreground transition-all duration-200 hover:gap-4"
              aria-label="Open in Google Maps"
            >
              Get Directions
              <ArrowUpRight
                size={15}
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          {/* Right — embedded map */}
          <div
            className="overflow-hidden rounded-xl border border-border w-full transition-all duration-700 delay-200"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(32px)",
            }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.147231695108!2d76.03414269999999!3d11.0275783!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba64ba03018e35d%3A0xc9e8d698c6149e3b!2sTG%20MONTESSORI%20MATERIALS%20MANUFACTURERS!5e0!3m2!1sen!2sin!4v1778934068038!5m2!1sen!2sin"
              width="100%"
              className="h-64 sm:h-80 md:h-[440px] max-w-full"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="TG Montessori Materials Manufacturers location"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
