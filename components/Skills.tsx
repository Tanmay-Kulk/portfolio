import { SKILL_CATEGORIES, SKILLS_FOOTER_NOTE } from "@/lib/content";
import { SkillCluster } from "./SkillCluster";
import { AnalyticsGlyph, SalesGlyph, AutomationGlyph } from "./visuals/Glyphs";

const glyphs = [AnalyticsGlyph, SalesGlyph, AutomationGlyph];

export function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-[var(--color-surface-soft)]">
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <p className="text-mono-label text-[var(--color-primary)] mb-4">Skills &amp; Tools</p>

        {/* Heading */}
        <h2 className="text-section-heading text-[var(--color-ink)] mb-4 max-w-2xl">
          Data-driven from day one to deal close.
        </h2>
        <p className="text-body-large text-[var(--color-body)] leading-relaxed hyphens-auto text-left sm:text-justify max-w-2xl mb-16">
          I bring analytical rigour to every business and sales role — whether
          I&apos;m building a pipeline dashboard or running an outbound sequence.
        </p>

        {/* Skill clusters grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          {SKILL_CATEGORIES.map((cat, i) => (
            <SkillCluster key={cat.title} category={cat} glyph={glyphs[i]} />
          ))}
        </div>

        {/* Footer note */}
        <p className="text-caption text-[var(--color-mute)] italic">
          {SKILLS_FOOTER_NOTE}
        </p>
      </div>
    </section>
  );
}
