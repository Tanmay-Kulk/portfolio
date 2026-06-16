/**
 * Original, self-authored thin-line geometric glyphs.
 * Built from basic SVG primitives so they are entirely license-free and match
 * the Cohere "thin-line geometric illustration" aesthetic. All use currentColor
 * so they inherit the surrounding text color for light/dark theming.
 */

interface GlyphProps {
  size?: number;
  className?: string;
}

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 48 48",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

/* Data & AI — interconnected neural nodes */
export function DataAiGlyph({ size = 40, className }: GlyphProps) {
  return (
    <svg {...base(size)} className={className} aria-hidden>
      <circle cx="12" cy="14" r="3.2" />
      <circle cx="12" cy="34" r="3.2" />
      <circle cx="24" cy="24" r="3.6" />
      <circle cx="36" cy="14" r="3.2" />
      <circle cx="36" cy="34" r="3.2" />
      <path d="M14.6 15.6 21 22.2M14.6 32.4 21 25.8M27 22.2 33.4 15.6M27 25.8 33.4 32.4" />
    </svg>
  );
}

/* GTM & Outbound — conversion funnel */
export function GtmGlyph({ size = 40, className }: GlyphProps) {
  return (
    <svg {...base(size)} className={className} aria-hidden>
      <path d="M8 10h32l-12 14v12l-8 4V24L8 10Z" />
      <path d="M18 16h12" />
    </svg>
  );
}

/* The Bridge — two domains linked by an arc */
export function BridgeGlyph({ size = 40, className }: GlyphProps) {
  return (
    <svg {...base(size)} className={className} aria-hidden>
      <circle cx="11" cy="30" r="4" />
      <circle cx="37" cy="30" r="4" />
      <path d="M11 26c0-9 26-9 26 0" />
      <path d="M24 17v6" />
    </svg>
  );
}

/* Analytics & Data — bar chart with trend */
export function AnalyticsGlyph({ size = 40, className }: GlyphProps) {
  return (
    <svg {...base(size)} className={className} aria-hidden>
      <path d="M9 9v30h30" />
      <rect x="15" y="26" width="5" height="9" rx="1" />
      <rect x="24" y="20" width="5" height="15" rx="1" />
      <rect x="33" y="14" width="5" height="21" rx="1" />
      <path d="M15 22l9-6 9-5" />
    </svg>
  );
}

/* Sales & GTM — target / prospecting */
export function SalesGlyph({ size = 40, className }: GlyphProps) {
  return (
    <svg {...base(size)} className={className} aria-hidden>
      <circle cx="24" cy="24" r="14" />
      <circle cx="24" cy="24" r="8" />
      <circle cx="24" cy="24" r="2.2" fill="currentColor" />
      <path d="M24 6v6M24 36v6M6 24h6M36 24h6" />
    </svg>
  );
}

/* AI & Productivity — automation spark */
export function AutomationGlyph({ size = 40, className }: GlyphProps) {
  return (
    <svg {...base(size)} className={className} aria-hidden>
      <path d="M22 6 13 26h8l-2 16 16-22h-9l3-14z" />
    </svg>
  );
}

/* Project: CraveClock — clock face */
export function ClockGlyph({ size = 40, className }: GlyphProps) {
  return (
    <svg {...base(size)} className={className} aria-hidden>
      <circle cx="24" cy="24" r="16" />
      <path d="M24 15v9l6 4" />
    </svg>
  );
}

/* Project: MortgageIQ — document with search */
export function DocSearchGlyph({ size = 40, className }: GlyphProps) {
  return (
    <svg {...base(size)} className={className} aria-hidden>
      <path d="M13 7h14l8 8v18a2 2 0 0 1-2 2H13a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z" />
      <path d="M27 7v8h8" />
      <circle cx="22" cy="26" r="4.5" />
      <path d="M25.5 29.5 30 34" />
    </svg>
  );
}

/* Project: Cloud Warehouse — stacked data cubes */
export function WarehouseGlyph({ size = 40, className }: GlyphProps) {
  return (
    <svg {...base(size)} className={className} aria-hidden>
      <ellipse cx="24" cy="13" rx="13" ry="5" />
      <path d="M11 13v9c0 2.8 5.8 5 13 5s13-2.2 13-5v-9" />
      <path d="M11 22v9c0 2.8 5.8 5 13 5s13-2.2 13-5v-9" />
    </svg>
  );
}
