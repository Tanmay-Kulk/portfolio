"use client";

import { CalendarClock, ArrowUpRight } from "lucide-react";
import { CALENDLY_URL } from "@/lib/content";

export function Connect() {
  return (
    <section id="connect" className="py-24 px-6 bg-[var(--color-canvas)]">
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <p className="text-mono-label text-[var(--color-primary)] mb-4">Connect</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left copy */}
          <div>
            <h2
              className="text-[var(--color-ink)] mb-6"
              style={{
                fontFamily: "var(--font-display-loaded, var(--font-display))",
                fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                lineHeight: 1.15,
              }}
            >
              Get in Touch.
            </h2>
            <p
              className="text-[var(--color-body)] leading-relaxed hyphens-auto text-left sm:text-justify mb-8"
              style={{ fontSize: "1.0625rem", lineHeight: 1.6 }}
            >
              Pick a time that works for you and let&apos;s talk through it
              live, whether that&apos;s a data systems problem, an AI build, a
              collaboration idea, or a role you think I&apos;d be a fit for.
            </p>

            {/* Info card */}
            <div className="flex items-start gap-3 p-5 rounded-[var(--radius-md)] bg-[var(--color-surface-card)] mb-8">
              <CalendarClock
                size={18}
                strokeWidth={1.75}
                className="text-[var(--color-primary)] mt-0.5 flex-shrink-0"
              />
              <div>
                <p
                  className="text-[var(--color-ink)] mb-0.5"
                  style={{ fontSize: "0.9375rem", fontWeight: 600 }}
                >
                  30-minute intro call
                </p>
                <p className="text-caption text-[var(--color-mute)]">
                  Video or phone, your choice when you book.
                </p>
              </div>
            </div>

            {/* Primary CTA */}
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2"
            >
              Open Scheduling Page
              <ArrowUpRight size={16} strokeWidth={2} />
            </a>
          </div>

          {/* Right: visual callout card */}
          <div className="rounded-[var(--radius-lg)] bg-[var(--color-surface-dark)] p-10 flex flex-col justify-center">
            <p
              className="text-[rgba(255,255,255,0.45)] mb-3"
              style={{
                fontSize: "0.65rem",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              Let&apos;s Talk About
            </p>
            <ul className="flex flex-col gap-3">
              {[
                "Data systems & architecture",
                "AI / LLM product builds",
                "Analytics strategy",
                "Open roles & collaborations",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)] flex-shrink-0" />
                  <span
                    className="text-[rgba(255,255,255,0.85)]"
                    style={{ fontSize: "0.9375rem", fontWeight: 500 }}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
