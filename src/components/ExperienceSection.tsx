import { useEffect, useState } from "react";
import {
  Award,
  Bot,
  Briefcase,
  FileSpreadsheet,
  Filter,
  Globe,
  X,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { usePortfolio } from "@/context/PortfolioContext";

const PILLAR_ICONS = [Globe, Filter, FileSpreadsheet, Bot];

export function ExperienceSection() {
  const { config } = usePortfolio();
  const meta = config.sections.experience;
  const { experience, theme } = config;
  const [certPreview, setCertPreview] = useState<{
    src: string;
    title: string;
  } | null>(null);

  useEffect(() => {
    if (!certPreview) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCertPreview(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [certPreview]);

  if (!meta.visible || experience.length === 0) return null;

  const featured = experience.find((e) => e.pillars && e.pillars.length > 0);
  const supporting = experience.filter((e) => e.id !== featured?.id);

  return (
    <section id="experience" className="px-4 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={meta.eyebrow}
          heading={meta.heading}
          highlight={meta.highlight}
          subtitle={meta.subtitle}
          editTab="experience"
        />

        {/* Featured Internship Tile */}
        {featured && (
          <Reveal disabled={!theme.animations.scrollReveals} className="mb-6">
            <div className="paper-tile p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="space-y-2">
                  <span className="paper-label">
                    <i className="paper-dot" aria-hidden="true" />
                    {featured.badge}
                  </span>
                  <h3
                    className="display-title text-2xl font-medium sm:text-3xl"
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

                <span
                  className="shrink-0 font-mono text-xs"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {featured.location}
                </span>
              </div>

              {/* Discovery Funnel Strip */}
              {featured.architectureFlow.length > 0 && (
                <div className="paper-well mt-6 grid grid-cols-1 gap-3 p-4 sm:grid-cols-4">
                  {featured.architectureFlow.map((node, i) => (
                    <div
                      key={node}
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5"
                      style={{ backgroundColor: "var(--bg-surface)" }}
                    >
                      <span
                        className="font-mono text-xs"
                        style={{ color: "var(--accent)" }}
                      >
                        0{i + 1}
                      </span>
                      <span
                        className="text-xs font-medium"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {node}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* 4 Pillars Grid */}
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                {featured.pillars.map((pillar, idx) => {
                  const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                  return (
                    <div
                      key={pillar.id}
                      className="paper-well flex h-full flex-col justify-between p-5"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5">
                            <Icon
                              className="h-4 w-4 shrink-0"
                              strokeWidth={1.5}
                              style={{ color: "var(--text-secondary)" }}
                            />
                            <h4
                              className="text-base font-medium"
                              style={{ color: "var(--text-primary)" }}
                            >
                              {pillar.title}
                            </h4>
                          </div>
                          <span
                            className="font-mono text-xs tabular-nums"
                            style={{ color: "var(--accent)" }}
                          >
                            {pillar.metricBadge}
                          </span>
                        </div>

                        <p
                          className="mt-2.5 text-sm leading-relaxed"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {pillar.description}
                        </p>
                      </div>

                      <div className="mt-4">
                        <span
                          className="font-mono text-xs"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {pillar.tag}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        )}

        {/* Supporting Internships & Training */}
        {supporting.length > 0 && (
          <Reveal
            disabled={!theme.animations.scrollReveals}
            className="grid grid-cols-1 gap-5 md:grid-cols-2"
          >
            {supporting.map((item) => (
              <div
                key={item.id}
                className="paper-tile flex h-full flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="paper-well flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        <Briefcase className="h-4 w-4" strokeWidth={1.5} />
                      </div>
                      <div>
                        <h3
                          className="text-base font-medium"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {item.organization}
                        </h3>
                        <p
                          className="text-xs"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {item.role}
                        </p>
                      </div>
                    </div>

                    <span
                      className="font-mono text-xs"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {item.period}
                    </span>
                  </div>

                  <p
                    className="mt-4 text-sm leading-relaxed"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {item.summary}
                  </p>

                  {item.highlights.length > 0 && (
                    <ul className="mt-4 space-y-2">
                      {item.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm leading-relaxed"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: "var(--accent)" }}
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {item.certificateImageUrl && (
                  <div className="mt-6">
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
                      className="tactile-btn paper-well inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium hover:opacity-85"
                      style={{ color: "var(--text-primary)" }}
                    >
                      <Award
                        className="h-4 w-4"
                        strokeWidth={1.5}
                        style={{ color: "var(--accent)" }}
                      />
                      <span>View certificate</span>
                    </button>
                  </div>
                )}
              </div>
            ))}
          </Reveal>
        )}
      </div>

      {/* Certificate Lightbox */}
      {certPreview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setCertPreview(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={certPreview.title}
            className="paper-tile relative w-full max-w-3xl overflow-hidden p-5 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <span className="paper-label">
                  <i className="paper-dot" aria-hidden="true" />
                  Verified credential
                </span>
                <h4
                  className="mt-1 text-base font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  {certPreview.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setCertPreview(null)}
                aria-label="Close certificate preview"
                className="tactile-btn paper-well inline-flex h-8 w-8 items-center justify-center rounded-lg"
                style={{ color: "var(--text-primary)" }}
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
            <img
              src={certPreview.src}
              alt={certPreview.title}
              className="max-h-[75vh] w-full rounded-xl object-contain"
              style={{ backgroundColor: "var(--bg-elevated)" }}
            />
          </div>
        </div>
      )}
    </section>
  );
}
