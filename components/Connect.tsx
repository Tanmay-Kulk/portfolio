"use client";

import { useEffect, useState } from "react";
import { CalendarClock, ArrowUpRight, Loader2 } from "lucide-react";
import { CALENDLY_URL } from "@/lib/content";

export function Connect() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const scriptId = "calendly-widget-script";
    if (document.getElementById(scriptId)) {
      setLoaded(true);
      return;
    }
    const script = document.createElement("script");
    script.id = scriptId;
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    script.onload = () => setLoaded(true);
    document.body.appendChild(script);
  }, []);

  return (
    <section id="connect" className="py-24 px-6 bg-[var(--color-canvas)]">
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <p className="text-mono-label text-[var(--color-primary)] mb-4">Connect</p>

        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-16 items-start">
          {/* Left copy */}
          <div>
            <h2 className="text-section-heading text-[var(--color-ink)] mb-6">
              Book a Call.
            </h2>
            <p className="text-body-large text-[var(--color-body)] leading-relaxed hyphens-auto text-left sm:text-justify mb-8">
              Pick a time that works for you and let&apos;s talk through it live —
              whether that&apos;s a data strategy problem, a GTM motion, an AI
              build, or a role you think I&apos;d be a fit for.
            </p>

            <div className="flex items-start gap-3 p-4 rounded-[var(--radius-md)] bg-[var(--color-surface-card)]">
              <CalendarClock
                size={18}
                strokeWidth={1.75}
                className="text-[var(--color-primary)] mt-0.5 flex-shrink-0"
              />
              <div>
                <p className="text-body text-[var(--color-ink)] font-semibold mb-0.5">
                  30-minute intro call
                </p>
                <p className="text-caption text-[var(--color-mute)]">
                  Video or phone — your choice when you book.
                </p>
              </div>
            </div>

            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 mt-6 text-[var(--color-ink-soft)] hover:text-[var(--color-primary)] transition-colors duration-150 no-underline"
              style={{ fontSize: "0.9375rem", fontWeight: 600 }}
            >
              Open scheduling page
              <ArrowUpRight size={14} strokeWidth={1.75} />
            </a>
          </div>

          {/* Calendly embed */}
          <div className="relative rounded-[var(--radius-lg)] overflow-hidden border border-[var(--color-hairline)] bg-[var(--color-surface-card)] min-h-[640px]">
            {!loaded && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-[var(--color-mute)]">
                <Loader2 size={20} className="animate-spin" />
                <span className="text-caption">Loading scheduler…</span>
              </div>
            )}
            <div
              className="calendly-inline-widget"
              data-url={`${CALENDLY_URL}?hide_gdpr_banner=1&background_color=ffffff&primary_color=e60023`}
              style={{ minWidth: "320px", height: "640px" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
