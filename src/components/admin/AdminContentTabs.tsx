import { useState } from "react";
import { Download, Loader2, Plus, RotateCcw, Trash2, Upload } from "lucide-react";
import {
  SectionGroup,
  SettingRow,
  StudioInput,
  StudioTextarea,
  ToggleSwitch,
} from "@/components/admin/StudioControls";
import { usePortfolio } from "@/context/PortfolioContext";
import { DEFAULT_PORTFOLIO_CONFIG } from "@/data/defaultConfig";
import { uploadAssetToGitHub } from "@/lib/githubCms";
import type { SectionKey } from "@/types/portfolio";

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
    <div className="space-y-6">
      <SectionGroup title="Site Identity & Navigation">
        <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-3">
          <StudioInput
            label="Brand Name"
            value={site.brandName}
            onChange={(v) =>
              updateConfig((p) => ({ ...p, site: { ...p.site, brandName: v } }))
            }
          />
          <StudioInput
            label="Brand Mono Tag"
            value={site.brandTag}
            onChange={(v) =>
              updateConfig((p) => ({ ...p, site: { ...p.site, brandTag: v } }))
            }
          />
          <StudioInput
            label="Browser Title"
            value={site.pageTitle}
            onChange={(v) =>
              updateConfig((p) => ({ ...p, site: { ...p.site, pageTitle: v } }))
            }
          />
        </div>
      </SectionGroup>

      <SectionGroup title="Hero Statement & Positioning">
        <div className="space-y-3 p-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <StudioInput
              label="Availability Pill"
              value={hero.availabilityText}
              onChange={(v) =>
                updateConfig((p) => ({
                  ...p,
                  hero: { ...p.hero, availabilityText: v },
                }))
              }
            />
            <StudioInput
              label="Terminal Eyebrow Command"
              value={hero.eyebrowCommand}
              onChange={(v) =>
                updateConfig((p) => ({
                  ...p,
                  hero: { ...p.hero, eyebrowCommand: v },
                }))
              }
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <StudioInput
              label="Headline Prefix"
              value={hero.headlinePrefix}
              onChange={(v) =>
                updateConfig((p) => ({
                  ...p,
                  hero: { ...p.hero, headlinePrefix: v },
                }))
              }
            />
            <StudioInput
              label="Headline Accent"
              value={hero.headlineAccent}
              onChange={(v) =>
                updateConfig((p) => ({
                  ...p,
                  hero: { ...p.hero, headlineAccent: v },
                }))
              }
            />
            <StudioInput
              label="Headline Suffix"
              value={hero.headlineSuffix}
              onChange={(v) =>
                updateConfig((p) => ({
                  ...p,
                  hero: { ...p.hero, headlineSuffix: v },
                }))
              }
            />
          </div>

          <StudioInput
            label="Role Label (on card)"
            value={hero.roleLine}
            onChange={(v) =>
              updateConfig((p) => ({ ...p, hero: { ...p.hero, roleLine: v } }))
            }
          />

          <StudioTextarea
            label="Positioning Summary"
            rows={3}
            value={hero.summary}
            onChange={(v) =>
              updateConfig((p) => ({ ...p, hero: { ...p.hero, summary: v } }))
            }
          />
        </div>

        <SettingRow label="Show Portrait Card" hint="Toggle right-column identity portrait">
          <ToggleSwitch
            label="Show Portrait Card"
            checked={hero.showPortrait}
            onChange={(v) =>
              updateConfig((p) => ({
                ...p,
                hero: { ...p.hero, showPortrait: v },
              }))
            }
          />
        </SettingRow>

        <div className="space-y-3 p-4">
          <div className="flex items-end gap-2">
            <div className="flex-1">
              <StudioInput
                label="Portrait Image URL"
                value={hero.portraitUrl}
                onChange={(v) =>
                  updateConfig((p) => ({
                    ...p,
                    hero: { ...p.hero, portraitUrl: v },
                  }))
                }
              />
            </div>
            <label
              className="inline-flex h-[34px] cursor-pointer items-center gap-1.5 rounded-lg border px-3 text-xs font-medium"
              style={{
                borderColor: "var(--border-strong)",
                backgroundColor: "var(--bg-surface)",
              }}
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

          <div className="flex items-end gap-2">
            <div className="flex-1">
              <StudioInput
                label="Resume PDF URL"
                value={hero.resumeUrl}
                onChange={(v) =>
                  updateConfig((p) => ({
                    ...p,
                    hero: { ...p.hero, resumeUrl: v },
                  }))
                }
              />
            </div>
            <label
              className="inline-flex h-[34px] cursor-pointer items-center gap-1.5 rounded-lg border px-3 text-xs font-medium"
              style={{
                borderColor: "var(--border-strong)",
                backgroundColor: "var(--bg-surface)",
              }}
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
      </SectionGroup>

      <SectionGroup
        title="Precision Metrics Strip"
        action={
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
                      value: "100%",
                      label: "New Metric",
                      detail: "Pipeline detail",
                    },
                  ],
                },
              }))
            }
            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--accent-ink)",
            }}
          >
            <Plus className="h-3 w-3" /> Add Metric
          </button>
        }
      >
        {hero.stats.map((st) => (
          <div key={st.id} className="grid grid-cols-12 items-center gap-2 p-3">
            <input
              type="text"
              value={st.value}
              onChange={(e) =>
                updateConfig((p) => ({
                  ...p,
                  hero: {
                    ...p.hero,
                    stats: p.hero.stats.map((i) =>
                      i.id === st.id ? { ...i, value: e.target.value } : i
                    ),
                  },
                }))
              }
              className="col-span-3 rounded-lg border px-2.5 py-1.5 font-mono text-xs"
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
                    stats: p.hero.stats.map((i) =>
                      i.id === st.id ? { ...i, label: e.target.value } : i
                    ),
                  },
                }))
              }
              className="col-span-4 rounded-lg border px-2.5 py-1.5 text-xs"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-surface)",
              }}
            />
            <input
              type="text"
              value={st.detail}
              onChange={(e) =>
                updateConfig((p) => ({
                  ...p,
                  hero: {
                    ...p.hero,
                    stats: p.hero.stats.map((i) =>
                      i.id === st.id ? { ...i, detail: e.target.value } : i
                    ),
                  },
                }))
              }
              className="col-span-4 rounded-lg border px-2.5 py-1.5 text-xs"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-surface)",
              }}
            />
            <button
              type="button"
              aria-label="Delete metric"
              onClick={() =>
                updateConfig((p) => ({
                  ...p,
                  hero: {
                    ...p.hero,
                    stats: p.hero.stats.filter((i) => i.id !== st.id),
                  },
                }))
              }
              className="col-span-1 flex justify-center text-red-400"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </SectionGroup>
    </div>
  );
}

export function AdminExperienceTab() {
  const { config, updateConfig } = usePortfolio();

  return (
    <div className="space-y-6">
      {config.experience.map((exp) => (
        <SectionGroup
          key={exp.id}
          title={`${exp.organization} — ${exp.role}`}
          description={exp.period}
        >
          <div className="space-y-3 p-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <StudioInput
                label="Organization"
                value={exp.organization}
                onChange={(v) =>
                  updateConfig((p) => ({
                    ...p,
                    experience: p.experience.map((e) =>
                      e.id === exp.id ? { ...e, organization: v } : e
                    ),
                  }))
                }
              />
              <StudioInput
                label="Role"
                value={exp.role}
                onChange={(v) =>
                  updateConfig((p) => ({
                    ...p,
                    experience: p.experience.map((e) =>
                      e.id === exp.id ? { ...e, role: v } : e
                    ),
                  }))
                }
              />
              <StudioInput
                label="Period"
                value={exp.period}
                onChange={(v) =>
                  updateConfig((p) => ({
                    ...p,
                    experience: p.experience.map((e) =>
                      e.id === exp.id ? { ...e, period: v } : e
                    ),
                  }))
                }
              />
            </div>

            <StudioTextarea
              label="Summary"
              rows={2}
              value={exp.summary}
              onChange={(v) =>
                updateConfig((p) => ({
                  ...p,
                  experience: p.experience.map((e) =>
                    e.id === exp.id ? { ...e, summary: v } : e
                  ),
                }))
              }
            />

            <StudioInput
              label="Pipeline Flow Nodes (comma-separated)"
              value={exp.architectureFlow.join(", ")}
              onChange={(v) =>
                updateConfig((p) => ({
                  ...p,
                  experience: p.experience.map((e) =>
                    e.id === exp.id
                      ? {
                          ...e,
                          architectureFlow: v
                            .split(",")
                            .map((s) => s.trim())
                            .filter(Boolean),
                        }
                      : e
                  ),
                }))
              }
            />

            {exp.pillars.length > 0 && (
              <div className="space-y-2.5 pt-2">
                <div
                  className="text-[11px] font-medium"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Interactive Bento Pillars
                </div>
                {exp.pillars.map((pil) => (
                  <div
                    key={pil.id}
                    className="space-y-2 rounded-lg border p-3"
                    style={{
                      borderColor: "var(--border-subtle)",
                      backgroundColor: "var(--bg-surface)",
                    }}
                  >
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <StudioInput
                        label="Pillar Title"
                        value={pil.title}
                        onChange={(v) =>
                          updateConfig((p) => ({
                            ...p,
                            experience: p.experience.map((e) =>
                              e.id === exp.id
                                ? {
                                    ...e,
                                    pillars: e.pillars.map((x) =>
                                      x.id === pil.id ? { ...x, title: v } : x
                                    ),
                                  }
                                : e
                            ),
                          }))
                        }
                      />
                      <StudioInput
                        label="Metric Badge"
                        value={pil.metricBadge}
                        onChange={(v) =>
                          updateConfig((p) => ({
                            ...p,
                            experience: p.experience.map((e) =>
                              e.id === exp.id
                                ? {
                                    ...e,
                                    pillars: e.pillars.map((x) =>
                                      x.id === pil.id
                                        ? { ...x, metricBadge: v }
                                        : x
                                    ),
                                  }
                                : e
                            ),
                          }))
                        }
                      />
                    </div>
                    <StudioTextarea
                      label="Description"
                      rows={2}
                      value={pil.description}
                      onChange={(v) =>
                        updateConfig((p) => ({
                          ...p,
                          experience: p.experience.map((e) =>
                            e.id === exp.id
                              ? {
                                  ...e,
                                  pillars: e.pillars.map((x) =>
                                    x.id === pil.id
                                      ? { ...x, description: v }
                                      : x
                                  ),
                                }
                              : e
                          ),
                        }))
                      }
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </SectionGroup>
      ))}
    </div>
  );
}

export function AdminSkillsTab() {
  const { config, updateConfig } = usePortfolio();

  return (
    <div className="space-y-5">
      <SectionGroup
        title="Categorized Capabilities Matrix"
        description="Edit skill groups and comma-separated tags (no progress bars)."
        action={
          <button
            type="button"
            onClick={() =>
              updateConfig((p) => ({
                ...p,
                skillGroups: [
                  ...p.skillGroups,
                  {
                    id: `sg-${Date.now()}`,
                    title: "New Capability Group",
                    caption: "Core layer",
                    items: ["Tool A", "Tool B"],
                  },
                ],
              }))
            }
            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--accent-ink)",
            }}
          >
            <Plus className="h-3 w-3" /> Add Group
          </button>
        }
      >
        {config.skillGroups.map((group) => (
          <div key={group.id} className="space-y-3 p-4">
            <div className="flex items-end gap-2">
              <div className="flex-1">
                <StudioInput
                  label="Group Title"
                  value={group.title}
                  onChange={(v) =>
                    updateConfig((p) => ({
                      ...p,
                      skillGroups: p.skillGroups.map((g) =>
                        g.id === group.id ? { ...g, title: v } : g
                      ),
                    }))
                  }
                />
              </div>
              <div className="flex-1">
                <StudioInput
                  label="Caption"
                  value={group.caption}
                  onChange={(v) =>
                    updateConfig((p) => ({
                      ...p,
                      skillGroups: p.skillGroups.map((g) =>
                        g.id === group.id ? { ...g, caption: v } : g
                      ),
                    }))
                  }
                />
              </div>
              <button
                type="button"
                aria-label="Delete skill group"
                onClick={() =>
                  updateConfig((p) => ({
                    ...p,
                    skillGroups: p.skillGroups.filter((g) => g.id !== group.id),
                  }))
                }
                className="mb-1 rounded-lg p-2 text-red-400 hover:bg-red-500/10"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
            <StudioInput
              label="Skills (comma-separated)"
              value={group.items.join(", ")}
              onChange={(v) =>
                updateConfig((p) => ({
                  ...p,
                  skillGroups: p.skillGroups.map((g) =>
                    g.id === group.id
                      ? {
                          ...g,
                          items: v
                            .split(",")
                            .map((s) => s.trim())
                            .filter(Boolean),
                        }
                      : g
                  ),
                }))
              }
            />
          </div>
        ))}
      </SectionGroup>
    </div>
  );
}

export function AdminSectionsContactTab() {
  const { config, updateConfig, replaceConfig } = usePortfolio();
  const keys: SectionKey[] = ["experience", "projects", "skills", "contact"];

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
        replaceConfig(JSON.parse(String(reader.result || "{}")));
      } catch {
        // ignore invalid JSON
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6">
      <SectionGroup title="Section Visibility & Headings">
        {keys.map((key) => {
          const sec = config.sections[key];
          return (
            <div key={key} className="space-y-3 p-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase">
                  {key}
                </span>
                <ToggleSwitch
                  label={`Show ${key}`}
                  checked={sec.visible}
                  onChange={(v) =>
                    updateConfig((p) => ({
                      ...p,
                      sections: { ...p.sections, [key]: { ...sec, visible: v } },
                    }))
                  }
                />
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                <StudioInput
                  label="Eyebrow"
                  value={sec.eyebrow}
                  onChange={(v) =>
                    updateConfig((p) => ({
                      ...p,
                      sections: {
                        ...p.sections,
                        [key]: { ...sec, eyebrow: v },
                      },
                    }))
                  }
                />
                <StudioInput
                  label="Heading"
                  value={sec.heading}
                  onChange={(v) =>
                    updateConfig((p) => ({
                      ...p,
                      sections: {
                        ...p.sections,
                        [key]: { ...sec, heading: v },
                      },
                    }))
                  }
                />
                <StudioInput
                  label="Muted Word"
                  value={sec.highlight}
                  onChange={(v) =>
                    updateConfig((p) => ({
                      ...p,
                      sections: {
                        ...p.sections,
                        [key]: { ...sec, highlight: v },
                      },
                    }))
                  }
                />
              </div>
            </div>
          );
        })}
      </SectionGroup>

      <SectionGroup title="Contact Endpoints & Footer">
        <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2">
          <StudioInput
            label="Email"
            value={config.contact.email}
            onChange={(v) =>
              updateConfig((p) => ({
                ...p,
                contact: { ...p.contact, email: v },
              }))
            }
          />
          <StudioInput
            label="Location"
            value={config.contact.location}
            onChange={(v) =>
              updateConfig((p) => ({
                ...p,
                contact: { ...p.contact, location: v },
              }))
            }
          />
          <StudioInput
            label="LinkedIn URL"
            value={config.contact.linkedinUrl}
            onChange={(v) =>
              updateConfig((p) => ({
                ...p,
                contact: { ...p.contact, linkedinUrl: v },
              }))
            }
          />
          <StudioInput
            label="GitHub URL"
            value={config.contact.githubUrl}
            onChange={(v) =>
              updateConfig((p) => ({
                ...p,
                contact: { ...p.contact, githubUrl: v },
              }))
            }
          />
          <StudioInput
            label="Footer Text"
            value={config.site.footerText}
            onChange={(v) =>
              updateConfig((p) => ({
                ...p,
                site: { ...p.site, footerText: v },
              }))
            }
          />
          <StudioInput
            label="Copyright Year"
            value={config.site.copyrightYear}
            onChange={(v) =>
              updateConfig((p) => ({
                ...p,
                site: { ...p.site, copyrightYear: v },
              }))
            }
          />
        </div>
      </SectionGroup>

      <SectionGroup title="Configuration Backup">
        <SettingRow
          label="Export or Restore Config"
          hint="Download portfolio-config.json or reset to defaults"
        >
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium"
              style={{
                borderColor: "var(--border-strong)",
                backgroundColor: "var(--bg-surface)",
              }}
            >
              <Download className="h-3.5 w-3.5" /> Export
            </button>
            <label
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium"
              style={{
                borderColor: "var(--border-strong)",
                backgroundColor: "var(--bg-surface)",
              }}
            >
              <Upload className="h-3.5 w-3.5" /> Import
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
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-1.5 text-xs font-medium text-red-400"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>
        </SettingRow>
      </SectionGroup>
    </div>
  );
}
