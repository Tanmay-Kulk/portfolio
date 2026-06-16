"use client";

import { useState, type FormEvent } from "react";
import { Mail, MapPin, Loader2, CheckCircle } from "lucide-react";
import { CONTACT_EMAIL, CONTACT_LOCATION } from "@/lib/content";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const inputBase =
  "w-full px-4 py-3 rounded-[var(--radius-md)] border text-body text-[var(--color-ink)] bg-[var(--color-canvas)] placeholder:text-[var(--color-ash)] outline-none transition-colors duration-150 disabled:opacity-50";

export function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<Partial<FormState>>({});

  const validate = (): boolean => {
    const e: Partial<FormState> = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "A valid email is required.";
    if (!form.message.trim()) e.message = "Message is required.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);

    const subject = form.subject.trim()
      ? form.subject
      : `Message from ${form.name}`;
    const body = `Hi Tanmay,\n\n${form.message}\n\n—${form.name}\n${form.email}`;
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.open(mailto, "_self");

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 600);
  };

  const handleChange = (field: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const borderFor = (field: keyof FormState) =>
    errors[field]
      ? "border-[var(--color-error)]"
      : "border-[var(--color-hairline)] focus:border-[var(--color-focus-outer)]";

  return (
    <section id="contact" className="py-24 px-6 bg-[var(--color-surface-dark)]">
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <p className="text-mono-label text-[var(--color-primary)] mb-4">Contact</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left copy */}
          <div>
            <h2 className="text-section-heading text-[var(--color-on-dark)] mb-6">
              Got a Role or a Question?
            </h2>
            <p className="text-body-large text-[rgba(255,255,255,0.72)] mb-10 leading-relaxed hyphens-auto text-left sm:text-justify">
              Not ready for a call? No problem. Drop me a message, whether
              it&apos;s a role you think I&apos;d be a fit for, a project you
              want to discuss, or just a question. Happy to have a
              conversation!
            </p>

            {/* Contact details */}
            <div className="flex flex-col gap-5">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="flex items-center gap-4 text-white hover:text-[rgba(255,255,255,0.8)] transition-colors duration-150 no-underline group"
              >
                <div className="w-10 h-10 rounded-[var(--radius-md)] bg-[rgba(255,255,255,0.1)] flex items-center justify-center flex-shrink-0 group-hover:bg-[rgba(255,255,255,0.16)] transition-colors">
                  <Mail size={16} strokeWidth={1.75} />
                </div>
                <span className="text-body text-white break-all">{CONTACT_EMAIL}</span>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-[var(--radius-md)] bg-[rgba(255,255,255,0.1)] flex items-center justify-center flex-shrink-0 text-white">
                  <MapPin size={16} strokeWidth={1.75} />
                </div>
                <span className="text-body text-white">{CONTACT_LOCATION}</span>
              </div>
            </div>
          </div>

          {/* Right form */}
          <div className="p-8 rounded-[var(--radius-lg)] bg-[var(--color-canvas)]">
            <p className="text-body text-[var(--color-body)] mb-6">
              Have a question or want to work together? Fill out the form and
              I&apos;ll be in touch shortly.
            </p>

            {success ? (
              <div className="flex items-start gap-3 p-4 rounded-[var(--radius-md)] bg-[var(--color-success-pale)]">
                <CheckCircle size={18} className="text-[var(--color-success-deep)] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-body text-[var(--color-success-deep)] font-semibold mb-1">
                    Thanks for reaching out!
                  </p>
                  <p className="text-caption text-[var(--color-charcoal)]">
                    Your email client should open shortly. If it doesn&apos;t,
                    email me directly at{" "}
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="underline text-[var(--color-success-deep)]"
                    >
                      {CONTACT_EMAIL}
                    </a>
                    .
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                {/* Name + Email row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-caption text-[var(--color-ink)] font-semibold mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={handleChange("name")}
                      disabled={loading}
                      placeholder="Your name"
                      className={`${inputBase} ${borderFor("name")}`}
                    />
                    {errors.name && (
                      <p className="text-micro text-[var(--color-error)] mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-caption text-[var(--color-ink)] font-semibold mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={handleChange("email")}
                      disabled={loading}
                      placeholder="your@email.com"
                      className={`${inputBase} ${borderFor("email")}`}
                    />
                    {errors.email && (
                      <p className="text-micro text-[var(--color-error)] mt-1">{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-caption text-[var(--color-ink)] font-semibold mb-1.5"
                  >
                    Subject{" "}
                    <span className="text-[var(--color-ash)] font-normal">(Optional)</span>
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange("subject")}
                    disabled={loading}
                    placeholder="What's this about?"
                    className={`${inputBase} ${borderFor("subject")}`}
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-caption text-[var(--color-ink)] font-semibold mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange("message")}
                    disabled={loading}
                    placeholder="Tell me about your project, question, or just say hi..."
                    className={`${inputBase} ${borderFor("message")} resize-none`}
                  />
                  {errors.message && (
                    <p className="text-micro text-[var(--color-error)] mt-1">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      Opening email client…
                    </>
                  ) : (
                    "Send Message"
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
