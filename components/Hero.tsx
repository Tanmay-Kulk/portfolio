"use client";

import { Briefcase, TrendingUp, Layers } from "lucide-react";
import { STATS } from "@/lib/content";
import { HeroVisual } from "./visuals/HeroVisual";

const statIcons = [Briefcase, TrendingUp, Layers];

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
              className="text-hero-display text-[var(--color-ink)] mb-4"
              style={{ fontSize: "clamp(2.25rem, 5.5vw, 3.5rem)" }}
            >
              Business Analytics{" "}
              <span className="text-[var(--color-primary)]">&amp;</span> GTM
              Strategy
            </h1>

            {/* Name */}
            <p
              className="text-section-heading text-[var(--color-ink)] mb-2"
              style={{ fontWeight: 600 }}
            >
              Tanmay Kulkarni
            </p>

            {/* Subtitle */}
            <p className="text-mono-label text-[var(--color-primary)] mb-6">
              MS Business Analytics &apos;25 · Northeastern University
            </p>

            {/* Tagline */}
            <p className="text-body-large text-[var(--color-body)] leading-relaxed mb-10 text-left sm:text-justify hyphens-auto">
              I turn messy datasets and complex user behaviors into clear,
              revenue-generating strategies.{" "}
              <em className="not-italic font-semibold text-[var(--color-ink)]">
                Clarity over complexity, always.
              </em>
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
                Book a Call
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
                <p className="text-mono-label text-[var(--color-primary)] mb-3" style={{ fontSize: "0.65rem" }}>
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
