import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Expand,
  Github,
  Layers,
  X,
} from "lucide-react";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import { SectionHeading } from "@/components/SectionHeading";
import { usePortfolio } from "@/context/PortfolioContext";
import type { CaseStudyProject } from "@/types/portfolio";

export function ProjectsSection() {
  const { config } = usePortfolio();
  const { sections, projects, theme } = config;
  const analyticsMeta = sections.projects;
  const engineeringMeta = sections.engineering;

  const [filter, setFilter] = useState<"all" | "analytics" | "engineering">(
    "all"
  );
  const [activeImage, setActiveImage] = useState<{
    src: string;
    title: string;
    subtitle: string;
  } | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveImage(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!analyticsMeta.visible && !engineeringMeta.visible) return null;

  const analyticsProjects = projects.filter((p) => p.category === "analytics");
  const engineeringProjects = projects.filter(
    (p) => p.category === "engineering"
  );

  const visibleAnalytics =
    filter === "engineering" || !analyticsMeta.visible ? [] : analyticsProjects;
  const visibleEngineering =
    filter === "analytics" || !engineeringMeta.visible
      ? []
      : engineeringProjects;

  const renderCard = (project: CaseStudyProject, isAnalytics: boolean) => {
    const content = (
      <div className="flex h-full flex-col justify-between gap-6">
        <div>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-2">
              <span
                className="mono-label inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[10px]"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor:
                    "color-mix(in srgb, var(--accent) 10%, var(--bg-page))",
                  color: "var(--accent)",
                }}
              >
                {project.badge}
              </span>
              <h3
                className="display-heading text-xl font-semibold sm:text-2xl"
                style={{ color: "var(--text-primary)" }}
              >
                {project.title}
              </h3>
            </div>

            <div className="flex items-center gap-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="tactile-btn inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-medium"
                  style={{
                    borderColor: "var(--border-strong)",
                    backgroundColor: "var(--bg-page)",
                    color: "var(--text-primary)",
                  }}
                >
                  <span>Live</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.codeUrl && (
                <a
                  href={project.codeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="tactile-btn inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium"
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "#06100c",
                  }}
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>View Code</span>
                </a>
              )}
            </div>
          </div>

          <p
            className="mt-3 text-sm leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            {project.summary}
          </p>

          {/* Tech pills */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border px-2.5 py-1 font-mono text-[11px]"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor:
                    "color-mix(in srgb, var(--bg-page) 70%, transparent)",
                  color: "var(--text-secondary)",
                }}
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Structured Case Study Grid */}
          {isAnalytics ? (
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-6">
                <div>
                  <h4
                    className="mono-label mb-1.5 text-[11px]"
                    style={{ color: "var(--accent)" }}
                  >
                    Business Question
                  </h4>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {project.businessQuestion}
                  </p>
                </div>

                <div>
                  <h4
                    className="mono-label mb-2 text-[11px]"
                    style={{ color: "var(--accent)" }}
                  >
                    Approach
                  </h4>
                  <ul
                    className="space-y-2 text-sm"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {project.approach.map((item, idx) => (
                      <li key={idx} className="flex gap-2.5">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: "var(--accent)" }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-5 lg:col-span-6">
                <div
                  className="rounded-2xl border p-4"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor:
                      "color-mix(in srgb, var(--bg-page) 65%, transparent)",
                  }}
                >
                  <h4
                    className="mono-label mb-1.5 text-[11px]"
                    style={{ color: "var(--accent)" }}
                  >
                    Key Finding
                  </h4>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {project.keyFinding}
                  </p>
                </div>

                <div
                  className="rounded-2xl border p-4"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor:
                      "color-mix(in srgb, var(--bg-page) 65%, transparent)",
                  }}
                >
                  <h4
                    className="mono-label mb-1.5 text-[11px]"
                    style={{ color: "var(--accent-secondary)" }}
                  >
                    Recommendation
                  </h4>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {project.recommendation}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-5 space-y-2">
              {project.approach.slice(0, 2).map((step, i) => (
                <p
                  key={i}
                  className="flex items-start gap-2 text-xs leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <span
                    className="mt-1.5 h-1 w-1 shrink-0 rounded-full"
                    style={{ backgroundColor: "var(--accent)" }}
                  />
                  <span>{step}</span>
                </p>
              ))}
            </div>
          )}
        </div>

        {/* Dashboard preview */}
        {project.imageUrl && (
          <button
            type="button"
            onClick={() =>
              setActiveImage({
                src: project.imageUrl,
                title: project.title,
                subtitle: project.badge,
              })
            }
            className="group relative mt-2 w-full overflow-hidden border text-left transition-all"
            style={{
              borderRadius: "calc(var(--card-radius) - 6px)",
              borderColor: "var(--border-subtle)",
              backgroundColor: "var(--bg-page)",
            }}
          >
            <img
              src={project.imageUrl}
              alt={`${project.title} Dashboard`}
              loading="lazy"
              className="max-h-[420px] w-full object-contain transition-transform duration-500 group-hover:scale-[1.015]"
            />
            <span className="apple-glass-bar absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium opacity-90 transition-opacity group-hover:opacity-100">
              <Expand className="h-3.5 w-3.5" />
              <span>Inspect Dashboard</span>
            </span>
          </button>
        )}
      </div>
    );

    if (theme.animations.spotlightCards) {
      return (
        <SpotlightCard
          key={project.id}
          theme={theme.mode}
          spotlightColor={theme.accent}
          intensity={0.14}
          borderGlow={0.5}
          className="graphite-panel p-6 sm:p-8"
          style={{
            borderRadius: "var(--card-radius)",
            backgroundColor: "var(--bg-surface)",
          }}
        >
          {content}
        </SpotlightCard>
      );
    }

    return (
      <div key={project.id} className="graphite-panel p-6 sm:p-8">
        <div className="graphite-liner" />
        {content}
      </div>
    );
  };

  return (
    <section id="projects" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            heading={analyticsMeta.heading}
            highlight={analyticsMeta.highlight}
            subtitle={analyticsMeta.subtitle}
          />

          {/* Interactive category filter */}
          <div
            className="mb-12 inline-flex self-start rounded-2xl border p-1"
            style={{
              borderColor: "var(--border-subtle)",
              backgroundColor: "var(--bg-surface)",
            }}
          >
            {(
              [
                { id: "all", label: "All Work" },
                { id: "analytics", label: "Analytics" },
                { id: "engineering", label: "Engineering" },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className="relative rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors"
                  style={{
                    color: active
                      ? "var(--text-primary)"
                      : "var(--text-secondary)",
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: "spring", bounce: 0, duration: 0.3 }}
                      className="absolute inset-0 -z-10 rounded-xl border"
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

        {/* Analytics Case Studies */}
        {visibleAnalytics.length > 0 && (
          <div className="grid grid-cols-1 gap-8">
            {visibleAnalytics.map((project) => renderCard(project, true))}
          </div>
        )}

        {/* Backend Engineering Sub-Section */}
        {visibleEngineering.length > 0 && (
          <div id="engineering" className={visibleAnalytics.length ? "mt-20" : ""}>
            <div className="mb-8 flex items-center gap-3">
              <div
                className="flex h-9 w-9 items-center justify-center rounded-xl border"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-surface)",
                  color: "var(--accent)",
                }}
              >
                <Layers className="h-4 w-4" />
              </div>
              <div>
                <h3
                  className="text-xl font-semibold"
                  style={{ color: "var(--text-primary)" }}
                >
                  {engineeringMeta.heading}{" "}
                  <span style={{ color: "var(--accent)" }}>
                    {engineeringMeta.highlight}
                  </span>
                </h3>
                <p
                  className="text-xs sm:text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {engineeringMeta.subtitle}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {visibleEngineering.map((project) => renderCard(project, false))}
            </div>
          </div>
        )}
      </div>

      {/* Dashboard Lightbox Modal */}
      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={activeImage.title}
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ type: "spring", bounce: 0, duration: 0.34 }}
              onClick={(e) => e.stopPropagation()}
              className="graphite-panel relative w-full max-w-5xl overflow-hidden p-4 sm:p-6"
            >
              <div className="graphite-liner" />
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <p className="mono-label text-[11px]">
                    {activeImage.subtitle}
                  </p>
                  <h4
                    className="text-lg font-semibold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {activeImage.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveImage(null)}
                  aria-label="Close dashboard preview"
                  className="tactile-btn inline-flex h-9 w-9 items-center justify-center rounded-xl border"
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
                src={activeImage.src}
                alt={activeImage.title}
                className="max-h-[75vh] w-full rounded-xl object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
