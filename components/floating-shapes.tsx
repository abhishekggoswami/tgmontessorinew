"use client";

/**
 * FloatingShapes — sitewide decorative background layer
 * Fixed behind all content (z-0). Uses stars, diamonds, triangles,
 * hexagons, and cross/plus shapes — NO circles per brand brief.
 * Each shape gently floats/drifts with a unique duration and delay.
 */

export function FloatingShapes() {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    >
      {shapes.map((s, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            left: s.left,
            top: s.top,
            opacity: s.opacity,
            animation: `${s.animation} ${s.duration}s ease-in-out ${s.delay}s infinite`,
            willChange: "transform",
          }}
        >
          <svg
            width={s.size}
            height={s.size}
            viewBox="0 0 100 100"
            fill={s.color}
            style={{ display: "block" }}
          >
            {s.path}
          </svg>
        </div>
      ))}
    </div>
  );
}

/* ── Shape path helpers ── */
// 4-point star
const star4 = (
  <path d="M50 0 L56 44 L100 50 L56 56 L50 100 L44 56 L0 50 L44 44 Z" />
);
// 6-point star
const star6 = (
  <path d="M50 5 L61 38 L95 38 L68 58 L79 92 L50 72 L21 92 L32 58 L5 38 L39 38 Z" />
);
// Diamond / rhombus
const diamond = (
  <path d="M50 2 L98 50 L50 98 L2 50 Z" />
);
// Equilateral triangle (pointing up)
const triUp = (
  <path d="M50 5 L97 90 L3 90 Z" />
);
// Equilateral triangle (pointing down)
const triDown = (
  <path d="M50 95 L3 10 L97 10 Z" />
);
// Regular hexagon
const hexagon = (
  <path d="M50 3 L93 27 L93 73 L50 97 L7 73 L7 27 Z" />
);
// Cross / plus
const cross = (
  <path d="M38 0 H62 V38 H100 V62 H62 V100 H38 V62 H0 V38 H38 Z" />
);
// Pentagon
const pentagon = (
  <path d="M50 2 L97 37 L79 96 L21 96 L3 37 Z" />
);

/* ── Brand-adjacent color palette (soft, translucent) ── */
const COLORS = {
  amber:  "#C8873A",  // primary accent
  rust:   "#B85C2A",  // deep warm
  sage:   "#7A9E7E",  // fresh green
  sky:    "#5B9BD5",  // playful blue
  coral:  "#E07A5F",  // lively coral
  gold:   "#D4A847",  // warm gold
  teal:   "#4A9E96",  // Montessori teal
  plum:   "#8B5E8A",  // soft plum (not dominant)
};

/* ── Shape definitions ── */
const shapes = [
  // Row 1 — top area
  { path: star4,    size: 28, color: COLORS.amber,  opacity: 0.18, left: "5%",   top: "4%",   animation: "floatShape",  duration: 9,  delay: 0   },
  { path: diamond,  size: 22, color: COLORS.coral,  opacity: 0.20, left: "18%",  top: "2%",   animation: "driftShape",  duration: 11, delay: 1.5 },
  { path: hexagon,  size: 36, color: COLORS.sage,   opacity: 0.12, left: "38%",  top: "1%",   animation: "floatShape",  duration: 13, delay: 3   },
  { path: triUp,    size: 20, color: COLORS.sky,    opacity: 0.22, left: "60%",  top: "3%",   animation: "driftShape",  duration: 8,  delay: 0.5 },
  { path: cross,    size: 18, color: COLORS.gold,   opacity: 0.20, left: "78%",  top: "2%",   animation: "floatShape",  duration: 10, delay: 2   },
  { path: star6,    size: 30, color: COLORS.teal,   opacity: 0.14, left: "90%",  top: "5%",   animation: "driftShape",  duration: 12, delay: 4   },

  // Row 2 — upper-mid
  { path: triDown,  size: 24, color: COLORS.rust,   opacity: 0.16, left: "2%",   top: "22%",  animation: "driftShape",  duration: 14, delay: 1   },
  { path: pentagon, size: 32, color: COLORS.amber,  opacity: 0.12, left: "25%",  top: "18%",  animation: "floatShape",  duration: 10, delay: 3.5 },
  { path: diamond,  size: 18, color: COLORS.sky,    opacity: 0.24, left: "48%",  top: "20%",  animation: "floatShape",  duration: 9,  delay: 0.8 },
  { path: cross,    size: 22, color: COLORS.sage,   opacity: 0.18, left: "70%",  top: "15%",  animation: "driftShape",  duration: 11, delay: 2.2 },
  { path: star4,    size: 20, color: COLORS.coral,  opacity: 0.20, left: "88%",  top: "20%",  animation: "floatShape",  duration: 8,  delay: 5   },

  // Row 3 — middle
  { path: hexagon,  size: 42, color: COLORS.gold,   opacity: 0.09, left: "8%",   top: "42%",  animation: "floatShape",  duration: 16, delay: 2   },
  { path: triUp,    size: 26, color: COLORS.teal,   opacity: 0.18, left: "32%",  top: "38%",  animation: "driftShape",  duration: 10, delay: 0   },
  { path: star6,    size: 22, color: COLORS.rust,   opacity: 0.16, left: "54%",  top: "44%",  animation: "floatShape",  duration: 13, delay: 4   },
  { path: diamond,  size: 30, color: COLORS.amber,  opacity: 0.13, left: "76%",  top: "40%",  animation: "driftShape",  duration: 9,  delay: 1.5 },
  { path: pentagon, size: 20, color: COLORS.sky,    opacity: 0.20, left: "94%",  top: "42%",  animation: "floatShape",  duration: 12, delay: 3   },

  // Row 4 — lower-mid
  { path: cross,    size: 26, color: COLORS.coral,  opacity: 0.16, left: "3%",   top: "60%",  animation: "driftShape",  duration: 11, delay: 0.5 },
  { path: star4,    size: 32, color: COLORS.sage,   opacity: 0.12, left: "20%",  top: "65%",  animation: "floatShape",  duration: 14, delay: 2.8 },
  { path: triDown,  size: 22, color: COLORS.gold,   opacity: 0.20, left: "44%",  top: "62%",  animation: "driftShape",  duration: 8,  delay: 1.2 },
  { path: hexagon,  size: 28, color: COLORS.rust,   opacity: 0.13, left: "65%",  top: "58%",  animation: "floatShape",  duration: 15, delay: 3.5 },
  { path: diamond,  size: 20, color: COLORS.teal,   opacity: 0.22, left: "84%",  top: "63%",  animation: "floatShape",  duration: 10, delay: 0   },

  // Row 5 — bottom
  { path: star6,    size: 26, color: COLORS.amber,  opacity: 0.16, left: "7%",   top: "80%",  animation: "floatShape",  duration: 9,  delay: 4   },
  { path: pentagon, size: 24, color: COLORS.sky,    opacity: 0.18, left: "28%",  top: "84%",  animation: "driftShape",  duration: 12, delay: 1   },
  { path: triUp,    size: 18, color: COLORS.coral,  opacity: 0.22, left: "50%",  top: "82%",  animation: "floatShape",  duration: 10, delay: 2.5 },
  { path: cross,    size: 24, color: COLORS.gold,   opacity: 0.16, left: "72%",  top: "78%",  animation: "driftShape",  duration: 13, delay: 0.5 },
  { path: hexagon,  size: 34, color: COLORS.sage,   opacity: 0.10, left: "90%",  top: "82%",  animation: "floatShape",  duration: 11, delay: 3   },

  // Extras — scattered for density variation
  { path: diamond,  size: 16, color: COLORS.rust,   opacity: 0.20, left: "14%",  top: "52%",  animation: "floatShape",  duration: 7,  delay: 1.8 },
  { path: triDown,  size: 20, color: COLORS.plum,   opacity: 0.14, left: "58%",  top: "28%",  animation: "driftShape",  duration: 11, delay: 5   },
  { path: star4,    size: 16, color: COLORS.teal,   opacity: 0.20, left: "82%",  top: "52%",  animation: "floatShape",  duration: 8,  delay: 2   },
];
