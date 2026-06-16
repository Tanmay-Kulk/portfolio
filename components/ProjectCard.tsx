"use client";

import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import type { Project } from "@/lib/content";
import {
  ClockGlyph,
  DocSearchGlyph,
  WarehouseGlyph,
  AnalyticsGlyph,
  AutomationGlyph,
  DataAiGlyph,
} from "./visuals/Glyphs";

const PROJECT_GLYPHS: Record<string, typeof ClockGlyph> = {
  craveclock: ClockGlyph,
  mortgageiq: DocSearchGlyph,
  "cloud-dw-pipeline": WarehouseGlyph,
  recon: AnalyticsGlyph,
  "sql-query-generator": AutomationGlyph,
  "mbta-analysis": DataAiGlyph,
};

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const Glyph = PROJECT_GLYPHS[project.id];

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.07, 0.35), ease: [0.25, 0.46, 0.45, 0.94] }}
      className="flex flex-col h-full p-7 rounded-[var(--radius-md)] bg-[var(--color-surface-card)] hover:bg-[var(--color-secondary-bg)] transition-colors duration-300"
    >
      {/* Project number + icon */}
      <div className="flex items-center gap-2 mb-4">
        {Glyph && (
          <span className="text-[var(--color-charcoal)]">
            <Glyph size={16} />
          </span>
        )}
        <span
          className="text-mono-label text-[var(--color-primary)]"
          style={{ fontSize: "0.65rem" }}
        >
          Project {project.number}
        </span>
      </div>

      {/* Title */}
      <h3
        className="text-[var(--color-ink)] mb-2"
        style={{
          fontFamily: "var(--font-display-loaded, var(--font-display))",
          fontSize: "1.25rem",
          fontWeight: 700,
          letterSpacing: "-0.02em",
          lineHeight: 1.2,
        }}
      >
        {project.title}
      </h3>

      {/* Subtext */}
      <p
        className="text-[var(--color-mute)] mb-4 leading-snug"
        style={{ fontSize: "0.8125rem", fontWeight: 500 }}
      >
        {project.subtext}
      </p>

      <hr className="section-rule mb-5" />

      {/* Description */}
      <p
        className="text-[var(--color-body)] leading-relaxed flex-1 mb-6"
        style={{ fontSize: "0.875rem", lineHeight: 1.6 }}
      >
        {project.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.tags.map((tag) => (
          <span key={tag} className="chip-tag">
            {tag}
          </span>
        ))}
      </div>

      {/* GitHub link */}
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[var(--color-ink-soft)] hover:text-[var(--color-primary)] transition-colors duration-150 no-underline mt-auto"
          style={{ fontSize: "0.8125rem", fontWeight: 600 }}
        >
          View on GitHub
          <ExternalLink size={12} strokeWidth={1.75} />
        </a>
      )}
    </motion.article>
  );
}
