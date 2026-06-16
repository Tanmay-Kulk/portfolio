import { BIO, FOCUS_AREAS, TRAITS } from "@/lib/content";
import { DataAiGlyph, GtmGlyph, BridgeGlyph } from "./visuals/Glyphs";

const focusGlyphs = [DataAiGlyph, GtmGlyph, BridgeGlyph];

export function About() {
  return (
    <section id="about" className="py-24 px-6 bg-[var(--color-canvas)]">
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <p className="text-mono-label text-[var(--color-primary)] mb-4">About</p>

        {/* Heading */}
        <h2 className="text-section-heading text-[var(--color-ink)] mb-12 max-w-2xl">
          Clarity over Complexity.
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Bio */}
          <div>
            <p className="text-body-large text-[var(--color-body)] leading-relaxed hyphens-auto text-left sm:text-justify mb-10">
              {BIO}
            </p>

            {/* Trait badges */}
            <div className="flex flex-wrap gap-3">
              {TRAITS.map((trait) => (
                <div
                  key={trait.label}
                  className="flex items-center gap-2 px-4 py-2 rounded-[var(--radius-full)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)]"
                >
                  <span
                    className="text-[var(--color-ink)]"
                    style={{ fontSize: "0.8125rem", fontWeight: 700 }}
                  >
                    {trait.label}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-[var(--color-primary)] flex-shrink-0" />
                  <span
                    className="text-[var(--color-mute)]"
                    style={{ fontSize: "0.7rem", fontWeight: 600 }}
                  >
                    {trait.description}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Focus areas */}
          <div className="flex flex-col gap-4">
            {FOCUS_AREAS.map((area, i) => {
              const Glyph = focusGlyphs[i % focusGlyphs.length];
              return (
                <div
                  key={area.title}
                  className="flex items-start gap-4 p-6 rounded-[var(--radius-md)] bg-[var(--color-surface-card)]"
                >
                  <div className="flex-shrink-0 text-[var(--color-charcoal)] mt-0.5">
                    <Glyph size={36} />
                  </div>
                  <div>
                    <h3
                      className="text-[var(--color-ink)] mb-2"
                      style={{
                        fontFamily: "var(--font-display-loaded, var(--font-display))",
                        fontSize: "1.0625rem",
                        fontWeight: 700,
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {area.title}
                    </h3>
                    <p className="text-body text-[var(--color-body)]">{area.body}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
