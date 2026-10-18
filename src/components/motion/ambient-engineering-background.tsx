"use client";

import { usePointerGlow } from "@/lib/motion/use-pointer-glow";

interface AmbientEngineeringBackgroundProps {
  density?: "sparse" | "normal" | "dense";
  showPointerGlow?: boolean;
  className?: string;
}

export function AmbientEngineeringBackground({
  density = "normal",
  showPointerGlow = true,
  className = "",
}: AmbientEngineeringBackgroundProps) {
  const containerRef = usePointerGlow<HTMLDivElement>();

  const gridSize = density === "sparse" ? 80 : density === "dense" ? 40 : 60;

  return (
    <div
      ref={showPointerGlow ? containerRef : undefined}
      aria-hidden="true"
      className={`ambient-eng-bg ${className}`}
      style={
        {
          "--bg-grid-size": `${gridSize}px`,
        } as React.CSSProperties
      }
    >
      {/* 1. Ambient Slow-Drift Radial Atmosphere */}
      <div className="ambient-drift-orb ambient-drift-orb-1" />
      <div className="ambient-drift-orb ambient-drift-orb-2" />

      {/* 2. Pointer-Reactive Radial Glow Spotlight */}
      {showPointerGlow && <div className="ambient-pointer-spotlight" />}

      {/* 3. Mathematical Engineering SVG Pattern Overlay */}
      <svg
        className="ambient-grid-svg"
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`eng-grid-${gridSize}`}
            width={gridSize}
            height={gridSize}
            patternUnits="userSpaceOnUse"
          >
            <path
              d={`M ${gridSize} 0 L 0 0 0 ${gridSize}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeOpacity="0.05"
            />
            <circle
              cx="0"
              cy="0"
              r="1.25"
              fill="currentColor"
              fillOpacity="0.18"
            />
          </pattern>
          <radialGradient id="eng-fade-mask" cx="50%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#fff" stopOpacity="1" />
            <stop offset="60%" stopColor="#fff" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id="eng-grid-fade">
            <rect width="100%" height="100%" fill="url(#eng-fade-mask)" />
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill={`url(#eng-grid-${gridSize})`}
          mask="url(#eng-grid-fade)"
          className="ambient-grid-rect"
        />
      </svg>
    </div>
  );
}

