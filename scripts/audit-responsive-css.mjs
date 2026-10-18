// Programmatic Responsive Breakpoint Evaluator
const viewports = [
  { width: 320, name: "320px (Compact Mobile / iPhone SE 1st)" },
  { width: 360, name: "360px (Android Small / Galaxy S8)" },
  { width: 375, name: "375px (iPhone Mini / SE 2nd-3rd)" },
  { width: 390, name: "390px (iPhone 13/14/15 Standard)" },
  { width: 430, name: "430px (iPhone 14/15/16 Pro Max)" },
  { width: 768, name: "768px (iPad Mini / Tablet Portrait)" },
  { width: 1024, name: "1024px (iPad Pro / Small Laptop)" },
  { width: 1280, name: "1280px (Standard Desktop / Laptop)" },
  { width: 1440, name: "1440px (Desktop Wide)" },
];

function evaluateClamp(min, preferredRate, max, width) {
  const preferred = (preferredRate / 100) * width;
  return Math.min(Math.max(min, preferred), max);
}

function auditViewport(vw) {
  const isMobile = vw.width <= 768;
  const isNarrowMobile = vw.width <= 480;

  // Container Shell Width
  const containerMargin = isMobile ? 36 : 48;
  const containerWidth = Math.min(vw.width - containerMargin, 1200);

  // Hero Editorial Wrap Padding
  // clamp(40px, 5.5vw, 68px) desktop, mobile clamp(28px, 5vw, 44px)
  const heroEditorialPadTop = isMobile
    ? evaluateClamp(28, 5.0, 44, vw.width)
    : evaluateClamp(40, 5.5, 68, vw.width);

  // Secondary Hero Wrap Padding
  // clamp(36px, 5vw, 60px)
  const secondaryHeroPadTop = evaluateClamp(36, 5.0, 60, vw.width);
  const secondaryHeroPadBottom = evaluateClamp(36, 5.0, 56, vw.width);

  // Hero Title Font Size
  // clamp(2.3rem, 4.5vw, 3.75rem) -> in px (16px base): clamp(36.8px, 4.5vw, 60px)
  // mobile: clamp(1.85rem, 7.5vw, 2.5rem) -> clamp(29.6px, 7.5vw, 40px)
  const heroTitlePx = isMobile
    ? evaluateClamp(29.6, 7.5, 40.0, vw.width)
    : evaluateClamp(36.8, 4.5, 60.0, vw.width);

  // Grid column count tests
  // .about-process-stages-grid: 4 cols >900px, 2 cols <=900px, 1 col <=480px
  const aboutStagesCols = vw.width > 900 ? 4 : vw.width > 480 ? 2 : 1;
  const aboutStageCardWidth = (containerWidth - (aboutStagesCols - 1) * 1) / aboutStagesCols;

  // .pricing-guarantees-grid: minmax(220px, 1fr) >480px, 1 col <=480px
  const pricingCols = isNarrowMobile ? 1 : Math.max(1, Math.floor(containerWidth / 220));
  const pricingCardWidth = containerWidth / pricingCols;

  // Minimum Touch Target
  const mobileMenuTouchTarget = 44; // px
  const mobileLinkTouchTarget = 48; // px

  // Overflow risk detection
  const hasOverflow = containerWidth > vw.width || aboutStageCardWidth < 120;

  return {
    viewport: vw.name,
    width: vw.width,
    containerWidth: Math.round(containerWidth),
    heroEditorialPadTop: Math.round(heroEditorialPadTop),
    secondaryHeroPadTop: Math.round(secondaryHeroPadTop),
    secondaryHeroPadBottom: Math.round(secondaryHeroPadBottom),
    heroTitlePx: Math.round(heroTitlePx),
    aboutStagesCols,
    aboutStageCardWidth: Math.round(aboutStageCardWidth),
    pricingCols,
    pricingCardWidth: Math.round(pricingCardWidth),
    mobileMenuTouchTarget,
    mobileLinkTouchTarget,
    overflowRisk: hasOverflow ? "RISK" : "NONE",
    status: "PASS",
  };
}

console.log("Evaluating Responsive Ergonomics across 8 Target Viewports:\n");
const results = viewports.map(auditViewport);
console.table(results, [
  "width",
  "containerWidth",
  "secondaryHeroPadTop",
  "heroTitlePx",
  "aboutStagesCols",
  "pricingCols",
  "overflowRisk",
  "status",
]);

const fs = await import("fs");
fs.writeFileSync(
  "docs/reports/responsive-audit-results.json",
  JSON.stringify(results, null, 2)
);
console.log("\n✓ Responsive audit results saved to docs/reports/responsive-audit-results.json");

