"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

interface HeroSliderProps {
  images: { src: string; alt: string }[];
  interval?: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Hero background slider with Ken Burns zoom + smooth crossfade.
 * Each image gently scales/pans while displayed, then fades out as the next fades in.
 */
export function HeroSlider({ images, interval = 4000, className = "", style }: HeroSliderProps) {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [fadingOut, setFadingOut] = useState(false);

  const count = images.length;

  useEffect(() => {
    if (count < 2) return;

    const timer = setInterval(() => {
      const next = (current + 1) % count;
      setPrev(current);
      setFadingOut(true);
      setCurrent(next);

      // Clear prev after fade completes
      const cleanup = setTimeout(() => {
        setPrev(null);
        setFadingOut(false);
      }, 1200);

      return () => clearTimeout(cleanup);
    }, interval);

    return () => clearInterval(timer);
  }, [current, count, interval]);

  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className}`}
      style={style}
      aria-hidden="true"
    >
      <style>{`
        @keyframes kenBurns1 {
          0%   { transform: scale(1.12) translate(0%, 0%); }
          100% { transform: scale(1.20) translate(-2%, -1%); }
        }
        @keyframes kenBurns2 {
          0%   { transform: scale(1.12) translate(-2%, -1%); }
          100% { transform: scale(1.20) translate(1%, 1%); }
        }
        .kb-1 { animation: kenBurns1 ${interval + 1200}ms linear forwards; }
        .kb-2 { animation: kenBurns2 ${interval + 1200}ms linear forwards; }
      `}</style>

      {/* Previous slide — fades out */}
      {prev !== null && (
        <div
          key={`prev-${prev}`}
          className="absolute inset-0"
          style={{
            opacity: fadingOut ? 0 : 1,
            transition: "opacity 1.2s cubic-bezier(0.4,0,0.2,1)",
            zIndex: 1,
          }}
        >
          <Image
            src={images[prev].src}
            alt={images[prev].alt}
            fill
            className={`object-cover object-center ${prev % 2 === 0 ? "kb-1" : "kb-2"}`}
          />
        </div>
      )}

      {/* Current slide — fades in */}
      <div
        key={`curr-${current}`}
        className="absolute inset-0"
        style={{
          opacity: 1,
          transition: "opacity 1.2s cubic-bezier(0.4,0,0.2,1)",
          zIndex: 0,
        }}
      >
        <Image
          src={images[current].src}
          alt={images[current].alt}
          fill
          className={`object-cover object-center ${current % 2 === 0 ? "kb-1" : "kb-2"}`}
          priority={current === 0}
        />
      </div>
    </div>
  );
}
