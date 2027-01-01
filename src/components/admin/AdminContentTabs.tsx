import { useState } from "react";
import { Download, Loader2, Plus, RotateCcw, Trash2, Upload } from "lucide-react";
import { DEFAULT_PORTFOLIO_CONFIG } from "@/data/defaultConfig";
import { usePortfolio } from "@/context/PortfolioContext";
import { uploadAssetToGitHub } from "@/lib/githubCms";
import type { SectionKey, SkillItem } from "@/types/portfolio";

export function AdminHeroTab() {
  const { config, updateConfig, githubToken, authMode } = usePortfolio();
  const { hero, site } = config;
  const [uploadingField, setUploadingField] = useState<string | null>(null);

  const handleAssetUpload = async (
    file: File | undefined,
    field: "portraitUrl" | "resumeUrl",
    folder: "uploads" | "resume"
  ) => {
    if (!file) return;
    if (authMode === "github" && githubToken) {
      setUploadingField(field);
      try {
        const url = await uploadAssetToGitHub(file, folder, githubToken);
        updateConfig((prev) => ({
          ...prev,
          hero: { ...prev.hero, [field]: url },
        }));
      } finally {
        setUploadingField(null);
      }
    } else if (field === "portraitUrl") {
      const reader = new FileReader();
      reader.onload = () => {
        updateConfig((prev) => ({
          ...prev,
          hero: { ...prev.hero, portraitUrl: String(reader.result || "") },
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-4 text-xs">
      <div className="grid grid-cols-2 gap-2.5">
        <label className="space-y-1">
          <span className="opacity-70">Browser Tab Title</span>
          <input
            type="text"
            value={site.pageTitle}
            onChange={(e) =>
              updateConfig((p) => ({
                ...p,
                site: { ...p.site, pageTitle: e.target.value },
              }))
            }
            className="w-full rounded-xl border px-3 py-2"
            style={{
              borderColor: "var(--border-subtle)",
              backgroundColor: "var(--bg-page)",
            }}
          />
        </label>
        <label className="space-y-1">
          <span className="opacity-70">Navbar Brand</span>
          <input
            type="text"
            value={site.brandName}
            onChange={(e) =>
              updateConfig((p) => ({
                ...p,
                site: { ...p.site, brandName: e.target.value },
              }))
            }
            className="w-full rounded-xl border px-3 py-2"
            style={{
              borderColor: "var(--border-subtle)",
              backgroundColor: "var(--bg-page)",
            }}
          />
        </label>
      </div>

      <label className="block space-y-1">
        <span className="opacity-70">Availability Pill</span>
        <input
          type="text"
          value={hero.availabilityText}
          onChange={(e) =>
            updateConfig((p) => ({
              ...p,
              hero: { ...p.hero, availabilityText: e.target.value },
            }))
          }
          className="w-full rounded-xl border px-3 py-2"
          style={{
            borderColor: "var(--border-subtle)",
            backgroundColor: "var(--bg-page)",
          }}
        />
      </label>

      <label className="block space-y-1">
        <span className="opacity-70">Main Hero Heading</span>
        <input
          type="text"
          value={hero.name}
          onChange={(e) =>
            updateConfig((p) => ({
              ...p,
              hero: { ...p.hero, name: e.target.value },
            }))
          }
          className="w-full rounded-xl border px-3 py-2"
          style={{
            borderColor: "var(--border-subtle)",
            backgroundColor: "var(--bg-page)",
          }}
        />
      </label>

      <label className="block space-y-1">
        <span className="opacity-70">Role Subtitle</span>
        <input
          type="text"
          value={hero.roleLine}
          onChange={(e) =>
            updateConfig((p) => ({
              ...p,
              hero: { ...p.hero, roleLine: e.target.value },
            }))
          }
          className="w-full rounded-xl border px-3 py-2"
          style={{
            borderColor: "var(--border-subtle)",
            backgroundColor: "var(--bg-page)",
          }}
        />
      </label>

      <label className="block space-y-1">
        <span className="opacity-70">Hero Bio Summary</span>
        <textarea
          rows={3}
          value={hero.summary}
          onChange={(e) =>
            updateConfig((p) => ({
              ...p,
              hero: { ...p.hero, summary: e.target.value },
            }))
          }
          className="w-full rounded-xl border px-3 py-2"
          style={{
            borderColor: "var(--border-subtle)",
            backgroundColor: "var(--bg-page)",
          }}
        />
      </label>

      <div className="space-y-1.5">
        <span className="opacity-70">Portrait Image URL / Upload</span>
        <div className="flex gap-2">
          <input
            type="text"
            value={hero.portraitUrl}
            onChange={(e) =>
              updateConfig((p) => ({
                ...p,
                hero: { ...p.hero, portraitUrl: e.target.value },
              }))
            }
            className="flex-1 rounded-xl border px-3 py-2"
            style={{
              borderColor: "var(--border-subtle)",
              backgroundColor: "var(--bg-page)",
            }}
          />
          <label
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-2 font-medium"
            style={{ borderColor: "var(--border-strong)" }}
          >
            {uploadingField === "portraitUrl" ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Upload className="h-3.5 w-3.5" />
            )}
            <span>Upload</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) =>
                handleAssetUpload(e.target.files?.[0], "portraitUrl", "uploads")
              }
            />
          </label>
        </div>
      </div>

      <div className="space-y-1.5">
        <span className="opacity-70">Resume PDF URL / Upload</span>
        <div className="flex gap-2">
          <input
            type="text"
            value={hero.resumeUrl}
            onChange={(e) =>
              updateConfig((p) => ({
                ...p,
                hero: { ...p.hero, resumeUrl: e.target.value },
              }))
            }
            className="flex-1 rounded-xl border px-3 py-2"
            style={{
              borderColor: "var(--border-subtle)",
              backgroundColor: "var(--bg-page)",
            }}
          />
          <label
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-2 font-medium"
            style={{ borderColor: "var(--border-strong)" }}
          >
            {uploadingField === "resumeUrl" ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Upload className="h-3.5 w-3.5" />
            )}
            <span>PDF</span>
            <input
              type="file"
              accept=".pdf"
              className="hidden"
              onChange={(e) =>
                handleAssetUpload(e.target.files?.[0], "resumeUrl", "resume")
              }
            />
          </label>
        </div>
      </div>

      {/* Hero Stats */}
      <div className="space-y-2.5 border-t pt-4" style={{ borderColor: "var(--border-subtle)" }}>
        <div className="flex items-center justify-between">
          <span className="mono-label text-[11px]">Hero KPI Metrics</span>
          <button
            type="button"
            onClick={() =>
              updateConfig((p) => ({
                ...p,
                hero: {
                  ...p.hero,
                  stats: [
                    ...p.hero.stats,
                    {
                      id: `stat-${Date.now()}`,
                      value: 100,
                      suffix: "%",
                      label: "New KPI metric",
                      detail: "Metric context",
                    },
                  ],
                },
              }))
            }
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium"
            style={{ backgroundColor: "var(--accent)", color: "#06100c" }}
          >
            <Plus className="h-3 w-3" /> Add Stat
          </button>
        </div>

        {hero.stats.map((st) => (
          <div
            key={st.id}
            className="grid grid-cols-12 gap-2 rounded-xl border p-2.5"
            style={{
              borderColor: "var(--border-subtle)",
              backgroundColor: "var(--bg-page)",
            }}
          >
            <input
              type="number"
              value={st.value}
              onChange={(e) =>
                updateConfig((p) => ({
                  ...p,
                  hero: {
                    ...p.hero,
                    stats: p.hero.stats.map((item) =>
                      item.id === st.id
                        ? { ...item, value: Number(e.target.value) }
                        : item
                    ),
                  },
                }))
              }
              className="col-span-4 rounded-lg border px-2 py-1 font-mono"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-surface)",
              }}
            />
            <input
              type="text"
              value={st.suffix || ""}
              placeholder="Suffix (+)"
              onChange={(e) =>
                updateConfig((p) => ({
                  ...p,
                  hero: {
                    ...p.hero,
                    stats: p.hero.stats.map((item) =>
                      item.id === st.id
                        ? { ...item, suffix: e.target.value }
                        : item
                    ),
                  },
                }))
              }
              className="col-span-3 rounded-lg border px-2 py-1"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-surface)",
              }}
            />
            <input
              type="text"
              value={st.label}
              onChange={(e) =>
                updateConfig((p) => ({
                  ...p,
                  hero: {
                    ...p.hero,
                    stats: p.hero.stats.map((item) =>
                      item.id === st.id ? { ...item, label: e.target.value } : item
                    ),
                  },
                }))
              }
              className="col-span-4 rounded-lg border px-2 py-1"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-surface)",
              }}
            />
            <button
              type="button"
              aria-label="Remove stat"
              onClick={() =>
                updateConfig((p) => ({
                  ...p,
                  hero: {
                    ...p.hero,
                    stats: p.hero.stats.filter((item) => item.id !== st.id),
                  },
                }))
              }
              className="col-span-1 flex items-center justify-center text-red-400"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminSkillsExperienceTab() {
  const { config, updateConfig } = usePortfolio();

  const iconChoices: SkillItem["iconKey"][] = [
    "python",
    "sql",
    "powerbi",
    "excel",
    "mysql",
    "postgresql",
    "java",
    "springboot",
    "html",
    "css",
    "custom",
  ];

  return (
    <div className="space-y-6 text-xs">
      {/* Skills */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="mono-label text-[11px]">Technical Stack</span>
          <button
            type="button"
            onClick={() =>
              updateConfig((p) => ({
                ...p,
                skills: [
                  ...p.skills,
                  {
                    id: `sk-${Date.now()}`,
                    name: "New Skill",
                    category: "Analytics & BI",
                    iconKey: "sql",
                    proficiency: "Core tool",
                  },
                ],
              }))
            }
            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-medium"
            style={{ backgroundColor: "var(--accent)", color: "#06100c" }}
          >
            <Plus className="h-3 w-3" /> Add Skill
          </button>
        </div>

        <div className="space-y-2">
          {config.skills.map((skill) => (
            <div
              key={skill.id}
              className="grid grid-cols-12 items-center gap-2 rounded-xl border p-2.5"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-page)",
              }}
            >
              <input
                type="text"
                value={skill.name}
                onChange={(e) =>
                  updateConfig((p) => ({
                    ...p,
                    skills: p.skills.map((s) =>
                      s.id === skill.id ? { ...s, name: e.target.value } : s
                    ),
                  }))
                }
                className="col-span-4 rounded-lg border px-2 py-1"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-surface)",
                }}
              />
              <select
                value={skill.iconKey}
                onChange={(e) =>
                  updateConfig((p) => ({
                    ...p,
                    skills: p.skills.map((s) =>
                      s.id === skill.id
                        ? {
                            ...s,
                            iconKey: e.target.value as SkillItem["iconKey"],
                          }
                        : s
                    ),
                  }))
                }
                className="col-span-3 rounded-lg border px-2 py-1"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-surface)",
                }}
              >
                {iconChoices.map((k) => (
                  <option key={k} value={k}>
                    {k}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={skill.proficiency}
                onChange={(e) =>
                  updateConfig((p) => ({
                    ...p,
                    skills: p.skills.map((s) =>
                      s.id === skill.id
                        ? { ...s, proficiency: e.target.value }
                        : s
                    ),
                  }))
                }
                className="col-span-4 rounded-lg border px-2 py-1"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-surface)",
                }}
              />
              <button
                type="button"
                aria-label="Delete skill"
                onClick={() =>
                  updateConfig((p) => ({
                    ...p,
                    skills: p.skills.filter((s) => s.id !== skill.id),
                  }))
                }
                className="col-span-1 flex justify-center text-red-400"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="space-y-2.5 border-t pt-5" style={{ borderColor: "var(--border-subtle)" }}>
        <div className="flex items-center justify-between">
          <span className="mono-label text-[11px]">Experience & Credentials</span>
          <button
            type="button"
            onClick={() =>
              updateConfig((p) => ({
                ...p,
                experience: [
                  ...p.experience,
                  {
                    id: `exp-${Date.now()}`,
                    role: "New Role",
                    organization: "Organization",
                    period: "2026",
                    highlights: ["Key achievement or responsibility."],
                  },
                ],
              }))
            }
            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-medium"
            style={{ backgroundColor: "var(--accent)", color: "#06100c" }}
          >
            <Plus className="h-3 w-3" /> Add Role
          </button>
        </div>

        {config.experience.map((exp) => (
          <div
            key={exp.id}
            className="space-y-2 rounded-xl border p-3"
            style={{
              borderColor: "var(--border-subtle)",
              backgroundColor: "var(--bg-page)",
            }}
          >
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={exp.role}
                onChange={(e) =>
                  updateConfig((p) => ({
                    ...p,
                    experience: p.experience.map((item) =>
                      item.id === exp.id ? { ...item, role: e.target.value } : item
                    ),
                  }))
                }
                className="flex-1 rounded-lg border px-2 py-1 font-medium"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-surface)",
                }}
              />
              <input
                type="text"
                value={exp.period}
                onChange={(e) =>
                  updateConfig((p) => ({
                    ...p,
                    experience: p.experience.map((item) =>
                      item.id === exp.id
                        ? { ...item, period: e.target.value }
                        : item
                    ),
                  }))
                }
                className="w-20 rounded-lg border px-2 py-1 font-mono"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-surface)",
                }}
              />
              <button
                type="button"
                aria-label="Delete experience"
                onClick={() =>
                  updateConfig((p) => ({
                    ...p,
                    experience: p.experience.filter((item) => item.id !== exp.id),
                  }))
                }
                className="text-red-400"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
            <input
              type="text"
              value={exp.organization}
              onChange={(e) =>
                updateConfig((p) => ({
                  ...p,
                  experience: p.experience.map((item) =>
                    item.id === exp.id
                      ? { ...item, organization: e.target.value }
                      : item
                  ),
                }))
              }
              className="w-full rounded-lg border px-2 py-1"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-surface)",
              }}
            />
            <textarea
              rows={2}
              value={exp.highlights.join("\n")}
              onChange={(e) =>
                updateConfig((p) => ({
                  ...p,
                  experience: p.experience.map((item) =>
                    item.id === exp.id
                      ? { ...item, highlights: e.target.value.split("\n") }
                      : item
                  ),
                }))
              }
              className="w-full rounded-lg border px-2 py-1"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-surface)",
              }}
            />
          </div>
        ))}
      </section>
    </div>
  );
}

export function AdminSectionsContactTab() {
  const { config, updateConfig, replaceConfig } = usePortfolio();
  const sectionKeys: SectionKey[] = [
    "projects",
    "skills",
    "workflow",
    "experience",
    "engineering",
    "contact",
  ];

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "portfolio-config.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || "{}"));
        replaceConfig(parsed);
      } catch {
        // ignore invalid JSON
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6 text-xs">
      {/* Section Visibility & Headings */}
      <section className="space-y-3">
        <span className="mono-label text-[11px]">
          Sections Visibility & Headings
        </span>
        {sectionKeys.map((key) => {
          const sec = config.sections[key];
          return (
            <div
              key={key}
              className="space-y-2 rounded-xl border p-3"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-page)",
              }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase">{key}</span>
                <label className="flex items-center gap-2">
                  <span className="opacity-70">Visible</span>
                  <input
                    type="checkbox"
                    checked={sec.visible}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        sections: {
                          ...p.sections,
                          [key]: { ...sec, visible: e.target.checked },
                        },
                      }))
                    }
                    className="h-4 w-4 accent-[var(--accent)]"
                  />
                </label>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={sec.heading}
                  onChange={(e) =>
                    updateConfig((p) => ({
                      ...p,
                      sections: {
                        ...p.sections,
                        [key]: { ...sec, heading: e.target.value },
                      },
                    }))
                  }
                  placeholder="Heading"
                  className="rounded-lg border px-2.5 py-1.5"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-surface)",
                  }}
                />
                <input
                  type="text"
                  value={sec.highlight}
                  onChange={(e) =>
                    updateConfig((p) => ({
                      ...p,
                      sections: {
                        ...p.sections,
                        [key]: { ...sec, highlight: e.target.value },
                      },
                    }))
                  }
                  placeholder="Accent word"
                  className="rounded-lg border px-2.5 py-1.5"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-surface)",
                  }}
                />
              </div>
              <input
                type="text"
                value={sec.subtitle}
                onChange={(e) =>
                  updateConfig((p) => ({
                    ...p,
                    sections: {
                      ...p.sections,
                      [key]: { ...sec, subtitle: e.target.value },
                    },
                  }))
                }
                placeholder="Subtitle"
                className="w-full rounded-lg border px-2.5 py-1.5"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-surface)",
                }}
              />
            </div>
          );
        })}
      </section>

      {/* Contact & Footer */}
      <section className="space-y-2.5 border-t pt-5" style={{ borderColor: "var(--border-subtle)" }}>
        <span className="mono-label text-[11px]">Contact & Footer</span>
        {(
          [
            ["email", "Email"],
            ["location", "Location"],
            ["githubUrl", "GitHub URL"],
            ["linkedinUrl", "LinkedIn URL"],
            ["formEndpoint", "FormSubmit Endpoint"],
          ] as const
        ).map(([field, label]) => (
          <label key={field} className="block space-y-1">
            <span className="opacity-70">{label}</span>
            <input
              type="text"
              value={config.contact[field]}
              onChange={(e) =>
                updateConfig((p) => ({
                  ...p,
                  contact: { ...p.contact, [field]: e.target.value },
                }))
              }
              className="w-full rounded-xl border px-3 py-2"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-page)",
              }}
            />
          </label>
        ))}

        <div className="grid grid-cols-3 gap-2">
          <label className="col-span-2 space-y-1">
            <span className="opacity-70">Footer Text</span>
            <input
              type="text"
              value={config.site.footerText}
              onChange={(e) =>
                updateConfig((p) => ({
                  ...p,
                  site: { ...p.site, footerText: e.target.value },
                }))
              }
              className="w-full rounded-xl border px-3 py-2"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-page)",
              }}
            />
          </label>
          <label className="space-y-1">
            <span className="opacity-70">Year</span>
            <input
              type="text"
              value={config.site.copyrightYear}
              onChange={(e) =>
                updateConfig((p) => ({
                  ...p,
                  site: { ...p.site, copyrightYear: e.target.value },
                }))
              }
              className="w-full rounded-xl border px-3 py-2 font-mono"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-page)",
              }}
            />
          </label>
        </div>
      </section>

      {/* Backup / Export / Reset */}
      <section className="space-y-2.5 border-t pt-5" style={{ borderColor: "var(--border-subtle)" }}>
        <span className="mono-label text-[11px]">Backup & Restore</span>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 font-medium"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: "var(--bg-page)",
            }}
          >
            <Download className="h-3.5 w-3.5" /> Export JSON
          </button>

          <label
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-2 font-medium"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: "var(--bg-page)",
            }}
          >
            <Upload className="h-3.5 w-3.5" /> Import JSON
            <input
              type="file"
              accept=".json,application/json"
              className="hidden"
              onChange={(e) => handleImportJson(e.target.files?.[0])}
            />
          </label>

          <button
            type="button"
            onClick={() => replaceConfig(DEFAULT_PORTFOLIO_CONFIG)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 font-medium text-red-400"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset Defaults
          </button>
        </div>
      </section>
    </div>
  );
}
