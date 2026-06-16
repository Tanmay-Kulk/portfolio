import { Layers, Workflow, Hammer } from "lucide-react";
import { BIO, FOCUS_AREAS } from "@/lib/content";

const CARD_ICONS = [Layers, Workflow, Hammer];

export function About() {
  return (
    <section id="about" className="py-24 px-6 bg-[var(--color-canvas)]">
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <p className="text-mono-label text-[var(--color-primary)] mb-4">About</p>

        {/* Heading + bio: side by side on large screens */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-14">
          <div>
            <h2
              className="text-[var(--color-ink)] mb-0"
              style={{
                fontFamily: "var(--font-display-loaded, var(--font-display))",
                fontSize: "clamp(2rem, 4vw, 2.75rem)",
                fontWeight: 700,
                lineHeight: 1.15,
                letterSpacing: "-0.03em",
              }}
            >
              Built From First Principles.
            </h2>
          </div>

          <div>
            <p
              className="text-[var(--color-body)] leading-relaxed hyphens-auto text-left sm:text-justify"
              style={{ fontSize: "1.0625rem", lineHeight: 1.6 }}
            >
              {BIO}
            </p>
          </div>
        </div>

        {/* Horizontal 3-card row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {FOCUS_AREAS.map((area, i) => {
            const Icon = CARD_ICONS[i];
            return (
            <div
              key={area.title}
              className="flex flex-col p-7 rounded-[var(--radius-md)] bg-[var(--color-surface-card)] hover:bg-[var(--color-secondary-bg)] transition-colors duration-200"
            >
              {/* Icon + heading inline */}
              <div className="flex items-center gap-2.5 mb-3">
                <Icon
                  size={18}
                  strokeWidth={1.75}
                  className="text-[var(--color-charcoal)] flex-shrink-0"
                />
                <h3
                  className="text-[var(--color-ink)]"
                  style={{
                    fontFamily: "var(--font-display-loaded, var(--font-display))",
                    fontSize: "1.0625rem",
                    fontWeight: 700,
                    letterSpacing: "-0.01em",
                    lineHeight: 1.25,
                  }}
                >
                  {area.title}
                </h3>
              </div>

              {/* Body */}
              <p
                className="text-[var(--color-body)] leading-relaxed"
                style={{ fontSize: "0.9375rem", lineHeight: 1.55 }}
              >
                {area.body}
              </p>
            </div>
          );
          })}
        </div>
      </div>
    </section>
  );
}
