"use client";

/**
 * Original, self-authored abstract analytics illustration.
 * Intentionally uses no specific numbers or metrics — purely illustrative
 * shapes that communicate "data → revenue" without implying real figures.
 * All shapes are hand-built SVG primitives (license-free).
 */
export function HeroVisual() {
  return (
    <div className="w-full rounded-[var(--radius-lg)] overflow-hidden bg-[var(--color-surface-dark)] p-5 sm:p-6">
      {/* ── Window chrome ── */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-primary)]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[rgba(255,255,255,0.2)]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[rgba(255,255,255,0.1)]" />
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)] animate-pulse" />
          <span
            className="text-[rgba(255,255,255,0.4)]"
            style={{ fontSize: "0.6rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase" }}
          >
            analytics overview
          </span>
        </div>
      </div>

      {/* ── Abstract metric tiles (no numbers) ── */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {[
          { label: "Pipeline" },
          { label: "Conversion" },
          { label: "Outreach" },
        ].map(({ label }) => (
          <div
            key={label}
            className="rounded-[8px] p-3"
            style={{ background: "rgba(255,255,255,0.07)" }}
          >
            <p
              className="text-[rgba(255,255,255,0.4)] mb-2"
              style={{ fontSize: "0.55rem", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase" }}
            >
              {label}
            </p>
            {/* Abstract bar placeholder */}
            <div className="h-1.5 rounded-full bg-[rgba(255,255,255,0.1)] mb-1.5">
              <div
                className="h-full rounded-full bg-[var(--color-primary)]"
                style={{
                  width: label === "Pipeline" ? "72%" : label === "Conversion" ? "48%" : "61%",
                  opacity: 0.8,
                }}
              />
            </div>
            {/* Abstract sub-bar */}
            <div className="h-1 rounded-full bg-[rgba(255,255,255,0.07)]">
              <div
                className="h-full rounded-full bg-[rgba(255,255,255,0.2)]"
                style={{
                  width: label === "Pipeline" ? "55%" : label === "Conversion" ? "38%" : "44%",
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* ── Abstract trend chart ── */}
      <div
        className="rounded-[8px] p-3 mb-4"
        style={{ background: "rgba(255,255,255,0.05)" }}
      >
        <p
          className="text-[rgba(255,255,255,0.35)] mb-2"
          style={{ fontSize: "0.6rem", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase" }}
        >
          Revenue Trend
        </p>
        <svg
          viewBox="0 0 320 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="areaGrad2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e60023" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#e60023" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Subtle grid lines */}
          {[18, 36, 54].map((y) => (
            <line key={y} x1="0" y1={y} x2="320" y2={y} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
          ))}
          {/* Area fill */}
          <path
            d="M0 66 C 40 62, 60 55, 90 48 C 115 42, 130 46, 155 36 C 178 27, 200 31, 225 22 C 248 14, 278 9, 320 5 L320 72 L0 72Z"
            fill="url(#areaGrad2)"
          />
          {/* Trend line */}
          <path
            d="M0 66 C 40 62, 60 55, 90 48 C 115 42, 130 46, 155 36 C 178 27, 200 31, 225 22 C 248 14, 278 9, 320 5"
            stroke="#e60023"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Glowing endpoint */}
          <circle cx="320" cy="5" r="3" fill="#e60023" />
          <circle cx="320" cy="5" r="6" fill="#e60023" fillOpacity="0.2" />
        </svg>
      </div>

      {/* ── GTM funnel stages (abstract, no numbers) ── */}
      <div
        className="rounded-[8px] p-3"
        style={{ background: "rgba(255,255,255,0.05)" }}
      >
        <p
          className="text-[rgba(255,255,255,0.35)] mb-3"
          style={{ fontSize: "0.6rem", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase" }}
        >
          GTM Funnel
        </p>
        <div className="flex flex-col gap-2">
          {[
            { stage: "Awareness",   w: "100%" },
            { stage: "Qualified",   w: "72%"  },
            { stage: "Engaged",     w: "50%"  },
            { stage: "Closed-Won",  w: "28%"  },
          ].map(({ stage, w }) => (
            <div key={stage} className="flex items-center gap-2">
              <span
                className="text-[rgba(255,255,255,0.4)] flex-shrink-0"
                style={{ fontSize: "0.55rem", fontWeight: 600, width: "4.5rem" }}
              >
                {stage}
              </span>
              <div className="flex-1 h-1.5 rounded-full bg-[rgba(255,255,255,0.07)]">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: w,
                    background: "linear-gradient(90deg, rgba(230,0,35,0.6), rgba(230,0,35,0.9))",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
