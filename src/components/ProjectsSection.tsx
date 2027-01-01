import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Expand,
  Github,
  X,
} from "lucide-react";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import { SectionHeading } from "@/components/SectionHeading";
import { usePortfolio } from "@/context/PortfolioContext";
import type { CaseStudyProject } from "@/types/portfolio";

const APPLE_SPRING = {
  type: "spring" as const,
  stiffness: 380,
  damping: 32,
  mass: 0.8,
};

export function ProjectsSection() {
  const { config } = usePortfolio();
  const meta = config.sections.projects;
  const { projects, theme } = config;

  const [filter, setFilter] = useState<"all" | "ai-systems" | "data-bi">("all");
  const [activeCase, setActiveCase] = useState<CaseStudyProject | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCase(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!meta.visible) return null;

  const filtered =
    filter === "all"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow={meta.eyebrow}
            heading={meta.heading}
            highlight={meta.highlight}
            subtitle={meta.subtitle}
          />

          <div
            className="mb-12 inline-flex shrink-0 self-start rounded-xl border p-1"
            style={{
              borderColor: "var(--border-subtle)",
              backgroundColor: "var(--bg-surface)",
            }}
          >
            {(
              [
                { id: "all", label: "All Systems" },
                { id: "ai-systems", label: "AI & Backend" },
                { id: "data-bi", label: "Data & BI" },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className="relative whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors"
                  style={{
                    color: active
                      ? "var(--text-primary)"
                      : "var(--text-secondary)",
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="systems-filter-pill"
                      transition={APPLE_SPRING}
                      className="absolute inset-0 -z-10 rounded-lg border"
                      style={{
                        backgroundColor: "var(--bg-elevated)",
                        borderColor: "var(--border-strong)",
                      }}
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((project, index) => {
            const inner = (
              <div className="flex h-full flex-col justify-between gap-5">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className="mono-tag inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[10px]"
                      style={{
                        borderColor: "var(--border-subtle)",
                        backgroundColor: "var(--bg-page)",
                        color: "var(--accent)",
                      }}
                    >
                      <Cpu className="h-3 w-3" />
                      {project.badge}
                    </span>

                    <div className="flex items-center gap-1.5">
                      {project.codeUrl && (
                        <a
                          href={project.codeUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} source code`}
                          className="tactile-btn inline-flex h-8 w-8 items-center justify-center rounded-lg border"
                          style={{
                            borderColor: "var(--border-subtle)",
                            backgroundColor: "var(--bg-page)",
                            color: "var(--text-secondary)",
                          }}
                        >
                          <Github className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} live link`}
                          className="tactile-btn inline-flex h-8 w-8 items-center justify-center rounded-lg border"
                          style={{
                            borderColor: "var(--border-subtle)",
                            backgroundColor: "var(--bg-page)",
                            color: "var(--text-secondary)",
                          }}
                        >
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3
                    className="display-title mt-4 text-xl font-semibold sm:text-2xl"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {project.title}
                  </h3>

                  <p
                    className="mt-2.5 text-sm leading-relaxed"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {project.summary}
                  </p>

                  {/* Node-to-node Architecture Diagram Strip */}
                  {project.architectureFlow.length > 0 && (
                    <div
                      className="mt-5 flex flex-wrap items-center gap-1.5 rounded-xl border p-3"
                      style={{
                        borderColor: "var(--border-subtle)",
                        backgroundColor: "var(--bg-page)",
                      }}
                    >
                      {project.architectureFlow.map((step, i) => (
                        <div key={step} className="flex items-center gap-1.5">
                          <span
                            className="rounded-md px-2 py-0.5 font-mono text-[10px]"
                            style={{
                              backgroundColor: "var(--bg-elevated)",
                              color: "var(--text-primary)",
                            }}
                          >
                            {step}
                          </span>
                          {i < project.architectureFlow.length - 1 && (
                            <ArrowRight
                              className="h-3 w-3 shrink-0"
                              style={{ color: "var(--accent)" }}
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Dashboard Thumbnail if present */}
                  {project.imageUrl && (
                    <div
                      className="mt-5 overflow-hidden rounded-xl border"
                      style={{
                        borderColor: "var(--border-subtle)",
                        backgroundColor: "var(--bg-page)",
                      }}
                    >
                      <img
                        src={project.imageUrl}
                        alt={`${project.title} preview`}
                        loading="lazy"
                        className="h-48 w-full object-cover object-top"
                      />
                    </div>
                  )}
                </div>

                {/* Footer row: tech pills + expandable architecture drawer */}
                <div
                  className="flex flex-wrap items-center justify-between gap-3 border-t pt-4"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border px-2 py-0.5 font-mono text-[10px]"
                        style={{
                          borderColor: "var(--border-subtle)",
                          color: "var(--text-secondary)",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveCase(project)}
                    className="tactile-btn inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-mono text-[11px] font-medium"
                    style={{ color: "var(--accent)" }}
                  >
                    <Expand className="h-3.5 w-3.5" />
                    <span>Architecture</span>
                  </button>
                </div>
              </div>
            );

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ ...APPLE_SPRING, delay: Math.min(index * 0.04, 0.16) }}
              >
                {theme.animations.spotlightCards ? (
                  <SpotlightCard
                    theme={theme.mode}
                    spotlightColor={theme.accent}
                    intensity={0.12}
                    borderGlow={0.48}
                    className="precision-card h-full p-6"
                    style={{
                      borderRadius: "var(--card-radius)",
                      backgroundColor: "var(--bg-surface)",
                    }}
                  >
                    {inner}
                  </SpotlightCard>
                ) : (
                  <div className="precision-card h-full p-6">{inner}</div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Expandable System Architecture Case Study Modal */}
      <AnimatePresence>
        {activeCase && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCase(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={activeCase.title}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={APPLE_SPRING}
              onClick={(e) => e.stopPropagation()}
              className="precision-card max-h-[88vh] w-full max-w-3xl overflow-y-auto p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b pb-5" style={{ borderColor: "var(--border-subtle)" }}>
                <div>
                  <span
                    className="mono-tag text-[11px]"
                    style={{ color: "var(--accent)" }}
                  >
                    {activeCase.badge}
                  </span>
                  <h3
                    className="display-title mt-1.5 text-2xl font-semibold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {activeCase.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCase(null)}
                  aria-label="Close system details"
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

              <div className="mt-6 space-y-6">
                {/* Flow */}
                {activeCase.architectureFlow.length > 0 && (
                  <div
                    className="flex flex-wrap items-center gap-2 rounded-xl border p-4"
                    style={{
                      borderColor: "var(--border-subtle)",
                      backgroundColor: "var(--bg-page)",
                    }}
                  >
                    {activeCase.architectureFlow.map((node, i) => (
                      <div key={node} className="flex items-center gap-2">
                        <span
                          className="rounded-lg border px-2.5 py-1 font-mono text-xs"
                          style={{
                            borderColor: "var(--border-subtle)",
                            backgroundColor: "var(--bg-elevated)",
                            color: "var(--text-primary)",
                          }}
                        >
                          {node}
                        </span>
                        {i < activeCase.architectureFlow.length - 1 && (
                          <ArrowRight
                            className="h-3.5 w-3.5"
                            style={{ color: "var(--accent)" }}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                )}

                <div>
                  <h4
                    className="mono-tag mb-2 text-[11px]"
                    style={{ color: "var(--accent)" }}
                  >
                    Problem & System Scope
                  </h4>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {activeCase.problemStatement}
                  </p>
                </div>

                <div>
                  <h4
                    className="mono-tag mb-2.5 text-[11px]"
                    style={{ color: "var(--accent)" }}
                  >
                    Engineering Architecture
                  </h4>
                  <ul
                    className="space-y-2.5 text-sm leading-relaxed"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {activeCase.architectureNotes.map((note, idx) => (
                      <li key={idx} className="flex gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: "var(--accent)" }}
                        />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className="rounded-xl border p-4"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-page)",
                  }}
                >
                  <h4
                    className="mono-tag mb-1.5 text-[11px]"
                    style={{ color: "var(--accent)" }}
                  >
                    Production Impact
                  </h4>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {activeCase.impactOutcome}
                  </p>
                </div>

                {activeCase.imageUrl && (
                  <img
                    src={activeCase.imageUrl}
                    alt={`${activeCase.title} screenshot`}
                    className="max-h-[420px] w-full rounded-xl border object-contain"
                    style={{ borderColor: "var(--border-subtle)" }}
                  />
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-4" style={{ borderColor: "var(--border-subtle)" }}>
                  <div className="flex flex-wrap gap-1.5">
                    {activeCase.techStack.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border px-2.5 py-1 font-mono text-[11px]"
                        style={{
                          borderColor: "var(--border-subtle)",
                          color: "var(--text-secondary)",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    {activeCase.codeUrl && (
                      <a
                        href={activeCase.codeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="tactile-btn inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium text-white"
                        style={{ backgroundColor: "var(--accent)" }}
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>View Repository</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
