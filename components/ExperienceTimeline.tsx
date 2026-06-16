import { EXPERIENCES, EDUCATION } from "@/lib/content";
import { GraduationCap } from "lucide-react";

export function ExperienceTimeline() {
  return (
    <section id="experience" className="py-24 px-6 bg-[var(--color-surface-soft)]">
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <p className="text-mono-label text-[var(--color-primary)] mb-4">Experience</p>

        <h2 className="text-section-heading text-[var(--color-ink)] mb-16 max-w-2xl">
          Professional Journey
        </h2>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical rule */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-[var(--color-hairline)] hidden md:block" />

          <div className="flex flex-col gap-0">
            {EXPERIENCES.map((exp, i) => (
              <div key={exp.company + exp.role} className="relative md:pl-12 pb-16 last:pb-0">
                {/* Timeline dot */}
                <div className="absolute left-[-5px] top-2 w-[10px] h-[10px] rounded-full border-2 border-[var(--color-primary)] bg-[var(--color-surface-soft)] hidden md:block" />

                <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-8">
                  {/* Period */}
                  <div className="flex-shrink-0 md:w-44">
                    <p
                      className="text-mono-label text-[var(--color-mute)]"
                      style={{ fontSize: "0.7rem", whiteSpace: "nowrap", fontWeight: 600 }}
                    >
                      {exp.period}
                    </p>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-baseline gap-2 mb-1">
                      <h3
                        className="text-[var(--color-ink)]"
                        style={{
                          fontFamily: "var(--font-display-loaded, var(--font-display))",
                          fontSize: "1.1875rem",
                          fontWeight: 700,
                          letterSpacing: "-0.01em",
                        }}
                      >
                        {exp.role}
                      </h3>
                      <span
                        className="text-[var(--color-body)]"
                        style={{ fontSize: "0.9375rem", fontWeight: 500 }}
                      >
                        at {exp.company}
                        {exp.via && (
                          <span className="text-[var(--color-mute)] ml-1" style={{ fontSize: "0.85rem" }}>
                            ({exp.via})
                          </span>
                        )}
                      </span>
                    </div>

                    <p className="text-body text-[var(--color-body)] mb-4 leading-relaxed hyphens-auto text-left sm:text-justify max-w-2xl">
                      {exp.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span key={tag} className="chip-outline">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Separator */}
                    {i < EXPERIENCES.length - 1 && <hr className="section-rule mt-12" />}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mt-24">
          <div className="flex items-center gap-3 mb-8">
            <GraduationCap size={18} className="text-[var(--color-primary)]" strokeWidth={1.75} />
            <p className="text-mono-label text-[var(--color-primary)]">Education</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EDUCATION.map((edu) => (
              <div
                key={edu.institution}
                className="p-6 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-canvas)]"
              >
                <p
                  className="text-[var(--color-ink)] mb-1"
                  style={{
                    fontFamily: "var(--font-display-loaded, var(--font-display))",
                    fontSize: "1.0625rem",
                    fontWeight: 700,
                  }}
                >
                  {edu.degree}
                </p>
                <p className="text-[var(--color-primary)] mb-3" style={{ fontSize: "0.9375rem", fontWeight: 600 }}>
                  {edu.field}
                </p>
                <p className="text-caption text-[var(--color-body)] mb-2">{edu.institution}</p>
                <p className="text-mono-label text-[var(--color-mute)]" style={{ fontSize: "0.65rem" }}>
                  {edu.period}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
