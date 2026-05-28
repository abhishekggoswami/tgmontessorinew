"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";

/* ── Floating particle dot ── */
function Particle({
  x, y, size, color, delay, duration,
}: {
  x: string; y: string; size: number; color: string; delay: number; duration: number;
}) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{ left: x, top: y, width: size, height: size, background: color }}
      animate={{
        y: [0, -20, -6, -26, 0],
        x: [0, 7, -5, 9, 0],
        opacity: [0, 1, 0.6, 0.9, 0],
        scale: [0.5, 1, 0.8, 1.1, 0.5],
      }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

/* ── Orbiting diamond ── */
function OrbitDiamond({
  cx, cy, orbitR, size, color, duration, delay, startAngle = 0,
}: {
  cx: number; cy: number; orbitR: number; size: number;
  color: string; duration: number; delay: number; startAngle?: number;
}) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: cx, top: cy, width: 0, height: 0 }}
      animate={{ rotate: [startAngle, startAngle + 360] }}
      transition={{ duration, delay, repeat: Infinity, ease: "linear" }}
    >
      <motion.div
        style={{
          position: "absolute",
          left: orbitR,
          top: -size / 2,
          width: size,
          height: size,
          background: color,
          transform: "rotate(45deg)",
          borderRadius: 2,
        }}
        animate={{ scale: [0.9, 1.2, 0.9], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: duration * 0.6, delay, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.div>
  );
}

/* ── Pulsing ring ── */
function PulseRing({
  cx, cy, r, color, delay, duration,
}: {
  cx: string; cy: string; r: number; color: string; delay: number; duration: number;
}) {
  return (
    <motion.div
      className="absolute pointer-events-none rounded-full border"
      style={{
        left: cx,
        top: cy,
        width: r * 2,
        height: r * 2,
        marginLeft: -r,
        marginTop: -r,
        borderColor: color,
        borderWidth: 1.5,
      }}
      animate={{ scale: [0.7, 1.4, 0.7], opacity: [0.8, 0, 0.8] }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeOut" }}
    />
  );
}

/* ── Star shape (4-point) ── */
function StarShape({
  x, y, size, color, delay, duration,
}: {
  x: string; y: string; size: number; color: string; delay: number; duration: number;
}) {
  const d = size;
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: x, top: y }}
      animate={{ rotate: [0, 180, 360], scale: [0.8, 1.1, 0.8], opacity: [0.5, 1, 0.5] }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg width={d} height={d} viewBox="0 0 24 24" fill={color}>
        <path d="M12 2 L13.5 10.5 L22 12 L13.5 13.5 L12 22 L10.5 13.5 L2 12 L10.5 10.5 Z" />
      </svg>
    </motion.div>
  );
}

/* ── Dashed arc ── */
function DashedArc({
  cx, cy, r, color, delay, duration, rotate = 0,
}: {
  cx: string; cy: string; r: number; color: string; delay: number; duration: number; rotate?: number;
}) {
  return (
    <motion.svg
      className="absolute pointer-events-none overflow-visible"
      style={{ left: cx, top: cy, width: r * 2 + 10, height: r * 2 + 10, marginLeft: -(r + 5), marginTop: -(r + 5) }}
      animate={{ rotate: [rotate, rotate + 360] }}
      transition={{ duration, delay, repeat: Infinity, ease: "linear" }}
    >
      <circle
        cx={r + 5}
        cy={r + 5}
        r={r}
        stroke={color}
        strokeWidth="1.5"
        strokeDasharray="8 6"
        fill="none"
        opacity={0.55}
      />
    </motion.svg>
  );
}

/* ── Triangle ── */
function TriShape({
  x, y, size, color, delay, duration,
}: {
  x: string; y: string; size: number; color: string; delay: number; duration: number;
}) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: x, top: y }}
      animate={{ rotate: [0, -180, -360], opacity: [0.4, 0.9, 0.4], y: [0, -12, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
        <path d="M12 3 L22 21 L2 21 Z" />
      </svg>
    </motion.div>
  );
}

const DEFAULT_SRC = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/aedrian-salazar-zF6MPVTHzYk-unsplash-removebg-preview-oDQsT1BCeFtmLXmXcLxlsvExx2k4d7.png";

export function ChildGlowEffect({
  src = DEFAULT_SRC,
  alt = "Happy child",
}: {
  src?: string;
  alt?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  const hoverProgress = useMotionValue(0);
  const glowSize = useTransform(hoverProgress, [0, 1], [12, 26]);
  const smoothGlow = useSpring(glowSize, { stiffness: 120, damping: 18 });

  const particles = [
    { x: "8%",  y: "15%", size: 5, color: "#ec4899", delay: 0,    duration: 3.0 },
    { x: "85%", y: "10%", size: 4, color: "#06b6d4", delay: 0.7,  duration: 3.4 },
    { x: "4%",  y: "58%", size: 6, color: "#a855f7", delay: 1.2,  duration: 2.6 },
    { x: "90%", y: "55%", size: 4, color: "#f59e0b", delay: 0.4,  duration: 3.7 },
    { x: "18%", y: "85%", size: 5, color: "#06b6d4", delay: 1.6,  duration: 2.9 },
    { x: "78%", y: "80%", size: 3, color: "#a855f7", delay: 1.0,  duration: 3.2 },
    { x: "50%", y: "4%",  size: 4, color: "#f472b6", delay: 0.5,  duration: 2.7 },
  ];

  return (
    <motion.div
      ref={containerRef}
      className="relative select-none cursor-default"
      style={{ width: "100%", maxWidth: 660 }}
      onHoverStart={() => hoverProgress.set(1)}
      onHoverEnd={() => hoverProgress.set(0)}
    >
      {/* Radial ambient spotlight */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 75% 85% at 50% 55%, rgba(200,135,58,0.16) 0%, transparent 70%)",
        }}
      />

      {/* ── Decorative shape layer ── */}

      {/* Two dashed orbiting rings at different radii & speeds */}
      <DashedArc cx="50%" cy="48%" r={115} color="#ec4899" delay={0}   duration={18} rotate={0}   />
      <DashedArc cx="50%" cy="48%" r={88}  color="#06b6d4" delay={0.5} duration={13} rotate={60}  />

      {/* Orbiting diamonds */}
      <OrbitDiamond cx={200} cy={260} orbitR={145} size={9}  color="#f59e0b" duration={9}  delay={0}   startAngle={0}   />
      <OrbitDiamond cx={200} cy={260} orbitR={145} size={7}  color="#ec4899" duration={9}  delay={0}   startAngle={120} />
      <OrbitDiamond cx={200} cy={260} orbitR={145} size={8}  color="#06b6d4" duration={9}  delay={0}   startAngle={240} />
      <OrbitDiamond cx={200} cy={260} orbitR={110} size={6}  color="#a855f7" duration={14} delay={1.2} startAngle={45}  />
      <OrbitDiamond cx={200} cy={260} orbitR={110} size={5}  color="#4ade80" duration={14} delay={1.2} startAngle={225} />

      {/* Pulsing rings at different positions */}
      <PulseRing cx="50%" cy="20%" r={18} color="#f472b6" delay={0}   duration={2.4} />
      <PulseRing cx="85%" cy="50%" r={14} color="#38bdf8" delay={0.9} duration={2.8} />
      <PulseRing cx="14%" cy="60%" r={16} color="#c084fc" delay={1.5} duration={2.2} />
      <PulseRing cx="50%" cy="90%" r={20} color="#fbbf24" delay={0.4} duration={3.0} />

      {/* Stars */}
      <StarShape x="6%"  y="8%"  size={18} color="#fbbf24" delay={0.2} duration={4.0} />
      <StarShape x="80%" y="6%"  size={14} color="#f472b6" delay={1.3} duration={3.6} />
      <StarShape x="3%"  y="72%" size={16} color="#34d399" delay={0.8} duration={4.2} />
      <StarShape x="84%" y="74%" size={14} color="#818cf8" delay={1.9} duration={3.8} />

      {/* Triangles */}
      <TriShape x="72%" y="2%"  size={15} color="#06b6d4" delay={0.6} duration={5.0} />
      <TriShape x="10%" y="30%" size={13} color="#f87171" delay={1.4} duration={4.5} />
      <TriShape x="78%" y="86%" size={12} color="#a3e635" delay={2.0} duration={4.8} />

      {/* Floating particles */}
      {particles.map((p, i) => (
        <Particle key={i} {...p} />
      ))}

      {/* Child image — breathing scale + hover glow drop-shadow */}
      <motion.div
        animate={{ scale: [1, 1.016, 1] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        style={{ position: "relative", zIndex: 5 }}
      >
        <motion.div
          style={{
            filter: useTransform(
              smoothGlow,
              (v) =>
                `drop-shadow(0 0 ${v}px rgba(200,135,58,0.55)) drop-shadow(0 0 ${v * 0.6}px rgba(6,182,212,0.35))`
            ),
            WebkitMaskImage: "linear-gradient(to bottom, black 60%, transparent 100%)",
            maskImage: "linear-gradient(to bottom, black 60%, transparent 100%)",
          }}
        >
          <Image
            src={src}
            alt={alt}
            width={660}
            height={880}
            className="w-full h-auto object-contain"
            priority
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
