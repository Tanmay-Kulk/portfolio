"use client";

import { Briefcase, Database, Layers } from "lucide-react";
import { STATS } from "@/lib/content";
import { HeroVisual } from "./visuals/HeroVisual";

const statIcons = [Briefcase, Database, Layers];

export function Hero() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center pt-28 pb-16 px-6 bg-[var(--color-surface-soft)]"
    >
      <div className="max-w-6xl mx-auto w-full relative">
        {/* Split hero: copy left, visual right */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center mb-16 lg:mb-20">
          <div className="w-full lg:w-[58%] min-w-0 flex-shrink-0">
            {/* Display headline */}
            <h1
              className="text-[var(--color-ink)] mb-4"
              style={{
                fontFamily: "var(--font-display-loaded, var(--font-display))",
                fontSize: "clamp(2.1rem, 5vw, 3.25rem)",
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
              }}
            >
              I Build With Data.{" "}
              <span className="text-[var(--color-primary)]">I Think in Systems.</span>
            </h1>

            {/* Name */}
            <p
              className="text-[var(--color-ink)] mb-2"
              style={{
                fontFamily: "var(--font-display-loaded, var(--font-display))",
                fontSize: "clamp(1.5rem, 3vw, 2rem)",
                fontWeight: 600,
                letterSpacing: "-0.02em",
              }}
            >
              Tanmay Kulkarni
            </p>

            {/* Subtitle */}
            <p className="text-mono-label text-[var(--color-primary)] mb-6">
              MS Business Analytics &apos;25 · Northeastern University
            </p>

            {/* Tagline */}
            <p
              className="text-[var(--color-body)] leading-relaxed mb-10 text-left sm:text-justify hyphens-auto"
              style={{ fontSize: "1.0625rem", lineHeight: 1.6 }}
            >
              From SQL pipelines to LLM prototypes, I build analytics systems
              end-to-end, then translate what they find into decisions that move
              things forward.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  handleScroll("#projects");
                }}
                className="btn-primary"
              >
                View Projects
              </a>
              <a
                href="#connect"
                onClick={(e) => {
                  e.preventDefault();
                  handleScroll("#connect");
                }}
                className="btn-secondary"
              >
                Get in Touch!
              </a>
            </div>
          </div>

          {/* Visual */}
          <div className="w-full lg:w-[42%] min-w-0 flex-shrink-0 relative overflow-hidden">
            <HeroVisual />
          </div>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {STATS.map((stat, i) => {
            const Icon = statIcons[i];
            return (
              <div
                key={stat.label}
                className="relative p-6 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-canvas)] hover:border-[var(--color-stone)] transition-colors duration-200"
              >
                <div className="flex items-start justify-between mb-3">
                  <Icon
                    size={20}
                    className="text-[var(--color-charcoal)] mt-0.5"
                    strokeWidth={1.75}
                  />
                </div>
                <p
                  className="text-[var(--color-ink)] mb-1"
                  style={{
                    fontFamily: "var(--font-display-loaded, var(--font-display))",
                    fontSize: "1.25rem",
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {stat.label}
                </p>
                <p
                  className="text-mono-label text-[var(--color-primary)] mb-3"
                  style={{ fontSize: "0.65rem" }}
                >
                  {stat.sublabel}
                </p>
                <p className="text-caption text-[var(--color-mute)]">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
