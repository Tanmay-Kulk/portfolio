import { ExternalLink } from "lucide-react";
import { GITHUB_URL } from "@/lib/content";
import { ProjectsCarousel } from "./ProjectsCarousel";

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-[var(--color-canvas)]">
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <p className="text-mono-label text-[var(--color-primary)] mb-4">Projects</p>

        {/* Heading + GitHub link */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <h2
            className="text-[var(--color-ink)]"
            style={{
              fontFamily: "var(--font-display-loaded, var(--font-display))",
              fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.15,
            }}
          >
            Selected Works
          </h2>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[var(--color-ink-soft)] hover:text-[var(--color-primary)] transition-colors duration-150 no-underline flex-shrink-0 self-start sm:self-auto"
            style={{ fontSize: "0.9375rem", fontWeight: 600 }}
          >
            View All on GitHub
            <ExternalLink size={14} strokeWidth={1.75} />
          </a>
        </div>

        {/* Carousel */}
        <ProjectsCarousel />
      </div>
    </section>
  );
}
