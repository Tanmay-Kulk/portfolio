import { CONTACT_EMAIL } from "@/lib/content";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="py-10 px-6 bg-[var(--color-canvas)] border-t border-[var(--color-hairline)]">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-baseline gap-0.5">
          <span
            className="text-[var(--color-ink)]"
            style={{
              fontFamily: "var(--font-display-loaded, var(--font-display))",
              fontSize: "1rem",
              fontWeight: 800,
              letterSpacing: "-0.03em",
            }}
          >
            Tanmay
          </span>
          <span className="text-[var(--color-primary)]" style={{ fontSize: "1.1rem", fontWeight: 800 }}>
            .
          </span>
          <span className="text-micro text-[var(--color-mute)] ml-3">
            © {year} Tanmay Kulkarni
          </span>
        </div>

        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="text-micro text-[var(--color-mute)] hover:text-[var(--color-primary)] transition-colors duration-150 no-underline"
        >
          {CONTACT_EMAIL}
        </a>

        <p className="text-micro text-[var(--color-ash)]">
          Built with Next.js · Deployed on GitHub Pages
        </p>
      </div>
    </footer>
  );
}
