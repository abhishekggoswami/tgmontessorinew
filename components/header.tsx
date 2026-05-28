"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home",       href: "/"            },
  { label: "About",      href: "/about"       },
  { label: "Products",   href: "/products"    },
  { label: "Location",   href: "#location"    },
  { label: "Philosophy", href: "#mission"     },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("");
  const [isOverLight, setIsOverLight] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const pathname = usePathname();
  
  // Check if we're on about or products page (should always have dark button)
  const isSubPage = pathname === "/about" || pathname === "/products";

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile, { passive: true });
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 40);
      setIsOverLight(y > window.innerHeight * 0.85);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={
          isScrolled
            ? {
                background: "rgba(250,248,245,0.94)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                borderBottom: "1px solid #E2D9CE",
                boxShadow: "0 2px 24px rgba(92,61,30,0.08)",
                transform: "translateY(0)",
                opacity: 1,
              }
            : isMobile
              ? {
                  // Mobile: transparent navbar blends with hero section
                  background: "transparent",
                  backdropFilter: "none",
                  WebkitBackdropFilter: "none",
                  transform: "translateY(0)",
                  opacity: 1,
                }
              : {
                  // Desktop: transparent hero navbar
                  background: "transparent",
                  transform: "translateY(0)",
                  opacity: 1,
                }
        }
      >
        {/* Wood-grain accent line on scroll */}
        <div
          className="absolute bottom-0 left-0 h-[2px] transition-all duration-700"
          style={{
            width: isScrolled ? "100%" : "0%",
            background: "linear-gradient(90deg, transparent 0%, #c8873a 20%, #e6b87a 50%, #c8873a 80%, transparent 100%)",
            opacity: isScrolled ? 1 : 0,
          }}
          aria-hidden="true"
        />

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">

          {/* Logo */}
          <Link href="#hero" className="flex items-center gap-3 group">
            <div className="relative">
              <Image
                src="/images/tg-montessori-logo.png"
                alt="TG Montessori Logo"
                width={38}
                height={38}
                className="h-9 w-9 object-contain transition-transform duration-300 group-hover:scale-110"
                style={{
                  filter: isScrolled
                    ? "none"
                    : "none",
                }}
              />
            </div>
            <div className="flex flex-col leading-none">
              <span
                className="text-lg md:text-xl tracking-tight"
                style={{
                  fontFamily: "var(--font-cormorant), Georgia, serif",
                  fontWeight: 600,
                  letterSpacing: "0.04em",
                  color: !isScrolled ? "rgba(255,255,255,0.98)" : "#3a2210",
                  transition: "color 0.5s ease",
                }}
              >
                TG Montessori
              </span>
              <span
                className="text-[8px] md:text-[9px] uppercase tracking-[0.25em]"
                style={{
                  fontFamily: "var(--font-dm-sans), sans-serif",
                  color: !isScrolled ? "rgba(255,255,255,0.7)" : "#9a7c5a",
                  transition: "color 0.5s ease",
                }}
              >
                Handcrafted for Curious Minds
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-9 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setActiveLink(link.href)}
                className="relative group"
                style={{
                  fontFamily: "var(--font-dm-sans), sans-serif",
                  fontSize: "13px",
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: isScrolled
                    ? activeLink === link.href ? "#3a2210" : "#6b5040"
                    : activeLink === link.href
                      ? "rgba(255,255,255,1)"
                      : "rgba(255,255,255,0.82)",
                  textShadow: isScrolled ? "none" : "0 0 16px rgba(255,255,255,0.25)",
                  transition: "color 0.3s ease, text-shadow 0.3s ease",
                }}
              >
                {link.label}
                {/* Hover underline */}
                <span
                  className="absolute -bottom-0.5 left-0 h-px transition-all duration-300 ease-out"
                  style={{
                    width: activeLink === link.href ? "100%" : "0%",
                    background: isScrolled ? "#c8873a" : "rgba(255,255,255,0.7)",
                  }}
                />
                <span
                  className="absolute -bottom-0.5 left-0 h-px w-0 transition-all duration-300 ease-out group-hover:w-full"
                  style={{
                    background: isScrolled ? "#c8873a" : "rgba(255,255,255,0.7)",
                  }}
                />
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex">
            <Link
              href="/contact"
              className="group relative overflow-hidden flex items-center gap-2 px-6 py-2.5 rounded-full transition-all duration-400"
              style={
                isScrolled
                  ? {
                      background: "#2e1a0e",
                      color: "#f5ece2",
                      boxShadow: "0 4px 18px rgba(46,26,14,0.25)",
                      fontFamily: "var(--font-dm-sans), sans-serif",
                      fontSize: "12.5px",
                      fontWeight: 500,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                    }
                  : {
                      background: "rgba(255,255,255,0.10)",
                      color: "rgba(255,255,255,0.95)",
                      border: "2px solid rgba(255,255,255,0.75)",
                      backdropFilter: "blur(12px)",
                      boxShadow: "0 0 20px rgba(255,255,255,0.12), inset 0 0 12px rgba(255,255,255,0.05)",
                      fontFamily: "var(--font-dm-sans), sans-serif",
                      fontSize: "12.5px",
                      fontWeight: 500,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                    }
              }
            >
              {/* Shimmer sweep */}
              <span
                className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-18deg] bg-white/10 transition-transform duration-700 group-hover:translate-x-[200%]"
                aria-hidden="true"
              />
              <span className="relative z-10">Contact</span>
              {/* Animated dot */}
              <span
                className="relative z-10 h-1.5 w-1.5 rounded-full transition-all duration-300 group-hover:scale-150"
                style={{
                  background: isScrolled ? "#c8873a" : "rgba(255,255,255,0.7)",
                }}
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="transition-colors md:hidden"
            style={{ color: isScrolled ? "#3a2210" : isMobile && !isScrolled ? "rgba(255,255,255,0.98)" : "#3a2210" }}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div
            className="px-6 py-8 md:hidden"
            style={{ background: "rgba(250,248,245,0.97)", borderTop: "1px solid #E2D9CE" }}
          >
            <nav className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-base font-medium uppercase tracking-widest transition-colors"
                  style={{
                    fontFamily: "var(--font-dm-sans), sans-serif",
                    color: "#5c3d1e",
                  }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                className="mt-4 rounded-full px-5 py-3 text-center text-xs font-medium uppercase tracking-widest"
                style={{
                  fontFamily: "var(--font-dm-sans), sans-serif",
                  background: "#2e1a0e",
                  color: "#f5ece2",
                }}
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Fixed Contact Us button — bottom-right (hidden on mobile) */}
      <a
        href="https://wa.link/e5k9v8"
        target="_blank"
        rel="noopener noreferrer"
        className="group fixed bottom-6 right-6 z-50 hidden sm:flex items-center gap-3 overflow-hidden rounded-full px-5 py-3 md:px-6 md:py-3.5 transition-all duration-400 hover:scale-105"
        style={{
          fontFamily: "var(--font-dm-sans), sans-serif",
          fontSize: "12px",
          fontWeight: 500,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          background: (isSubPage || isOverLight)
            ? "rgba(10,10,10,0.88)"
            : "rgba(255,255,255,0.12)",
          border: (isSubPage || isOverLight)
            ? "1px solid rgba(0,0,0,0.15)"
            : "1px solid rgba(255,255,255,0.28)",
          backdropFilter: "blur(18px)",
          color: "#ffffff",
          boxShadow: (isSubPage || isOverLight)
            ? "0 8px 32px rgba(0,0,0,0.35)"
            : "0 8px 32px rgba(0,0,0,0.2)",
        }}
      >
        <span className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-18deg] bg-white/10 transition-transform duration-700 group-hover:translate-x-[200%]" aria-hidden="true" />
        <span className="relative z-10">Contact Us</span>
        <span
          className="relative z-10 flex h-6 w-6 items-center justify-center rounded-full"
          style={{ background: "rgba(255,255,255,0.15)" }}
          aria-hidden="true"
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
      </a>
    </>
  );
}
