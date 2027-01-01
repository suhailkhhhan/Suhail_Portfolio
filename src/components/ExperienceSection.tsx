import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Award, Briefcase, X } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { usePortfolio } from "@/context/PortfolioContext";

export function ExperienceSection() {
  const { config } = usePortfolio();
  const meta = config.sections.experience;
  const items = config.experience;
  const [certPreview, setCertPreview] = useState<{
    src: string;
    title: string;
  } | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCertPreview(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!meta.visible) return null;

  return (
    <section id="experience" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          heading={meta.heading}
          highlight={meta.highlight}
          subtitle={meta.subtitle}
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {items.map((item) => (
            <div key={item.id} className="graphite-panel p-6 sm:p-8">
              <div className="graphite-liner" />
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                    style={{
                      borderColor: "var(--border-subtle)",
                      backgroundColor:
                        "color-mix(in srgb, var(--accent) 12%, var(--bg-page))",
                      color: "var(--accent)",
                    }}
                  >
                    <Briefcase className="h-4 w-4" />
                  </div>
                  <div>
                    <h3
                      className="text-lg font-semibold"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {item.role}
                    </h3>
                    <p
                      className="text-sm font-medium"
                      style={{ color: "var(--accent)" }}
                    >
                      {item.organization}
                    </p>
                  </div>
                </div>
                <span
                  className="rounded-lg border px-2.5 py-1 font-mono text-xs"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-page)",
                    color: "var(--text-secondary)",
                  }}
                >
                  {item.period}
                </span>
              </div>

              <ul
                className="mt-5 space-y-2.5 text-sm"
                style={{ color: "var(--text-secondary)" }}
              >
                {item.highlights.map((bullet, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: "var(--accent)" }}
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {item.certificateImageUrl && (
                <button
                  type="button"
                  onClick={() =>
                    setCertPreview({
                      src: item.certificateImageUrl!,
                      title:
                        item.certificateTitle ||
                        `${item.organization} Certificate`,
                    })
                  }
                  className="tactile-btn mt-6 inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium"
                  style={{
                    borderColor: "var(--border-strong)",
                    backgroundColor: "var(--bg-page)",
                    color: "var(--text-primary)",
                  }}
                >
                  <Award
                    className="h-3.5 w-3.5"
                    style={{ color: "var(--accent)" }}
                  />
                  <span>View Certificate</span>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {certPreview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCertPreview(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={certPreview.title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ type: "spring", bounce: 0, duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="graphite-panel w-full max-w-3xl p-4 sm:p-6"
            >
              <div className="graphite-liner" />
              <div className="mb-4 flex items-center justify-between gap-4">
                <h4
                  className="text-base font-semibold"
                  style={{ color: "var(--text-primary)" }}
                >
                  {certPreview.title}
                </h4>
                <button
                  type="button"
                  onClick={() => setCertPreview(null)}
                  aria-label="Close certificate preview"
                  className="tactile-btn inline-flex h-8 w-8 items-center justify-center rounded-lg border"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-page)",
                    color: "var(--text-primary)",
                  }}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <img
                src={certPreview.src}
                alt={certPreview.title}
                className="max-h-[75vh] w-full rounded-xl object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
