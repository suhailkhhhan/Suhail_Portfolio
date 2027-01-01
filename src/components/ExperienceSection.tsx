import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Award,
  Bot,
  Briefcase,
  Globe,
  LineChart,
  Smartphone,
  X,
} from "lucide-react";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import { SectionHeading } from "@/components/SectionHeading";
import { usePortfolio } from "@/context/PortfolioContext";

const PILLAR_ICONS = [Globe, Smartphone, Bot, LineChart];

const APPLE_SPRING = {
  type: "spring" as const,
  stiffness: 380,
  damping: 32,
  mass: 0.8,
};

export function ExperienceSection() {
  const { config } = usePortfolio();
  const meta = config.sections.experience;
  const { experience, theme } = config;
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

  if (!meta.visible || experience.length === 0) return null;

  const featured = experience.find((e) => e.pillars && e.pillars.length > 0);
  const supporting = experience.filter((e) => e.id !== featured?.id);

  return (
    <section id="experience" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={meta.eyebrow}
          heading={meta.heading}
          highlight={meta.highlight}
          subtitle={meta.subtitle}
        />

        {/* Featured Getroombookings Interactive Bento Showcase */}
        {featured && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={APPLE_SPRING}
            className="precision-card mb-8 p-6 sm:p-8"
          >
            <div className="flex flex-col justify-between gap-4 border-b pb-6 sm:flex-row sm:items-start" style={{ borderColor: "var(--border-subtle)" }}>
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className="rounded-md px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-white"
                    style={{ backgroundColor: "var(--accent)" }}
                  >
                    {featured.badge}
                  </span>
                  <span className="mono-tag text-[11px]">
                    {featured.period} · {featured.location}
                  </span>
                </div>
                <h3
                  className="display-title text-2xl font-semibold sm:text-3xl"
                  style={{ color: "var(--text-primary)" }}
                >
                  {featured.organization}{" "}
                  <span
                    className="font-normal"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    — {featured.role}
                  </span>
                </h3>
                <p
                  className="max-w-3xl text-sm leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {featured.summary}
                </p>
              </div>
            </div>

            {/* Interactive Scraper -> Phone Control -> Dashboard Pipeline Strip */}
            {featured.architectureFlow.length > 0 && (
              <div
                className="mt-6 flex flex-wrap items-center gap-2 rounded-xl border p-3.5"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-page)",
                }}
              >
                <span
                  className="mr-2 font-mono text-[10px] uppercase tracking-wider"
                  style={{ color: "var(--accent)" }}
                >
                  Pipeline Flow:
                </span>
                {featured.architectureFlow.map((node, i) => (
                  <div key={node} className="flex items-center gap-2">
                    <span
                      className="rounded-lg border px-2.5 py-1 font-mono text-[11px]"
                      style={{
                        borderColor: "var(--border-subtle)",
                        backgroundColor: "var(--bg-elevated)",
                        color: "var(--text-primary)",
                      }}
                    >
                      {node}
                    </span>
                    {i < featured.architectureFlow.length - 1 && (
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0"
                        style={{ color: "var(--accent)" }}
                      />
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* 4 Pillars Bento Grid */}
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              {featured.pillars.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                const body = (
                  <div className="flex h-full flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div
                          className="flex h-9 w-9 items-center justify-center rounded-xl border"
                          style={{
                            borderColor: "var(--border-subtle)",
                            backgroundColor: "var(--bg-page)",
                            color: "var(--accent)",
                          }}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <span
                          className="rounded-md border px-2 py-0.5 font-mono text-[10px]"
                          style={{
                            borderColor: "var(--border-subtle)",
                            color: "var(--text-secondary)",
                          }}
                        >
                          {pillar.metricBadge}
                        </span>
                      </div>
                      <p
                        className="mono-tag mt-4 text-[10px]"
                        style={{ color: "var(--accent)" }}
                      >
                        {pillar.tag}
                      </p>
                      <h4
                        className="mt-1 text-base font-semibold"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {pillar.title}
                      </h4>
                      <p
                        className="mt-2 text-xs leading-relaxed sm:text-sm"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );

                return theme.animations.spotlightCards ? (
                  <SpotlightCard
                    key={pillar.id}
                    theme={theme.mode}
                    spotlightColor={theme.accent}
                    intensity={0.12}
                    borderGlow={0.45}
                    className="precision-card p-5"
                    style={{
                      borderRadius: "calc(var(--card-radius) - 2px)",
                      backgroundColor: "var(--bg-elevated)",
                    }}
                  >
                    {body}
                  </SpotlightCard>
                ) : (
                  <div
                    key={pillar.id}
                    className="precision-card p-5"
                    style={{ backgroundColor: "var(--bg-elevated)" }}
                  >
                    {body}
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Supporting Internships & Certifications */}
        {supporting.length > 0 && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {supporting.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={APPLE_SPRING}
                className="precision-card flex flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border"
                        style={{
                          borderColor: "var(--border-subtle)",
                          backgroundColor: "var(--bg-page)",
                          color: "var(--accent)",
                        }}
                      >
                        <Briefcase className="h-4 w-4" />
                      </div>
                      <div>
                        <h3
                          className="text-base font-semibold"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {item.role}
                        </h3>
                        <p
                          className="text-xs font-medium"
                          style={{ color: "var(--accent)" }}
                        >
                          {item.organization}
                        </p>
                      </div>
                    </div>
                    <span className="mono-tag text-[11px]">{item.period}</span>
                  </div>

                  <ul
                    className="mt-4 space-y-2 text-xs leading-relaxed sm:text-sm"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {item.highlights.map((bullet, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: "var(--accent)" }}
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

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
                    className="tactile-btn mt-5 inline-flex items-center gap-2 self-start rounded-xl border px-3.5 py-2 text-xs font-medium"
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
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Certificate Lightbox */}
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
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={APPLE_SPRING}
              onClick={(e) => e.stopPropagation()}
              className="precision-card w-full max-w-3xl p-4 sm:p-6"
            >
              <div className="mb-4 flex items-center justify-between gap-4">
                <h4
                  className="text-sm font-semibold"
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
