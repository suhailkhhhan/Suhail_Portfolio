import { useState } from "react";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Send } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { usePortfolio } from "@/context/PortfolioContext";

export function ContactSection() {
  const { config } = usePortfolio();
  const meta = config.sections.contact;
  const { contact } = config;
  const [copied, setCopied] = useState(false);

  if (!meta.visible) return null;

  const nextUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}${window.location.pathname}thanks.html`
      : "thanks.html";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback ignored
    }
  };

  return (
    <section id="contact" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={meta.eyebrow}
          heading={meta.heading}
          highlight={meta.highlight}
          subtitle={meta.subtitle}
          editTab="contact"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Minimal Terminal / Direct Actions Card */}
          <div className="cinema-surface flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              <div>
                <p className="mono-tag text-[10px]" style={{ color: "var(--accent)" }}>
                  DIRECT ENDPOINTS
                </p>
                <h3
                  className="display-title mt-2 text-2xl font-semibold"
                  style={{ color: "var(--text-primary)" }}
                >
                  {contact.heading}
                </h3>
                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {contact.subtitle}
                </p>
              </div>

              {/* Copy-to-clipboard Email */}
              <div
                className="flex items-center justify-between gap-2 rounded-xl border p-3"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-page)",
                }}
              >
                <div className="min-w-0">
                  <p className="mono-tag text-[10px]">Email</p>
                  <p
                    className="truncate font-mono text-xs"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {contact.email}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="tactile-btn inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-[11px] font-medium"
                  style={{
                    borderColor: copied
                      ? "var(--accent)"
                      : "var(--border-strong)",
                    backgroundColor: "var(--bg-elevated)",
                    color: copied ? "var(--accent)" : "var(--text-primary)",
                  }}
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="tactile-btn flex items-center justify-between rounded-xl border px-4 py-3 text-xs font-medium"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-page)",
                    color: "var(--text-primary)",
                  }}
                >
                  <span className="inline-flex items-center gap-2">
                    <Linkedin className="h-4 w-4" style={{ color: "var(--accent)" }} />
                    LinkedIn
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </a>

                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="tactile-btn flex items-center justify-between rounded-xl border px-4 py-3 text-xs font-medium"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-page)",
                    color: "var(--text-primary)",
                  }}
                >
                  <span className="inline-flex items-center gap-2">
                    <Github className="h-4 w-4" style={{ color: "var(--accent)" }} />
                    GitHub
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </a>
              </div>
            </div>

            <div
              className="mt-6 border-t pt-4 font-mono text-[11px]"
              style={{
                borderColor: "var(--border-subtle)",
                color: "var(--text-secondary)",
              }}
            >
              {contact.location}
            </div>
          </div>

          {/* Clean Message Form */}
          <div className="cinema-surface p-6 sm:p-8 lg:col-span-7">
            <form
              action={contact.formEndpoint}
              method="POST"
              className="space-y-4"
            >
              <input type="hidden" name="_captcha" value="false" />
              <input
                type="hidden"
                name="_subject"
                value="New Portfolio Contact"
              />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_next" value={nextUrl} />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mono-tag mb-2 block text-[10px]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    required
                    placeholder="Alex Rivera"
                    className="w-full rounded-xl border px-3.5 py-2.5 text-sm focus:outline-none"
                    style={{
                      borderColor: "var(--border-subtle)",
                      backgroundColor: "var(--bg-page)",
                      color: "var(--text-primary)",
                    }}
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mono-tag mb-2 block text-[10px]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    required
                    placeholder="alex@company.com"
                    className="w-full rounded-xl border px-3.5 py-2.5 text-sm focus:outline-none"
                    style={{
                      borderColor: "var(--border-subtle)",
                      backgroundColor: "var(--bg-page)",
                      color: "var(--text-primary)",
                    }}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mono-tag mb-2 block text-[10px]"
                >
                  Brief / Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Tell me about the system, role, or engineering challenge..."
                  className="w-full rounded-xl border px-3.5 py-2.5 text-sm focus:outline-none"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-page)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>

              <button
                type="submit"
                className="tactile-btn inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-ink)",
                }}
              >
                <Send className="h-4 w-4" />
                <span>{contact.submitButtonLabel}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
