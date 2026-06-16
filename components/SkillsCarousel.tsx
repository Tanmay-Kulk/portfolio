"use client";

import { useState } from "react";
import { SKILL_CATEGORIES } from "@/lib/content";

export function SkillsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = SKILL_CATEGORIES[activeIndex];

  return (
    <div>
      {/* Tab strip */}
      <div
        className="flex gap-2 overflow-x-auto pb-2 mb-8"
        style={{ scrollbarWidth: "none" }}
      >
        {SKILL_CATEGORIES.map((cat, i) => (
          <button
            key={cat.title}
            onClick={() => setActiveIndex(i)}
            className={`flex-shrink-0 px-4 py-2 rounded-[var(--radius-full)] text-left transition-colors duration-150 ${
              i === activeIndex
                ? "bg-[var(--color-ink)] text-[var(--color-on-dark)]"
                : "bg-[var(--color-surface-card)] text-[var(--color-charcoal)] hover:bg-[var(--color-secondary-bg)]"
            }`}
            style={{ fontSize: "0.8125rem", fontWeight: 700 }}
          >
            {cat.title}
          </button>
        ))}
      </div>

      {/* Active category panel */}
      <div className="p-8 rounded-[var(--radius-md)] bg-[var(--color-surface-card)] min-h-[200px]">
        <p
          className="text-[var(--color-mute)] mb-6"
          style={{ fontSize: "0.8125rem", fontWeight: 500 }}
        >
          {active.subtitle}
        </p>
        <div className="flex flex-wrap gap-2.5">
          {active.items.map((item) => (
            <span
              key={item}
              className="inline-flex items-center px-4 py-2 rounded-[var(--radius-full)] bg-[var(--color-canvas)] border border-[var(--color-hairline)] text-[var(--color-ink)]"
              style={{ fontSize: "0.875rem", fontWeight: 600 }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Category progress indicator */}
      <div className="flex gap-1.5 mt-5">
        {SKILL_CATEGORIES.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            aria-label={`Go to category ${i + 1}`}
            className={`h-1 rounded-full transition-all duration-200 ${
              i === activeIndex
                ? "bg-[var(--color-primary)] w-6"
                : "bg-[var(--color-hairline)] w-3"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
