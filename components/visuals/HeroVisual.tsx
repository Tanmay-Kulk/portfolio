"use client";

/**
 * Original, self-authored illustration styled as a Jupyter/notebook interface.
 * Shows SQL → Python transform → output, representing the actual daily workflow.
 * All shapes are hand-built SVG + HTML primitives (license-free, no external assets).
 */
export function HeroVisual() {
  return (
    <div
      className="w-full rounded-[var(--radius-lg)] overflow-hidden"
      style={{ background: "#1a1a18", fontFamily: "monospace" }}
    >
      {/* ── Notebook title bar ── */}
      <div
        className="flex items-center justify-between px-5 py-3 border-b"
        style={{ borderColor: "rgba(255,255,255,0.08)" }}
      >
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#e60023" }} />
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: "rgba(255,255,255,0.2)" }} />
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: "rgba(255,255,255,0.1)" }} />
        </div>
        <span style={{ fontSize: "0.6rem", color: "rgba(255,255,255,0.35)", fontWeight: 600, letterSpacing: "0.06em" }}>
          analysis.ipynb
        </span>
        <div className="flex items-center gap-1.5">
          <span
            className="animate-pulse"
            style={{ width: 6, height: 6, borderRadius: "50%", background: "#e60023", display: "inline-block" }}
          />
          <span style={{ fontSize: "0.55rem", color: "rgba(255,255,255,0.35)", fontWeight: 700, letterSpacing: "0.05em" }}>
            RUNNING
          </span>
        </div>
      </div>

      {/* ── Cell 1: SQL ── */}
      <div className="px-4 py-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="flex items-start gap-3">
          {/* Run indicator */}
          <span style={{ fontSize: "0.6rem", color: "rgba(230,0,35,0.7)", marginTop: 2, fontWeight: 700, minWidth: 20 }}>
            [1]
          </span>
          <div style={{ fontSize: "0.72rem", lineHeight: 1.75 }}>
            <div>
              <span style={{ color: "rgba(200,120,255,0.85)" }}>SELECT</span>
              <span style={{ color: "rgba(255,255,255,0.75)" }}> user_id,</span>
            </div>
            <div style={{ paddingLeft: "1rem" }}>
              <span style={{ color: "rgba(130,200,255,0.85)" }}>COUNT</span>
              <span style={{ color: "rgba(255,255,255,0.5)" }}>(</span>
              <span style={{ color: "rgba(255,200,100,0.85)" }}>*</span>
              <span style={{ color: "rgba(255,255,255,0.5)" }}>) </span>
              <span style={{ color: "rgba(200,120,255,0.85)" }}>AS</span>
              <span style={{ color: "rgba(130,230,130,0.85)" }}> sessions</span>
              <span style={{ color: "rgba(255,255,255,0.4)" }}>,</span>
            </div>
            <div style={{ paddingLeft: "1rem" }}>
              <span style={{ color: "rgba(130,200,255,0.85)" }}>SUM</span>
              <span style={{ color: "rgba(255,255,255,0.5)" }}>(revenue) </span>
              <span style={{ color: "rgba(200,120,255,0.85)" }}>AS</span>
              <span style={{ color: "rgba(130,230,130,0.85)" }}> revenue</span>
            </div>
            <div>
              <span style={{ color: "rgba(200,120,255,0.85)" }}>FROM</span>
              <span style={{ color: "rgba(255,255,255,0.75)" }}> raw</span>
              <span style={{ color: "rgba(255,255,255,0.4)" }}>.</span>
              <span style={{ color: "rgba(130,230,130,0.85)" }}>events</span>
            </div>
            <div>
              <span style={{ color: "rgba(200,120,255,0.85)" }}>WHERE</span>
              <span style={{ color: "rgba(255,255,255,0.75)" }}> date </span>
              <span style={{ color: "rgba(255,200,100,0.85)" }}>&gt;=</span>
              <span style={{ color: "rgba(255,170,100,0.85)" }}> &apos;2025-Q1&apos;</span>
            </div>
            <div>
              <span style={{ color: "rgba(200,120,255,0.85)" }}>GROUP BY</span>
              <span style={{ color: "rgba(255,255,255,0.75)" }}> 1</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Cell 2: Python / dbt ── */}
      <div className="px-4 py-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="flex items-start gap-3">
          <span style={{ fontSize: "0.6rem", color: "rgba(230,0,35,0.7)", marginTop: 2, fontWeight: 700, minWidth: 20 }}>
            [2]
          </span>
          <div style={{ fontSize: "0.72rem", lineHeight: 1.75 }}>
            <div>
              <span style={{ color: "rgba(130,200,255,0.85)" }}>df</span>
              <span style={{ color: "rgba(255,255,255,0.5)" }}> = </span>
              <span style={{ color: "rgba(255,200,100,0.85)" }}>run_dbt_model</span>
              <span style={{ color: "rgba(255,255,255,0.4)" }}>(</span>
            </div>
            <div style={{ paddingLeft: "1rem" }}>
              <span style={{ color: "rgba(130,230,130,0.7)" }}>source</span>
              <span style={{ color: "rgba(255,255,255,0.4)" }}>=</span>
              <span style={{ color: "rgba(255,170,100,0.85)" }}>&quot;fct_users&quot;</span>
              <span style={{ color: "rgba(255,255,255,0.4)" }}>,</span>
            </div>
            <div style={{ paddingLeft: "1rem" }}>
              <span style={{ color: "rgba(130,230,130,0.7)" }}>target</span>
              <span style={{ color: "rgba(255,255,255,0.4)" }}>=</span>
              <span style={{ color: "rgba(255,170,100,0.85)" }}>&quot;snowflake&quot;</span>
            </div>
            <div>
              <span style={{ color: "rgba(255,255,255,0.4)" }}>)</span>
            </div>
            <div style={{ marginTop: "0.25rem" }}>
              <span style={{ color: "rgba(130,200,255,0.85)" }}>insights</span>
              <span style={{ color: "rgba(255,255,255,0.5)" }}> = df</span>
              <span style={{ color: "rgba(255,255,255,0.4)" }}>.</span>
              <span style={{ color: "rgba(255,200,100,0.85)" }}>segment_analysis</span>
              <span style={{ color: "rgba(255,255,255,0.4)" }}>()</span>
              <span
                className="animate-pulse"
                style={{
                  display: "inline-block",
                  width: 2,
                  height: "0.75rem",
                  background: "rgba(255,255,255,0.7)",
                  marginLeft: 2,
                  verticalAlign: "middle",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── Cell 3: Output ── */}
      <div className="px-4 py-3">
        <div className="flex items-start gap-3">
          <span style={{ fontSize: "0.6rem", color: "rgba(130,230,130,0.7)", marginTop: 2, fontWeight: 700, minWidth: 20 }}>
            [✓]
          </span>
          <div className="flex-1">
            {/* Output header */}
            <p style={{ fontSize: "0.6rem", color: "rgba(255,255,255,0.3)", marginBottom: "0.5rem", fontWeight: 600, letterSpacing: "0.04em" }}>
              OUTPUT
            </p>

            {/* Mini metric rows */}
            <div className="flex flex-col gap-2.5">
              {[
                { label: "Sessions", delta: "+24%", w: "78%", color: "rgba(130,200,255,0.85)" },
                { label: "Revenue",  delta: "+18%", w: "62%", color: "rgba(130,230,130,0.85)" },
                { label: "Retention",delta: "+11%", w: "48%", color: "rgba(255,200,100,0.85)" },
              ].map(({ label, delta, w, color }) => (
                <div key={label} className="flex items-center gap-3">
                  <span style={{ fontSize: "0.6rem", color: "rgba(255,255,255,0.45)", minWidth: "3.5rem", fontWeight: 600 }}>
                    {label}
                  </span>
                  <div style={{ flex: 1, height: 5, borderRadius: 3, background: "rgba(255,255,255,0.08)" }}>
                    <div style={{ width: w, height: "100%", borderRadius: 3, background: color, opacity: 0.75 }} />
                  </div>
                  <span style={{ fontSize: "0.6rem", color, fontWeight: 700, minWidth: "2.5rem", textAlign: "right" }}>
                    {delta}
                  </span>
                </div>
              ))}
            </div>

            {/* Footer chip */}
            <div className="flex items-center gap-2 mt-3">
              <span
                style={{
                  fontSize: "0.55rem",
                  background: "rgba(130,230,130,0.12)",
                  color: "rgba(130,230,130,0.8)",
                  padding: "2px 8px",
                  borderRadius: 999,
                  fontWeight: 700,
                  letterSpacing: "0.04em",
                }}
              >
                3 rows · 0.34s
              </span>
              <span style={{ fontSize: "0.55rem", color: "rgba(255,255,255,0.2)" }}>
                Snowflake · fct_users
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
