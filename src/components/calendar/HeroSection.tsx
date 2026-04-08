"use client";

import { useEffect, useState } from "react";
import { MONTH_THEMES, MONTH_IMAGES, MONTH_NAMES } from "@/lib/constants";

interface HeroSectionProps {
  month: number;
  year: number;
}

export default function HeroSection({ month, year }: HeroSectionProps) {
  const theme = MONTH_THEMES[month];
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const src = MONTH_IMAGES[month];
    const img = new Image();
    img.onload = () => {
      if (!cancelled) setLoadedSrc(src);
    };
    img.onerror = () => {
      if (!cancelled) setLoadedSrc(null);
    };
    img.src = src;
    return () => {
      cancelled = true;
    };
  }, [month]);

  const currentSrc = MONTH_IMAGES[month];
  const isReady = loadedSrc === currentSrc;

  return (
    <div className="relative h-48 sm:h-56 md:h-64 lg:h-72 overflow-hidden">
      <div
        className={`absolute inset-0 bg-linear-to-br ${theme.gradient}`}
      />

      <div
        key={`photo-${month}`}
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${currentSrc})`,
          opacity: isReady ? 0.45 : 0,
          transition: isReady ? "opacity 1s ease-in-out" : "none",
        }}
      />

      <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent" />

      <svg
        className="absolute bottom-0 left-0 w-full h-24 opacity-[0.08]"
        viewBox="0 0 1200 200"
        preserveAspectRatio="none"
      >
        <path
          d="M0,200 L80,130 L200,170 L350,70 L500,150 L650,50 L800,140 L950,80 L1100,120 L1200,160 L1200,200 Z"
          fill="white"
        />
        <path
          d="M0,200 L120,170 L250,190 L400,110 L550,175 L700,100 L850,170 L1000,130 L1200,190 L1200,200 Z"
          fill="white"
          opacity="0.6"
        />
      </svg>

      <svg
        className="absolute bottom-0 right-0 h-full w-[50%] md:w-[42%]"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path
          d="M 100 10 C 60 18, 45 52, 22 100 L 100 100 Z"
          fill={theme.accent}
          opacity="0.82"
        />
        <path
          d="M 100 10 C 60 18, 45 52, 22 100"
          fill="none"
          stroke="white"
          strokeWidth="0.5"
          opacity="0.3"
        />
      </svg>

      <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8 text-right z-10">
        <p
          className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-wider"
          style={{ color: "rgba(255,255,255,0.92)" }}
        >
          {year}
        </p>
        <h2
          className="text-lg sm:text-xl md:text-3xl font-extrabold tracking-[0.2em] uppercase text-white"
          style={{ textShadow: "0 2px 8px rgba(0,0,0,0.15)" }}
        >
          {MONTH_NAMES[month]}
        </h2>
      </div>

      <svg
        className="absolute -bottom-px left-0 w-full"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
      >
        <path
          d="M0,55 C320,15 720,15 1080,35 C1260,45 1380,55 1440,50 L1440,80 L0,80 Z"
          fill="white"
        />
      </svg>
    </div>
  );
}
