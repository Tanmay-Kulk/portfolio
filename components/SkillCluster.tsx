import type { ComponentType } from "react";
import type { SkillCategory } from "@/lib/content";

interface GlyphComponentProps {
  size?: number;
  className?: string;
}

interface SkillClusterProps {
  category: SkillCategory;
  glyph?: ComponentType<GlyphComponentProps>;
}

export function SkillCluster({ category, glyph: Glyph }: SkillClusterProps) {
  return (
    <div className="p-8 rounded-[var(--radius-md)] bg-[var(--color-surface-card)]">
      {Glyph && (
        <div className="mb-5 text-[var(--color-charcoal)]">
          <Glyph size={32} />
        </div>
      )}
      <h3
        className="text-[var(--color-ink)] mb-1"
        style={{
          fontFamily: "var(--font-display-loaded, var(--font-display))",
          fontSize: "1.1875rem",
          fontWeight: 700,
          letterSpacing: "-0.01em",
        }}
      >
        {category.title}
      </h3>
      <p className="text-caption text-[var(--color-mute)] mb-6">{category.subtitle}</p>

      <div className="flex flex-wrap gap-2">
        {category.items.map((item) => {
          const [name, detail] = item.split(" (");
          return (
            <div
              key={item}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius-full)] bg-[var(--color-canvas)] border border-[var(--color-hairline)]"
            >
              <span
                className="text-[var(--color-ink)]"
                style={{ fontSize: "0.8125rem", fontWeight: 600 }}
              >
                {name}
              </span>
              {detail && (
                <span className="text-[var(--color-mute)]" style={{ fontSize: "0.7rem" }}>
                  {detail.replace(")", "")}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
