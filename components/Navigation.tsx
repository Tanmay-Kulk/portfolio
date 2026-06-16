"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/content";

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-[var(--color-canvas)]/95 backdrop-blur-md border-b border-[var(--color-hairline)]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-baseline gap-0.5 no-underline"
          aria-label="Tanmay Kulkarni | home"
        >
          <span
            className="text-[var(--color-ink)]"
            style={{
              fontFamily: "var(--font-display-loaded, var(--font-display))",
              fontSize: "1.25rem",
              fontWeight: 800,
              letterSpacing: "-0.03em",
            }}
          >
            Tanmay
          </span>
          <span
            className="text-[var(--color-primary)]"
            style={{ fontSize: "1.5rem", fontWeight: 800, lineHeight: 1 }}
          >
            .
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-7 list-none m-0 p-0">
          {NAV_LINKS.filter((l) => l.label !== "Contact").map((link) => (
            <li key={link.href + link.label}>
              <a
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="text-[var(--color-charcoal)] hover:text-[var(--color-ink)] transition-colors duration-150 no-underline"
                style={{ fontSize: "0.9375rem", fontWeight: 600 }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right controls */}
        <div className="flex items-center gap-3">
          {/* Red CTA (Pinterest sticky CTA pattern) */}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#contact");
            }}
            className="btn-primary hidden sm:inline-flex"
            style={{ padding: "0.6rem 1.1rem", fontSize: "0.875rem" }}
          >
            Let&apos;s Talk
          </a>

          {/* Mobile hamburger */}
          <button
            className="md:hidden w-9 h-9 flex items-center justify-center text-[var(--color-ink)]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[var(--color-canvas)] border-t border-[var(--color-hairline)] px-6 py-4">
          <ul className="list-none m-0 p-0 flex flex-col gap-4">
            {NAV_LINKS.filter((l) => l.label !== "Contact").map((link) => (
              <li key={link.href + link.label + "-mobile"}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="block text-[var(--color-ink)] no-underline"
                  style={{ fontSize: "1rem", fontWeight: 600 }}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("#contact");
                }}
                className="btn-primary w-full"
              >
                Let&apos;s Talk
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
