"use client";

import React from "react";

interface InteractiveGridProps {
  width?: number;
  height?: number;
  className?: string;
}

export function InteractiveGridPattern({
  width = 36,
  height = 36,
  className = "",
}: InteractiveGridProps) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    >
      <defs>
        <pattern
          id="hf-night-grid"
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
        >
          <path
            d={`M ${width} 0 L 0 0 0 ${height}`}
            fill="none"
            stroke="rgba(255,255,255,0.065)"
            strokeWidth="1"
          />
        </pattern>
        <radialGradient id="hf-night-mask" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="100%" stopColor="white" stopOpacity="0.1" />
        </radialGradient>
        <mask id="hf-grid-fade">
          <rect width="100%" height="100%" fill="url(#hf-night-mask)" />
        </mask>
      </defs>
      <rect
        width="100%"
        height="100%"
        fill="url(#hf-night-grid)"
        mask="url(#hf-grid-fade)"
      />
    </svg>
  );
}
