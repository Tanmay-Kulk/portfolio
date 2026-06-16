"use client";

import { useRef, useState, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PROJECTS } from "@/lib/content";
import { ProjectCard } from "./ProjectCard";

export function ProjectsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateArrows = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  }, []);

  const scroll = (direction: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.querySelector("article")?.offsetWidth ?? 340;
    el.scrollBy({ left: direction === "left" ? -(cardWidth + 24) : cardWidth + 24, behavior: "smooth" });
    setTimeout(updateArrows, 350);
  };

  return (
    <div className="relative">
      {/* Scroll track */}
      <div
        ref={trackRef}
        onScroll={updateArrows}
        className="flex gap-6 overflow-x-auto pb-4 scroll-smooth"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {PROJECTS.map((project, i) => (
          <div key={project.id} className="flex-shrink-0 w-[320px] sm:w-[360px]">
            <ProjectCard project={project} index={i} />
          </div>
        ))}
      </div>

      {/* Arrow controls */}
      <div className="flex items-center gap-2 mt-6">
        <button
          onClick={() => scroll("left")}
          disabled={!canScrollLeft}
          aria-label="Previous projects"
          className="w-10 h-10 rounded-[var(--radius-full)] border border-[var(--color-hairline)] bg-[var(--color-canvas)] flex items-center justify-center text-[var(--color-charcoal)] hover:border-[var(--color-stone)] hover:text-[var(--color-ink)] transition-colors duration-150 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ChevronLeft size={18} strokeWidth={1.75} />
        </button>
        <button
          onClick={() => scroll("right")}
          disabled={!canScrollRight}
          aria-label="Next projects"
          className="w-10 h-10 rounded-[var(--radius-full)] border border-[var(--color-hairline)] bg-[var(--color-canvas)] flex items-center justify-center text-[var(--color-charcoal)] hover:border-[var(--color-stone)] hover:text-[var(--color-ink)] transition-colors duration-150 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ChevronRight size={18} strokeWidth={1.75} />
        </button>

        {/* Dot indicators */}
        <div className="flex items-center gap-1.5 ml-3">
          {PROJECTS.map((p) => (
            <span
              key={p.id}
              className="w-1.5 h-1.5 rounded-full bg-[var(--color-hairline)]"
            />
          ))}
        </div>

        <span
          className="ml-auto text-[var(--color-mute)]"
          style={{ fontSize: "0.75rem", fontWeight: 500 }}
        >
          {PROJECTS.length} projects
        </span>
      </div>
    </div>
  );
}
