"use client";

import React, { useEffect, useState } from "react";

interface NumberTickerProps {
  value: number;
  suffix?: string;
  durationMs?: number;
}

export function NumberTicker({
  value,
  suffix = "",
  durationMs = 650,
}: NumberTickerProps) {
  const [display, setDisplay] = useState<number>(value);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    let rafId = 0;
    const start = performance.now();
    const from = Math.max(0, Math.floor(value * 0.35));

    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - start) / durationMs);
      // Strong cubic ease-out
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setDisplay(Math.round(from + (value - from) * eased));
      if (elapsed < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value, durationMs]);

  return (
    <span className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}
