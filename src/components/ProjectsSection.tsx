import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Expand,
  Github,
  Layers,
  X,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { usePortfolio } from "@/context/PortfolioContext";
import type { CaseStudyProject } from "@/types/portfolio";

function DashboardVisual({ project }: { project: CaseStudyProject }) {
  if (project.imageUrl) {
    return (
      <div
        className="paper-well relative aspect-[16/10] w-full overflow-hidden"
        style={{ backgroundColor: "var(--bg-elevated)" }}
      >
        <img
          src={project.imageUrl}
          alt={`${project.title} dashboard preview`}
          loading="lazy"
          className="h-full w-full object-contain p-2"
        />
      </div>
    );
  }

  return (
    <div className="paper-well flex aspect-[16/10] w-full flex-col justify-between p-4 sm:p-5">
      <div className="flex items-center justify-between font-mono text-xs">
        <span style={{ color: "var(--accent)" }}>Architecture</span>
        <span style={{ color: "var(--text-secondary)" }}>
          {project.architectureFlow.length} stages
        </span>
      </div>

      <div className="my-auto space-y-2 py-2">
        {project.architectureFlow.slice(0, 4).map((step, idx) => (
          <div
            key={step}
            className="flex items-center justify-between rounded-lg px-3 py-1.5 font-mono text-xs"
            style={{
              backgroundColor: "var(--bg-surface)",
              color: "var(--text-primary)",
            }}
          >
            <span className="truncate">
              {idx + 1}. {step}
            </span>
            <span className="paper-dot" aria-hidden="true" />
          </div>
        ))}
      </div>

      <p
        className="truncate font-mono text-xs"
        style={{ color: "var(--text-secondary)" }}
      >
        {project.impactOutcome}
      </p>
    </div>
  );
}

export function ProjectsSection() {
  const { config } = usePortfolio();
  const meta = config.sections.projects;
  const { projects, theme } = config;

  const [filter, setFilter] = useState<"all" | "data-bi" | "ai-systems">("all");
  const [expandedRowId, setExpandedRowId] = useState<string | null>(
    projects[0]?.id ?? null
  );
  const [activeCase, setActiveCase] = useState<CaseStudyProject | null>(null);

  useEffect(() => {
    if (!activeCase) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCase(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeCase]);

  if (!meta.visible) return null;

  const biCount = projects.filter((p) => p.category === "data-bi").length;
  const aiCount = projects.filter((p) => p.category === "ai-systems").length;

  const filtered =
    filter === "all"
      ? projects
      : projects.filter((p) => p.category === filter);

  const visualProjects =
    filter === "all"
      ? filtered.filter((p) => p.featured || Boolean(p.imageUrl)).slice(0, 4)
      : filtered;

  return (
    <section id="projects" className="px-4 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow={meta.eyebrow}
            heading={meta.heading}
            highlight={meta.highlight}
            subtitle={meta.subtitle}
            editTab="projects"
          />

          {/* Live Filter Chips (adapted from uberdesigner/live-filter-shipments-table) */}
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="mb-10 inline-flex flex-wrap gap-2 self-start"
          >
            {(
              [
                { id: "all", label: `All work (${projects.length})` },
                { id: "data-bi", label: `Data & BI (${biCount})` },
                { id: "ai-systems", label: `Software & AI (${aiCount})` },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(tab.id);
                    const nextFirst =
                      tab.id === "all"
                        ? projects[0]?.id
                        : projects.find((p) => p.category === tab.id)?.id;
                    setExpandedRowId(nextFirst ?? null);
                  }}
                  className="tactile-btn rounded-xl px-4 py-2 text-xs font-medium"
                  style={{
                    backgroundColor: active
                      ? "var(--text-primary)"
                      : "var(--bg-surface)",
                    color: active
                      ? "var(--bg-surface)"
                      : "var(--text-primary)",
                    boxShadow: active
                      ? "none"
                      : "0 0 0 1px rgba(20, 20, 22, 0.06)",
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual Showcase Cards */}
        <Reveal
          disabled={!theme.animations.scrollReveals}
          className="grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          {visualProjects.map((project) => (
            <article
              key={project.id}
              className="paper-tile flex h-full flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className="paper-label">
                    <i className="paper-dot" aria-hidden="true" />
                    {project.category === "data-bi"
                      ? "Data & BI"
                      : "Software & AI"}
                  </span>
                  <span
                    className="font-mono text-xs tabular-nums"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {project.badge}
                  </span>
                </div>

                <h3
                  className="display-title mt-3 text-xl font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  {project.title}
                </h3>

                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {project.summary}
                </p>

                <div className="mt-5">
                  <DashboardVisual project={project} />
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md px-2.5 py-1 font-mono text-xs"
                      style={{
                        backgroundColor: "var(--bg-elevated)",
                        color: "var(--text-primary)",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  {project.codeUrl && (
                    <a
                      href={project.codeUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${project.title} source on GitHub`}
                      className="tactile-btn paper-well inline-flex h-8 w-8 items-center justify-center rounded-lg hover:opacity-80"
                      style={{ color: "var(--text-primary)" }}
                    >
                      <Github className="h-4 w-4" strokeWidth={1.5} />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveCase(project)}
                    className="tactile-btn paper-well inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-medium hover:opacity-85"
                    style={{ color: "var(--text-primary)" }}
                  >
                    <Expand className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>Details</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </Reveal>

        {/* Interactive Live Filter Ledger (inspired by live-filter-shipments-table) */}
        <div className="paper-tile mt-6 p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Layers
                className="h-4 w-4"
                strokeWidth={1.5}
                style={{ color: "var(--text-secondary)" }}
              />
              <h3
                className="text-base font-medium"
                style={{ color: "var(--text-primary)" }}
              >
                Complete project index
              </h3>
            </div>
            <span
              className="font-mono text-xs tabular-nums"
              style={{ color: "var(--text-secondary)" }}
            >
              {filtered.length} of {projects.length} shown · click a row to
              inspect
            </span>
          </div>

          <div className="space-y-2">
            {filtered.map((project) => {
              const isOpen = expandedRowId === project.id;
              return (
                <div
                  key={project.id}
                  className="overflow-hidden rounded-xl transition-colors"
                  style={{
                    backgroundColor: isOpen
                      ? "var(--bg-elevated)"
                      : "transparent",
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setExpandedRowId(isOpen ? null : project.id)
                    }
                    className="flex w-full items-center justify-between gap-4 rounded-xl px-4 py-3 text-left transition-colors hover:bg-black/[0.03]"
                  >
                    <div className="grid min-w-0 flex-1 grid-cols-1 items-center gap-2 sm:grid-cols-12 sm:gap-4">
                      <span
                        className="truncate text-sm font-medium sm:col-span-5"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {project.title}
                      </span>
                      <span
                        className="font-mono text-xs sm:col-span-3"
                        style={{ color: "var(--accent)" }}
                      >
                        {project.category === "data-bi"
                          ? "Data & BI"
                          : "Software & AI"}
                      </span>
                      <span
                        className="truncate font-mono text-xs sm:col-span-4"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {project.techStack.slice(0, 3).join(" · ")}
                      </span>
                    </div>

                    <span
                      className="shrink-0"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4" strokeWidth={1.5} />
                      ) : (
                        <ChevronDown className="h-4 w-4" strokeWidth={1.5} />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 pt-1">
                      <div
                        className="rounded-xl p-4"
                        style={{ backgroundColor: "var(--bg-surface)" }}
                      >
                        <p
                          className="text-sm leading-relaxed"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {project.impactOutcome}
                        </p>
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap gap-1.5">
                            {project.techStack.map((t) => (
                              <span
                                key={t}
                                className="rounded-md px-2 py-0.5 font-mono text-xs"
                                style={{
                                  backgroundColor: "var(--bg-elevated)",
                                  color: "var(--text-secondary)",
                                }}
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => setActiveCase(project)}
                              className="text-xs font-medium hover:underline"
                              style={{ color: "var(--accent)" }}
                            >
                              Open case study
                            </button>
                            {project.codeUrl && (
                              <a
                                href={project.codeUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-medium hover:underline"
                                style={{ color: "var(--text-primary)" }}
                              >
                                <span>GitHub</span>
                                <ArrowUpRight
                                  className="h-3.5 w-3.5"
                                  strokeWidth={1.5}
                                />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Case Study Modal */}
      {activeCase && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setActiveCase(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeCase.title}
            className="paper-tile max-h-[88vh] w-full max-w-3xl overflow-y-auto p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="paper-label">
                  <i className="paper-dot" aria-hidden="true" />
                  {activeCase.badge}
                </span>
                <h3
                  className="display-title mt-2 text-2xl font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  {activeCase.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveCase(null)}
                aria-label="Close project details"
                className="tactile-btn paper-well inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                style={{ color: "var(--text-primary)" }}
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="mt-5">
              <DashboardVisual project={activeCase} />
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <p
                  className="font-mono text-xs font-medium"
                  style={{ color: "var(--accent)" }}
                >
                  Problem statement
                </p>
                <p
                  className="mt-1.5 text-sm leading-relaxed"
                  style={{ color: "var(--text-primary)" }}
                >
                  {activeCase.problemStatement}
                </p>
              </div>

              <div>
                <p
                  className="font-mono text-xs font-medium"
                  style={{ color: "var(--accent)" }}
                >
                  Architecture &amp; execution
                </p>
                <ul className="mt-2 space-y-2">
                  {activeCase.architectureNotes.map((note) => (
                    <li
                      key={note}
                      className="flex items-start gap-2.5 text-sm leading-relaxed"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: "var(--accent)" }}
                      />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="paper-well p-4">
                <p
                  className="font-mono text-xs font-medium"
                  style={{ color: "var(--accent)" }}
                >
                  Verified outcome
                </p>
                <p
                  className="mt-1 text-sm leading-relaxed"
                  style={{ color: "var(--text-primary)" }}
                >
                  {activeCase.impactOutcome}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex flex-wrap gap-1.5">
                  {activeCase.techStack.map((t) => (
                    <span
                      key={t}
                      className="rounded-md px-2.5 py-1 font-mono text-xs"
                      style={{
                        backgroundColor: "var(--bg-elevated)",
                        color: "var(--text-primary)",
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
                    className="tactile-btn accent-cta inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium"
                  >
                    <Github className="h-4 w-4" strokeWidth={1.5} />
                    <span>View repository</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
