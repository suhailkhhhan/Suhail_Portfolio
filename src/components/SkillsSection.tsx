import { useEffect, useState } from "react";
import { Award, GraduationCap, X } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { usePortfolio } from "@/context/PortfolioContext";

export function SkillsSection() {
  const { config } = usePortfolio();
  const meta = config.sections.skills;
  const { skillGroups, education, certifications, theme } = config;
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

  if (!meta.visible) return null;

  return (
    <section id="skills" className="px-4 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={meta.eyebrow}
          heading={meta.heading}
          highlight={meta.highlight}
          subtitle={meta.subtitle}
          editTab="skills"
        />

        {/* 2x2 Technical Skills Grid */}
        <Reveal
          disabled={!theme.animations.scrollReveals}
          className="grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          {skillGroups.map((group) => (
            <div key={group.id} className="paper-tile h-full w-full p-6">
              <div className="flex items-baseline justify-between gap-4">
                <span className="paper-label">
                  <i className="paper-dot" aria-hidden="true" />
                  {group.title}
                </span>
                <span
                  className="font-mono text-xs"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {group.caption}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg px-3 py-1.5 font-mono text-xs"
                    style={{
                      backgroundColor: "var(--bg-elevated)",
                      color: "var(--text-primary)",
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </Reveal>

        {/* Education & Certifications */}
        {(education?.length || certifications?.length) && (
          <Reveal
            disabled={!theme.animations.scrollReveals}
            className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12"
          >
            {education && education.length > 0 && (
              <div className="paper-tile flex flex-col justify-between p-6 lg:col-span-5">
                <div>
                  <span className="paper-label">
                    <i className="paper-dot" aria-hidden="true" />
                    Education
                  </span>

                  {education.map((edu) => (
                    <div key={edu.id} className="mt-4">
                      <div className="flex items-center gap-2.5">
                        <GraduationCap
                          className="h-4 w-4 shrink-0"
                          strokeWidth={1.5}
                          style={{ color: "var(--text-secondary)" }}
                        />
                        <h3
                          className="text-base font-medium"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {edu.degree}
                        </h3>
                      </div>
                      <p
                        className="mt-2 text-sm leading-relaxed"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {edu.institution}
                      </p>
                      <div className="mt-5 flex items-baseline justify-between gap-4">
                        <span
                          className="display-figure text-3xl"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {edu.score}
                        </span>
                        <span
                          className="font-mono text-xs"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {edu.period}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {certifications && certifications.length > 0 && (
              <div className="paper-tile p-6 lg:col-span-7">
                <span className="paper-label">
                  <i className="paper-dot" aria-hidden="true" />
                  Certifications
                </span>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {certifications.map((cert) => (
                    <div
                      key={cert.id}
                      className="paper-well flex flex-col justify-between p-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h4
                          className="text-sm font-medium"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {cert.title}
                        </h4>
                        <span
                          className="shrink-0 font-mono text-xs tabular-nums"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {cert.year}
                        </span>
                      </div>
                      <div className="mt-3 flex items-center justify-between gap-2">
                        <span
                          className="text-xs"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {cert.issuer}
                        </span>
                        {cert.imageUrl && (
                          <button
                            type="button"
                            onClick={() =>
                              setCertPreview({
                                src: cert.imageUrl!,
                                title: cert.title,
                              })
                            }
                            className="inline-flex items-center gap-1 text-xs font-medium hover:underline"
                            style={{ color: "var(--accent)" }}
                          >
                            <Award className="h-3.5 w-3.5" strokeWidth={1.5} />
                            <span>View</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Reveal>
        )}
      </div>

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
              <h4
                className="text-base font-medium"
                style={{ color: "var(--text-primary)" }}
              >
                {certPreview.title}
              </h4>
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
