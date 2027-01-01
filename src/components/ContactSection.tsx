import { Github, Linkedin, Mail, MapPin, Send, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { usePortfolio } from "@/context/PortfolioContext";

export function ContactSection() {
  const { config } = usePortfolio();
  const meta = config.sections.contact;
  const { contact } = config;

  if (!meta.visible) return null;

  const nextUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}${window.location.pathname}thanks.html`
      : "thanks.html";

  return (
    <section id="contact" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          heading={meta.heading}
          highlight={meta.highlight}
          subtitle={meta.subtitle}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Accessible Contact Form */}
          <div className="graphite-panel p-6 sm:p-8 lg:col-span-7">
            <div className="graphite-liner" />
            <form
              action={contact.formEndpoint}
              method="POST"
              className="space-y-5"
            >
              <input type="hidden" name="_captcha" value="false" />
              <input
                type="hidden"
                name="_subject"
                value="New Portfolio Contact"
              />
              <input type="hidden" name="_template" value="table" />
              <input
                type="hidden"
                name="_autoresponse"
                value="Thank you for contacting me. I have received your message and will get back to you soon."
              />
              <input type="hidden" name="_next" value={nextUrl} />

              <div>
                <label
                  htmlFor="contact-name"
                  className="mono-label mb-2 block text-[11px]"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  placeholder="Jane Doe"
                  className="w-full rounded-xl border px-4 py-3 text-sm transition-colors focus:outline-none"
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
                  className="mono-label mb-2 block text-[11px]"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  placeholder="jane@company.com"
                  className="w-full rounded-xl border px-4 py-3 text-sm transition-colors focus:outline-none"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-page)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mono-label mb-2 block text-[11px]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Tell me about the role or analytics project..."
                  className="w-full rounded-xl border px-4 py-3 text-sm transition-colors focus:outline-none"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-page)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>

              <button
                type="submit"
                className="tactile-btn inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold shadow-lg"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "#06100c",
                }}
              >
                <Send className="h-4 w-4" />
                <span>{contact.submitButtonLabel}</span>
              </button>
            </form>
          </div>

          {/* Direct Channels */}
          <div className="space-y-6 lg:col-span-5">
            <div className="graphite-panel p-6 sm:p-8">
              <div className="graphite-liner" />
              <p className="mono-label mb-4 text-[11px]">Direct Channels</p>
              <div className="space-y-4 text-sm">
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-3.5 rounded-xl border p-3.5 transition-colors hover:opacity-90"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-page)",
                    color: "var(--text-primary)",
                  }}
                >
                  <Mail
                    className="h-4 w-4 shrink-0"
                    style={{ color: "var(--accent)" }}
                  />
                  <span className="truncate">{contact.email}</span>
                </a>

                <div
                  className="flex items-center gap-3.5 rounded-xl border p-3.5"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-page)",
                    color: "var(--text-secondary)",
                  }}
                >
                  <MapPin
                    className="h-4 w-4 shrink-0"
                    style={{ color: "var(--accent)" }}
                  />
                  <span>{contact.location}</span>
                </div>

                <div
                  className="flex items-center gap-3.5 rounded-xl border p-3.5"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-page)",
                    color: "var(--text-secondary)",
                  }}
                >
                  <Sparkles
                    className="h-4 w-4 shrink-0"
                    style={{ color: "var(--accent)" }}
                  />
                  <span>{contact.availabilityNote}</span>
                </div>
              </div>
            </div>

            <div className="graphite-panel p-6 sm:p-8">
              <div className="graphite-liner" />
              <p className="mono-label mb-4 text-[11px]">Connect Online</p>
              <div className="grid grid-cols-3 gap-3">
                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="tactile-btn flex flex-col items-center gap-2 rounded-xl border p-4 text-xs font-medium"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-page)",
                    color: "var(--text-primary)",
                  }}
                >
                  <Github className="h-5 w-5" />
                  <span>GitHub</span>
                </a>

                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="tactile-btn flex flex-col items-center gap-2 rounded-xl border p-4 text-xs font-medium"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-page)",
                    color: "var(--text-primary)",
                  }}
                >
                  <Linkedin className="h-5 w-5" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={`mailto:${contact.email}`}
                  aria-label="Send email"
                  className="tactile-btn flex flex-col items-center gap-2 rounded-xl border p-4 text-xs font-medium"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-page)",
                    color: "var(--text-primary)",
                  }}
                >
                  <Mail className="h-5 w-5" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
