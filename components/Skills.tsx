import { SKILLS_HEADING, SKILLS_SUBHEADING } from "@/lib/content";
import { SkillsCarousel } from "./SkillsCarousel";

export function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-[var(--color-surface-soft)]">
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <p className="text-mono-label text-[var(--color-primary)] mb-4">
          Skills &amp; Tools
        </p>

        {/* Heading */}
        <h2
          className="text-[var(--color-ink)] mb-4 max-w-2xl"
          style={{
            fontFamily: "var(--font-display-loaded, var(--font-display))",
            fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.15,
          }}
        >
          {SKILLS_HEADING}
        </h2>

        <p
          className="text-[var(--color-body)] leading-relaxed hyphens-auto text-left sm:text-justify max-w-2xl mb-14"
          style={{ fontSize: "1.0625rem", lineHeight: 1.6 }}
        >
          {SKILLS_SUBHEADING}
        </p>

        {/* Tabbed skill carousel */}
        <SkillsCarousel />
      </div>
    </section>
  );
}
