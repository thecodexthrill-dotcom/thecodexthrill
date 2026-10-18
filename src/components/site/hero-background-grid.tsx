export function HeroBackgroundGrid() {
  return (
    <div
      aria-hidden="true"
      className="hero-background-grid"
    >
      {/* Subtle Ambient Radial Lighting with smooth GPU animation */}
      <div className="hero-ambient-light hero-ambient-light-1" />
      <div className="hero-ambient-light hero-ambient-light-2" />

      {/* High-Precision SVG Technical Grid Overlay with Theme-Aware Strokes */}
      <svg
        className="hero-tech-grid-svg"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="hero-tech-grid"
            width="56"
            height="56"
            patternUnits="userSpaceOnUse"
          >
            <path
              className="hero-grid-line"
              d="M 56 0 L 0 0 0 56"
              fill="none"
              strokeWidth="1"
            />
            {/* Subtle Coordinate Node Markers at Grid Intersections */}
            <circle className="hero-grid-dot" cx="0" cy="0" r="1" />
          </pattern>
          <linearGradient id="hero-grid-mask" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="80%" stopColor="#ffffff" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </linearGradient>
          <mask id="hero-fade-mask">
            <rect width="100%" height="100%" fill="url(#hero-grid-mask)" />
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="url(#hero-tech-grid)"
          mask="url(#hero-fade-mask)"
        />
      </svg>
    </div>
  );
}
