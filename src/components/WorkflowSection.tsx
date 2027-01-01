import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { usePortfolio } from "@/context/PortfolioContext";

export function WorkflowSection() {
  const { config } = usePortfolio();
  const meta = config.sections.workflow;
  const steps = config.workflow;
  const [selectedIdx, setSelectedIdx] = useState(0);

  if (!meta.visible || steps.length === 0) return null;

  const active = steps[Math.min(selectedIdx, steps.length - 1)];

  return (
    <section id="workflow" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          heading={meta.heading}
          highlight={meta.highlight}
          subtitle={meta.subtitle}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive step selector list */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
            {steps.map((step, index) => {
              const isSelected = index === selectedIdx;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setSelectedIdx(index)}
                  className="graphite-panel tactile-btn relative p-5 text-left transition-colors"
                  style={{
                    borderColor: isSelected
                      ? "color-mix(in srgb, var(--accent) 50%, transparent)"
                      : "var(--border-subtle)",
                  }}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="workflow-active-outline"
                      transition={{ type: "spring", bounce: 0, duration: 0.35 }}
                      className="pointer-events-none absolute inset-0 rounded-[inherit] border-2"
                      style={{ borderColor: "var(--accent)" }}
                    />
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="font-mono text-xs font-semibold"
                      style={{
                        color: isSelected
                          ? "var(--accent)"
                          : "var(--text-secondary)",
                      }}
                    >
                      STEP {step.stepNumber}
                    </span>
                    <span className="mono-label text-[10px]">
                      {step.toolTag}
                    </span>
                  </div>
                  <h3
                    className="mt-2.5 text-base font-semibold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="mt-1.5 line-clamp-2 text-xs leading-relaxed"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {step.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Stage Inspector Panel */}
          <div className="lg:col-span-5">
            <div className="graphite-panel sticky top-28 p-7 sm:p-8">
              <div className="graphite-liner" />
              <div className="flex items-center justify-between">
                <span
                  className="rounded-lg px-2.5 py-1 font-mono text-xs font-medium"
                  style={{
                    backgroundColor:
                      "color-mix(in srgb, var(--accent) 16%, transparent)",
                    color: "var(--accent)",
                  }}
                >
                  Stage {active.stepNumber} of 0{steps.length}
                </span>
                <span className="mono-label text-[11px]">{active.toolTag}</span>
              </div>

              <h3
                className="display-heading mt-5 text-2xl font-semibold"
                style={{ color: "var(--text-primary)" }}
              >
                {active.title}
              </h3>

              <p
                className="mt-3 text-sm leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {active.summary}
              </p>

              <div
                className="mt-6 rounded-2xl border p-4"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-page)",
                }}
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0"
                    style={{ color: "var(--accent)" }}
                  />
                  <span className="mono-label text-[11px]">
                    Key Deliverable
                  </span>
                </div>
                <p
                  className="mt-1.5 text-sm font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  {active.deliverable}
                </p>
              </div>

              {/* Pipeline mini progress rail */}
              <div className="mt-7 flex items-center gap-1.5">
                {steps.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Jump to ${s.title}`}
                    onClick={() => setSelectedIdx(idx)}
                    className="h-1.5 flex-1 rounded-full transition-all"
                    style={{
                      backgroundColor:
                        idx <= selectedIdx
                          ? "var(--accent)"
                          : "var(--border-subtle)",
                    }}
                  />
                ))}
              </div>

              {selectedIdx < steps.length - 1 && (
                <button
                  type="button"
                  onClick={() => setSelectedIdx((i) => (i + 1) % steps.length)}
                  className="tactile-btn mt-5 inline-flex items-center gap-1.5 text-xs font-medium"
                  style={{ color: "var(--accent)" }}
                >
                  <span>Next stage</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
