import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Phone,
  Send,
} from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { usePortfolio } from "@/context/PortfolioContext";

export function ContactSection() {
  const { config } = usePortfolio();
  const meta = config.sections.contact;
  const { contact, hero } = config;
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  if (!meta.visible) return null;

  const nextUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}${window.location.pathname}thanks.html`
      : "thanks.html";

  const copyValue = async (field: "email" | "phone", val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // clipboard fallback ignored
    }
  };

  return (
    <section id="contact" className="px-4 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={meta.eyebrow}
          heading={meta.heading}
          highlight={meta.highlight}
          subtitle={meta.subtitle}
          editTab="contact"
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Direct Contact Details */}
          <div className="paper-tile flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-5">
              <div className="flex items-center gap-3.5">
                {hero.showPortrait && (
                  <img
                    src={hero.portraitUrl}
                    alt="Suhail Khan"
                    className="h-14 w-14 rounded-xl border object-cover object-top"
                    style={{ borderColor: "var(--border-strong)" }}
                  />
                )}
                <div>
                  <h3
                    className="display-title text-xl font-medium"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {contact.heading}
                  </h3>
                  <p
                    className="mt-1 text-xs"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {contact.location}
                  </p>
                </div>
              </div>

              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {contact.subtitle}
              </p>

              {/* Email Copy */}
              <div className="paper-well flex items-center justify-between gap-2 p-3.5">
                <div className="min-w-0">
                  <p
                    className="text-xs"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Email
                  </p>
                  <p
                    className="truncate font-mono text-xs font-medium"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {contact.email}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue("email", contact.email)}
                  aria-label="Copy email address"
                  className="tactile-btn inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-medium"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    color:
                      copiedField === "email"
                        ? "var(--accent)"
                        : "var(--text-primary)",
                  }}
                >
                  {copiedField === "email" ? (
                    <>
                      <Check className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone Copy */}
              {contact.phone && (
                <div className="paper-well flex items-center justify-between gap-2 p-3.5">
                  <div className="min-w-0">
                    <p
                      className="text-xs"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      Phone
                    </p>
                    <p
                      className="truncate font-mono text-xs font-medium tabular-nums"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {contact.phone}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyValue("phone", contact.phone!)}
                    aria-label="Copy phone number"
                    className="tactile-btn inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-medium"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      color:
                        copiedField === "phone"
                          ? "var(--accent)"
                          : "var(--text-primary)",
                    }}
                  >
                    {copiedField === "phone" ? (
                      <>
                        <Check className="h-3.5 w-3.5" strokeWidth={1.5} />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Phone className="h-3.5 w-3.5" strokeWidth={1.5} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="tactile-btn paper-well flex items-center justify-between px-4 py-3 text-xs font-medium hover:opacity-85"
                  style={{ color: "var(--text-primary)" }}
                >
                  <span className="inline-flex items-center gap-2">
                    <Linkedin
                      className="h-4 w-4"
                      strokeWidth={1.5}
                      style={{ color: "var(--text-secondary)" }}
                    />
                    LinkedIn
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" strokeWidth={1.5} />
                </a>

                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="tactile-btn paper-well flex items-center justify-between px-4 py-3 text-xs font-medium hover:opacity-85"
                  style={{ color: "var(--text-primary)" }}
                >
                  <span className="inline-flex items-center gap-2">
                    <Github
                      className="h-4 w-4"
                      strokeWidth={1.5}
                      style={{ color: "var(--text-secondary)" }}
                    />
                    GitHub
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" strokeWidth={1.5} />
                </a>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 pt-2">
              <span
                className="font-mono text-xs"
                style={{ color: "var(--text-secondary)" }}
              >
                {contact.availabilityNote}
              </span>
              <a
                href={hero.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium hover:underline"
                style={{ color: "var(--accent)" }}
              >
                <FileText className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <form
            action={contact.formEndpoint}
            method="POST"
            className="paper-tile p-6 sm:p-8 lg:col-span-7"
          >
            <input type="hidden" name="_subject" value="New Portfolio Inquiry" />
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_next" value={nextUrl} />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-xs font-medium"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  className="w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-elevated)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-xs font-medium"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  className="w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-elevated)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-2 block text-xs font-medium"
                style={{ color: "var(--text-secondary)" }}
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                placeholder="Share details about the role, analytics project, or engineering scope"
                className="w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-elevated)",
                  color: "var(--text-primary)",
                }}
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                Replies go directly to {contact.email}
              </p>

              <button
                type="submit"
                className="tactile-btn accent-cta inline-flex h-10 items-center gap-2 rounded-lg px-5 text-sm font-medium"
              >
                <span>{contact.submitButtonLabel}</span>
                <Send className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
