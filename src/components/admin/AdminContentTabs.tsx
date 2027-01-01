import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Download,
  Loader2,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
} from "lucide-react";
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

function moveArrayItem<T>(items: T[], index: number, delta: -1 | 1): T[] {
  const target = index + delta;
  if (target < 0 || target >= items.length) return items;
  const copy = [...items];
  const [picked] = copy.splice(index, 1);
  copy.splice(target, 0, picked);
  return copy;
}

export function AdminLayoutTab() {
  const { config, updateConfig } = usePortfolio();
  const { site } = config;

  return (
    <div className="space-y-6">
      <SectionGroup
        title="Site Identity & Browser Metadata"
        description="Controls navbar brand lockup, browser tab title, and footer attribution."
      >
        <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2">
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
          <div className="sm:col-span-2">
            <StudioInput
              label="Browser Page Title"
              value={site.pageTitle}
              onChange={(v) =>
                updateConfig((p) => ({
                  ...p,
                  site: { ...p.site, pageTitle: v },
                }))
              }
            />
          </div>
          <StudioInput
            label="Footer Text"
            value={site.footerText}
            onChange={(v) =>
              updateConfig((p) => ({
                ...p,
                site: { ...p.site, footerText: v },
              }))
            }
          />
          <StudioInput
            label="Copyright Year"
            value={site.copyrightYear}
            onChange={(v) =>
              updateConfig((p) => ({
                ...p,
                site: { ...p.site, copyrightYear: v },
              }))
            }
          />
        </div>
      </SectionGroup>

      <SectionGroup
        title="Header Navigation Links"
        description="Add, rename, reorder, or remove top navigation links."
        action={
          <button
            type="button"
            onClick={() =>
              updateConfig((p) => ({
                ...p,
                site: {
                  ...p.site,
                  navItems: [
                    ...p.site.navItems,
                    {
                      id: `nav-${Date.now()}`,
                      label: "New Link",
                      href: "#projects",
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
            <Plus className="h-3 w-3" /> Add Nav Link
          </button>
        }
      >
        {site.navItems.map((nav, idx) => (
          <div
            key={nav.id}
            className="grid grid-cols-12 items-center gap-2 p-3"
          >
            <input
              type="text"
              value={nav.label}
              aria-label="Nav label"
              onChange={(e) =>
                updateConfig((p) => ({
                  ...p,
                  site: {
                    ...p.site,
                    navItems: p.site.navItems.map((n) =>
                      n.id === nav.id ? { ...n, label: e.target.value } : n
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
              value={nav.href}
              aria-label="Nav href"
              onChange={(e) =>
                updateConfig((p) => ({
                  ...p,
                  site: {
                    ...p.site,
                    navItems: p.site.navItems.map((n) =>
                      n.id === nav.id ? { ...n, href: e.target.value } : n
                    ),
                  },
                }))
              }
              className="col-span-5 rounded-lg border px-2.5 py-1.5 font-mono text-xs"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-surface)",
              }}
            />
            <div className="col-span-3 flex items-center justify-end gap-1">
              <button
                type="button"
                aria-label="Move nav up"
                onClick={() =>
                  updateConfig((p) => ({
                    ...p,
                    site: {
                      ...p.site,
                      navItems: moveArrayItem(p.site.navItems, idx, -1),
                    },
                  }))
                }
                className="rounded p-1 hover:bg-white/10"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                aria-label="Move nav down"
                onClick={() =>
                  updateConfig((p) => ({
                    ...p,
                    site: {
                      ...p.site,
                      navItems: moveArrayItem(p.site.navItems, idx, 1),
                    },
                  }))
                }
                className="rounded p-1 hover:bg-white/10"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                aria-label="Delete nav link"
                onClick={() =>
                  updateConfig((p) => ({
                    ...p,
                    site: {
                      ...p.site,
                      navItems: p.site.navItems.filter((n) => n.id !== nav.id),
                    },
                  }))
                }
                className="rounded p-1 text-red-400 hover:bg-red-500/15"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </SectionGroup>

      <SectionGroup
        title="Page Section Order & Copy"
        description="Reorder sections top-to-bottom, toggle visibility, and edit section headings."
      >
        {site.sectionOrder.map((key: SectionKey, idx: number) => {
          const sec = config.sections[key];
          return (
            <div key={key} className="space-y-3 p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className="rounded border px-2 py-0.5 font-mono text-[10px] uppercase"
                    style={{
                      borderColor: "var(--border-subtle)",
                      backgroundColor: "var(--bg-surface)",
                      color: "var(--accent)",
                    }}
                  >
                    {idx + 1}. {key}
                  </span>
                  <button
                    type="button"
                    aria-label={`Move ${key} section up`}
                    onClick={() =>
                      updateConfig((p) => ({
                        ...p,
                        site: {
                          ...p.site,
                          sectionOrder: moveArrayItem(
                            p.site.sectionOrder,
                            idx,
                            -1
                          ),
                        },
                      }))
                    }
                    className="rounded p-1 hover:bg-white/10"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Move ${key} section down`}
                    onClick={() =>
                      updateConfig((p) => ({
                        ...p,
                        site: {
                          ...p.site,
                          sectionOrder: moveArrayItem(
                            p.site.sectionOrder,
                            idx,
                            1
                          ),
                        },
                      }))
                    }
                    className="rounded p-1 hover:bg-white/10"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                </div>

                <ToggleSwitch
                  label={`Show ${key}`}
                  checked={sec.visible}
                  onChange={(v) =>
                    updateConfig((p) => ({
                      ...p,
                      sections: {
                        ...p.sections,
                        [key]: { ...sec, visible: v },
                      },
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
              <StudioInput
                label="Section Subtitle"
                value={sec.subtitle}
                onChange={(v) =>
                  updateConfig((p) => ({
                    ...p,
                    sections: {
                      ...p.sections,
                      [key]: { ...sec, subtitle: v },
                    },
                  }))
                }
              />
            </div>
          );
        })}
      </SectionGroup>
    </div>
  );
}

export function AdminHeroTab() {
  const { config, updateConfig, githubToken, authMode } = usePortfolio();
  const { hero } = config;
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
      <SectionGroup title="Hero Statement, CTAs & Positioning">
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
            label="Role Label (above stage)"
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

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <StudioInput
              label="Primary CTA Label"
              value={hero.primaryCtaLabel}
              onChange={(v) =>
                updateConfig((p) => ({
                  ...p,
                  hero: { ...p.hero, primaryCtaLabel: v },
                }))
              }
            />
            <StudioInput
              label="Primary CTA Link / Anchor"
              value={hero.primaryCtaHref}
              onChange={(v) =>
                updateConfig((p) => ({
                  ...p,
                  hero: { ...p.hero, primaryCtaHref: v },
                }))
              }
            />
            <StudioInput
              label="Resume Button Label"
              value={hero.resumeLabel}
              onChange={(v) =>
                updateConfig((p) => ({
                  ...p,
                  hero: { ...p.hero, resumeLabel: v },
                }))
              }
            />
          </div>
        </div>

        <SettingRow
          label="Show Identity Stage & Portrait"
          hint="Toggle hero portrait / showcase identity card"
        >
          <ToggleSwitch
            label="Show Identity Stage"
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
        {hero.stats.map((st, idx) => (
          <div key={st.id} className="grid grid-cols-12 items-center gap-2 p-3">
            <input
              type="text"
              value={st.value}
              aria-label="Metric value"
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
              className="col-span-2 rounded-lg border px-2.5 py-1.5 font-mono text-xs"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-surface)",
              }}
            />
            <input
              type="text"
              value={st.label}
              aria-label="Metric label"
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
              aria-label="Metric detail"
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
            <div className="col-span-2 flex items-center justify-end gap-0.5">
              <button
                type="button"
                aria-label="Move metric up"
                onClick={() =>
                  updateConfig((p) => ({
                    ...p,
                    hero: {
                      ...p.hero,
                      stats: moveArrayItem(p.hero.stats, idx, -1),
                    },
                  }))
                }
                className="rounded p-1 hover:bg-white/10"
              >
                <ArrowUp className="h-3 w-3" />
              </button>
              <button
                type="button"
                aria-label="Move metric down"
                onClick={() =>
                  updateConfig((p) => ({
                    ...p,
                    hero: {
                      ...p.hero,
                      stats: moveArrayItem(p.hero.stats, idx, 1),
                    },
                  }))
                }
                className="rounded p-1 hover:bg-white/10"
              >
                <ArrowDown className="h-3 w-3" />
              </button>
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
                className="rounded p-1 text-red-400 hover:bg-red-500/15"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </SectionGroup>
    </div>
  );
}

export function AdminExperienceTab() {
  const { config, updateConfig, githubToken, authMode } = usePortfolio();
  const [uploadingExpId, setUploadingExpId] = useState<string | null>(null);

  const handleCertUpload = async (
    expId: string,
    file: File | undefined
  ) => {
    if (!file) return;
    if (authMode === "github" && githubToken) {
      setUploadingExpId(expId);
      try {
        const url = await uploadAssetToGitHub(file, "uploads", githubToken);
        updateConfig((p) => ({
          ...p,
          experience: p.experience.map((e) =>
            e.id === expId ? { ...e, certificateImageUrl: url } : e
          ),
        }));
      } finally {
        setUploadingExpId(null);
      }
    } else {
      const reader = new FileReader();
      reader.onload = () => {
        updateConfig((p) => ({
          ...p,
          experience: p.experience.map((e) =>
            e.id === expId
              ? { ...e, certificateImageUrl: String(reader.result || "") }
              : e
          ),
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const addExperience = () => {
    updateConfig((p) => ({
      ...p,
      experience: [
        ...p.experience,
        {
          id: `exp-${Date.now()}`,
          role: "AI Systems Engineer",
          organization: "New Organization",
          badge: "EXPERIENCE",
          period: "2026 — Present",
          location: "Remote",
          summary: "Describe the system outcomes and engineering ownership.",
          architectureFlow: ["Input", "Pipeline", "Output"],
          pillars: [],
          highlights: ["Delivered automated workflow pipeline."],
          certificateImageUrl: "",
          certificateTitle: "",
        },
      ],
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
          First experience renders as the featured bento stage; additional
          entries appear in the timeline grid below.
        </p>
        <button
          type="button"
          onClick={addExperience}
          className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold"
          style={{
            backgroundColor: "var(--accent)",
            color: "var(--accent-ink)",
          }}
        >
          <Plus className="h-3 w-3" /> Add Experience
        </button>
      </div>

      {config.experience.map((exp, idx) => (
        <SectionGroup
          key={exp.id}
          title={`${exp.organization} — ${exp.role}`}
          description={`${exp.period} · ${exp.location}`}
          action={
            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label="Move experience up"
                onClick={() =>
                  updateConfig((p) => ({
                    ...p,
                    experience: moveArrayItem(p.experience, idx, -1),
                  }))
                }
                className="rounded p-1 hover:bg-white/10"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                aria-label="Move experience down"
                onClick={() =>
                  updateConfig((p) => ({
                    ...p,
                    experience: moveArrayItem(p.experience, idx, 1),
                  }))
                }
                className="rounded p-1 hover:bg-white/10"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                aria-label="Delete experience"
                onClick={() =>
                  updateConfig((p) => ({
                    ...p,
                    experience: p.experience.filter((e) => e.id !== exp.id),
                  }))
                }
                className="rounded p-1 text-red-400 hover:bg-red-500/15"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          }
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
                label="Badge Label"
                value={exp.badge}
                onChange={(v) =>
                  updateConfig((p) => ({
                    ...p,
                    experience: p.experience.map((e) =>
                      e.id === exp.id ? { ...e, badge: v } : e
                    ),
                  }))
                }
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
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
              <StudioInput
                label="Location"
                value={exp.location}
                onChange={(v) =>
                  updateConfig((p) => ({
                    ...p,
                    experience: p.experience.map((e) =>
                      e.id === exp.id ? { ...e, location: v } : e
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

            <StudioTextarea
              label="Highlights (one bullet per line)"
              rows={2}
              value={exp.highlights.join("\n")}
              onChange={(v) =>
                updateConfig((p) => ({
                  ...p,
                  experience: p.experience.map((e) =>
                    e.id === exp.id
                      ? { ...e, highlights: v.split("\n") }
                      : e
                  ),
                }))
              }
            />

            <div className="grid grid-cols-1 items-end gap-2 sm:grid-cols-12">
              <div className="sm:col-span-5">
                <StudioInput
                  label="Certificate Title (optional)"
                  value={exp.certificateTitle || ""}
                  onChange={(v) =>
                    updateConfig((p) => ({
                      ...p,
                      experience: p.experience.map((e) =>
                        e.id === exp.id ? { ...e, certificateTitle: v } : e
                      ),
                    }))
                  }
                />
              </div>
              <div className="sm:col-span-5">
                <StudioInput
                  label="Certificate Image URL"
                  value={exp.certificateImageUrl || ""}
                  onChange={(v) =>
                    updateConfig((p) => ({
                      ...p,
                      experience: p.experience.map((e) =>
                        e.id === exp.id ? { ...e, certificateImageUrl: v } : e
                      ),
                    }))
                  }
                />
              </div>
              <label
                className="inline-flex h-[34px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-3 text-xs font-medium sm:col-span-2"
                style={{
                  borderColor: "var(--border-strong)",
                  backgroundColor: "var(--bg-surface)",
                }}
              >
                {uploadingExpId === exp.id ? (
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
                    handleCertUpload(exp.id, e.target.files?.[0])
                  }
                />
              </label>
            </div>

            <div className="space-y-2.5 pt-2">
              <div className="flex items-center justify-between">
                <span
                  className="text-[11px] font-medium"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Architecture Pillars ({exp.pillars.length})
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updateConfig((p) => ({
                      ...p,
                      experience: p.experience.map((e) =>
                        e.id === exp.id
                          ? {
                              ...e,
                              pillars: [
                                ...e.pillars,
                                {
                                  id: `pil-${Date.now()}`,
                                  title: "New Automation Pillar",
                                  tag: "SYSTEM",
                                  description:
                                    "Describe architecture capability.",
                                  metricBadge: "24/7 Active",
                                },
                              ],
                            }
                          : e
                      ),
                    }))
                  }
                  className="inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[10px] font-medium"
                  style={{
                    borderColor: "var(--border-strong)",
                    color: "var(--accent)",
                  }}
                >
                  <Plus className="h-3 w-3" /> Add Pillar
                </button>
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
                  <div className="flex items-start justify-between gap-2">
                    <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-3">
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
                        label="Tag"
                        value={pil.tag}
                        onChange={(v) =>
                          updateConfig((p) => ({
                            ...p,
                            experience: p.experience.map((e) =>
                              e.id === exp.id
                                ? {
                                    ...e,
                                    pillars: e.pillars.map((x) =>
                                      x.id === pil.id ? { ...x, tag: v } : x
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
                    <button
                      type="button"
                      aria-label="Delete pillar"
                      onClick={() =>
                        updateConfig((p) => ({
                          ...p,
                          experience: p.experience.map((e) =>
                            e.id === exp.id
                              ? {
                                  ...e,
                                  pillars: e.pillars.filter(
                                    (x) => x.id !== pil.id
                                  ),
                                }
                              : e
                          ),
                        }))
                      }
                      className="mt-5 rounded p-1.5 text-red-400 hover:bg-red-500/15"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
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
        description="Reorder groups and edit comma-separated capability tags."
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
        {config.skillGroups.map((group, idx) => (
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
              <div className="mb-1 flex items-center gap-0.5">
                <button
                  type="button"
                  aria-label="Move skill group up"
                  onClick={() =>
                    updateConfig((p) => ({
                      ...p,
                      skillGroups: moveArrayItem(p.skillGroups, idx, -1),
                    }))
                  }
                  className="rounded p-1.5 hover:bg-white/10"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Move skill group down"
                  onClick={() =>
                    updateConfig((p) => ({
                      ...p,
                      skillGroups: moveArrayItem(p.skillGroups, idx, 1),
                    }))
                  }
                  className="rounded p-1.5 hover:bg-white/10"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Delete skill group"
                  onClick={() =>
                    updateConfig((p) => ({
                      ...p,
                      skillGroups: p.skillGroups.filter(
                        (g) => g.id !== group.id
                      ),
                    }))
                  }
                  className="rounded p-1.5 text-red-400 hover:bg-red-500/10"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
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
      <SectionGroup title="Contact Card & Social Links">
        <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2">
          <StudioInput
            label="Card Heading"
            value={config.contact.heading}
            onChange={(v) =>
              updateConfig((p) => ({
                ...p,
                contact: { ...p.contact, heading: v },
              }))
            }
          />
          <StudioInput
            label="Email Address"
            value={config.contact.email}
            onChange={(v) =>
              updateConfig((p) => ({
                ...p,
                contact: { ...p.contact, email: v },
              }))
            }
          />
          <div className="sm:col-span-2">
            <StudioTextarea
              label="Card Subtitle"
              rows={2}
              value={config.contact.subtitle}
              onChange={(v) =>
                updateConfig((p) => ({
                  ...p,
                  contact: { ...p.contact, subtitle: v },
                }))
              }
            />
          </div>
          <StudioInput
            label="Location Footer"
            value={config.contact.location}
            onChange={(v) =>
              updateConfig((p) => ({
                ...p,
                contact: { ...p.contact, location: v },
              }))
            }
          />
          <StudioInput
            label="Submit Button Label"
            value={config.contact.submitButtonLabel}
            onChange={(v) =>
              updateConfig((p) => ({
                ...p,
                contact: { ...p.contact, submitButtonLabel: v },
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
          <div className="sm:col-span-2">
            <StudioInput
              label="Form Submission Endpoint (FormSubmit / Webhook)"
              value={config.contact.formEndpoint}
              onChange={(v) =>
                updateConfig((p) => ({
                  ...p,
                  contact: { ...p.contact, formEndpoint: v },
                }))
              }
            />
          </div>
        </div>
      </SectionGroup>

      <SectionGroup title="Configuration Backup & Factory Restore">
        <SettingRow
          label="Export, Import, or Reset Entire Portfolio"
          hint="Save a full portfolio-config.json snapshot or restore factory defaults"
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
              <Download className="h-3.5 w-3.5" /> Export JSON
            </button>
            <label
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium"
              style={{
                borderColor: "var(--border-strong)",
                backgroundColor: "var(--bg-surface)",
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
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-1.5 text-xs font-medium text-red-400"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset Defaults
            </button>
          </div>
        </SettingRow>
      </SectionGroup>
    </div>
  );
}
