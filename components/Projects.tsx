import { ExternalLink } from "lucide-react";
import { PROJECTS, GITHUB_URL } from "@/lib/content";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-[var(--color-canvas)]">
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <p className="text-mono-label text-[var(--color-primary)] mb-4">Projects</p>

        {/* Heading + GitHub link */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-16">
          <h2 className="text-section-heading text-[var(--color-ink)]">
            Selected Works
          </h2>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[var(--color-ink-soft)] hover:text-[var(--color-primary)] transition-colors duration-150 no-underline flex-shrink-0 self-start sm:self-auto"
            style={{ fontSize: "0.9375rem", fontWeight: 600 }}
          >
            View All 5+ on GitHub
            <ExternalLink size={14} strokeWidth={1.75} />
          </a>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
