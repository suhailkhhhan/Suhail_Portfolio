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
import AnimatedContent from "@/components/react-bits/AnimatedContent";
import GlareHover from "@/components/react-bits/GlareHover";
import { SectionHeading } from "@/components/SectionHeading";
import { usePortfolio } from "@/context/PortfolioContext";
import type { CaseStudyProject } from "@/types/portfolio";

const KINETIC_EASE = [0.22, 1, 0.36, 1] as const;

function SystemPreview({ project }: { project: CaseStudyProject }) {
  if (project.imageUrl) {
    return (
      <div
        className="relative mt-5 h-48 overflow-hidden rounded-lg border"
        style={{
          borderColor: "var(--border-subtle)",
          backgroundColor: "var(--bg-page)",
        }}
      >
        <img
          src={project.imageUrl}
          alt={`${project.title} preview`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  if (project.id === "sys-traffic-cv") {
    return (
      <div
        className="relative mt-5 flex h-48 flex-col justify-between overflow-hidden rounded-lg border p-4"
        style={{
          borderColor: "var(--border-subtle)",
          backgroundColor: "var(--bg-page)",
        }}
      >
        <div className="flex items-center justify-between font-mono text-[10px]">
          <span style={{ color: "var(--accent)" }}>RTSP_STREAM // CAM_04</span>
          <span style={{ color: "var(--text-secondary)" }}>30 FPS · YOLOv3</span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div
            className="rounded-md border p-2.5 font-mono text-[10px]"
            style={{ borderColor: "var(--accent)" }}
          >
            <div style={{ color: "var(--accent)" }}>BOX_01 [0.94]</div>
            <div className="mt-0.5" style={{ color: "var(--text-primary)" }}>
              NO_HELMET
            </div>
          </div>
          <div
            className="rounded-md border p-2.5 font-mono text-[10px]"
            style={{ borderColor: "var(--border-strong)" }}
          >
            <div style={{ color: "var(--accent-secondary)" }}>
              BOX_02 [0.89]
            </div>
            <div className="mt-0.5" style={{ color: "var(--text-primary)" }}>
              TRIPLE_RIDE
            </div>
          </div>
        </div>

        <div
          className="font-mono text-[10px]"
          style={{ color: "var(--text-secondary)" }}
        >
          POST /api/violations → MySQL Committed
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative mt-5 flex h-48 flex-col justify-between overflow-hidden rounded-lg border p-4"
      style={{
        borderColor: "var(--border-subtle)",
        backgroundColor: "var(--bg-page)",
      }}
    >
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span style={{ color: "var(--accent)" }}>PIPELINE ARCHITECTURE</span>
        <span style={{ color: "var(--text-secondary)" }}>READY</span>
      </div>
      <div className="space-y-2">
        {project.architectureFlow.slice(0, 3).map((step) => (
          <div
            key={step}
            className="flex items-center justify-between rounded-md border px-3 py-1.5 font-mono text-[11px]"
            style={{
              borderColor: "var(--border-subtle)",
              backgroundColor: "var(--bg-surface)",
            }}
          >
            <span style={{ color: "var(--text-primary)" }}>{step}</span>
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: "var(--accent)" }}
            />
          </div>
        ))}
      </div>
      <div
        className="font-mono text-[10px]"
        style={{ color: "var(--text-secondary)" }}
      >
        Click Architecture to inspect full flow
      </div>
    </div>
  );
}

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
    <section id="projects" className="px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow={meta.eyebrow}
            heading={meta.heading}
            highlight={meta.highlight}
            subtitle={meta.subtitle}
            editTab="projects"
          />

          <div
            className="mb-12 inline-flex shrink-0 self-start rounded-lg border p-1"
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
                  className="relative whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors"
                  style={{
                    color: active
                      ? "var(--accent-ink)"
                      : "var(--text-secondary)",
                    backgroundColor: active ? "var(--accent)" : "transparent",
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatedContent
          key={filter}
          distance={22}
          duration={0.48}
          stagger={0.05}
          once
          disabled={!theme.animations.scrollReveals}
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {filtered.map((project) => (
            <div key={project.id} className="group h-full">
              <GlareHover
                width="100%"
                height="100%"
                borderRadius={`${theme.cardRadius}px`}
                glareColor={theme.accent}
                glareOpacity={theme.animations.glareCards ? 0.24 : 0}
                mode="hover"
              >
                <div className="cinema-surface flex h-full w-full flex-col justify-between gap-5 p-6">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className="mono-tag inline-flex items-center gap-1.5 rounded border px-2 py-0.5 text-[10px]"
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
                      className="display-title mt-4 text-xl font-bold sm:text-2xl"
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

                    <SystemPreview project={project} />
                  </div>

                  <div
                    className="flex flex-wrap items-center justify-between gap-3 border-t pt-4"
                    style={{ borderColor: "var(--border-subtle)" }}
                  >
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded border px-2 py-0.5 font-mono text-[10px]"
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
                      className="tactile-btn inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-[11px] font-semibold"
                      style={{
                        backgroundColor:
                          "color-mix(in srgb, var(--accent) 14%, transparent)",
                        color: "var(--accent)",
                      }}
                    >
                      <Expand className="h-3.5 w-3.5" />
                      <span>Architecture</span>
                    </button>
                  </div>
                </div>
              </GlareHover>
            </div>
          ))}
        </AnimatedContent>
      </div>

      {/* Expandable Case Study Architecture Modal */}
      <AnimatePresence>
        {activeCase && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCase(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={activeCase.title}
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.22, ease: KINETIC_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="cinema-surface max-h-[88vh] w-full max-w-3xl overflow-y-auto p-6 sm:p-8"
            >
              <div
                className="flex items-start justify-between gap-4 border-b pb-5"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <div>
                  <span
                    className="mono-tag text-[11px]"
                    style={{ color: "var(--accent)" }}
                  >
                    {activeCase.badge}
                  </span>
                  <h3
                    className="display-title mt-1.5 text-2xl font-bold"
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
                {activeCase.architectureFlow.length > 0 && (
                  <div
                    className="flex flex-wrap items-center gap-2 rounded-lg border p-4"
                    style={{
                      borderColor: "var(--border-subtle)",
                      backgroundColor: "var(--bg-page)",
                    }}
                  >
                    {activeCase.architectureFlow.map((node, i) => (
                      <div key={node} className="flex items-center gap-2">
                        <span
                          className="rounded border px-2.5 py-1 font-mono text-xs"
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
                  className="rounded-lg border p-4"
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
                    className="max-h-[420px] w-full rounded-lg border object-contain"
                    style={{ borderColor: "var(--border-subtle)" }}
                  />
                )}

                <div
                  className="flex flex-wrap items-center justify-between gap-4 border-t pt-4"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  <div className="flex flex-wrap gap-1.5">
                    {activeCase.techStack.map((t) => (
                      <span
                        key={t}
                        className="rounded border px-2.5 py-1 font-mono text-[11px]"
                        style={{
                          borderColor: "var(--border-subtle)",
                          color: "var(--text-secondary)",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  {activeCase.codeUrl && (
                    <a
                      href={activeCase.codeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="tactile-btn inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold"
                      style={{
                        backgroundColor: "var(--accent)",
                        color: "var(--accent-ink)",
                      }}
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>View Repository</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
