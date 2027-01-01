import { useState } from "react";
import { ArrowDown, ArrowUp, Loader2, Plus, Trash2, Upload } from "lucide-react";
import {
  SectionGroup,
  SegmentedControl,
  SettingRow,
  StudioInput,
  StudioTextarea,
} from "@/components/admin/StudioControls";
import { usePortfolio } from "@/context/PortfolioContext";
import { uploadAssetToGitHub } from "@/lib/githubCms";
import type { CaseStudyProject } from "@/types/portfolio";

export function AdminProjectsTab() {
  const { config, updateConfig, githubToken, authMode } = usePortfolio();
  const [selectedId, setSelectedId] = useState<string>(
    config.projects[0]?.id || ""
  );
  const [uploadingId, setUploadingId] = useState<string | null>(null);

  const selected =
    config.projects.find((p) => p.id === selectedId) || config.projects[0];

  const addProject = (category: CaseStudyProject["category"]) => {
    const id = `sys-${Date.now()}`;
    const newProj: CaseStudyProject = {
      id,
      title:
        category === "ai-systems"
          ? "New AI / Software System"
          : "New Data & BI Warehouse",
      category,
      badge:
        category === "ai-systems"
          ? "AI Systems · Backend"
          : "Data · Power BI",
      architectureFlow: ["Input Source", "Processing Engine", "Storage", "Output"],
      techStack: ["Python", "Spring Boot", "MySQL"],
      summary: "End-to-end system summary describing the core architecture.",
      problemStatement: "Operational or technical bottleneck solved by this system.",
      architectureNotes: [
        "Data/stream ingestion and validation layer.",
        "Core processing, model inference, or relational query layer.",
      ],
      impactOutcome: "Measurable engineering or business outcome.",
      imageUrl: "",
      codeUrl: "https://github.com/suhailkhhhan/",
      liveUrl: "",
      featured: true,
    };
    updateConfig((prev) => ({
      ...prev,
      projects: [newProj, ...prev.projects],
    }));
    setSelectedId(id);
  };

  const patchProject = (id: string, patch: Partial<CaseStudyProject>) => {
    updateConfig((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
  };

  const moveProject = (index: number, delta: -1 | 1) => {
    updateConfig((prev) => {
      const target = index + delta;
      if (target < 0 || target >= prev.projects.length) return prev;
      const copy = [...prev.projects];
      const [item] = copy.splice(index, 1);
      copy.splice(target, 0, item);
      return { ...prev, projects: copy };
    });
  };

  const deleteProject = (id: string) => {
    updateConfig((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  };

  const handleImageUpload = async (projectId: string, file: File | undefined) => {
    if (!file) return;
    if (authMode === "github" && githubToken) {
      setUploadingId(projectId);
      try {
        const url = await uploadAssetToGitHub(file, "uploads", githubToken);
        patchProject(projectId, { imageUrl: url });
      } finally {
        setUploadingId(null);
      }
    } else {
      const reader = new FileReader();
      reader.onload = () => {
        patchProject(projectId, { imageUrl: String(reader.result || "") });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-5">
      {/* Selector List + Add Actions */}
      <SectionGroup
        title="Systems & Case Studies"
        description="Select a system to edit its architecture flow, stack, and visual assets."
        action={
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => addProject("ai-systems")}
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-ink)",
              }}
            >
              <Plus className="h-3 w-3" /> AI / System
            </button>
            <button
              type="button"
              onClick={() => addProject("data-bi")}
              className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[11px] font-medium"
              style={{
                borderColor: "var(--border-strong)",
                backgroundColor: "var(--bg-surface)",
              }}
            >
              <Plus className="h-3 w-3" /> Data / BI
            </button>
          </div>
        }
      >
        <div className="max-h-52 divide-y overflow-y-auto" style={{ borderColor: "var(--border-subtle)" }}>
          {config.projects.map((p, idx) => {
            const active = selected?.id === p.id;
            return (
              <div
                key={p.id}
                className="flex items-center justify-between gap-2 px-3.5 py-2.5 transition-colors"
                style={{
                  backgroundColor: active
                    ? "color-mix(in srgb, var(--accent) 10%, var(--bg-surface))"
                    : "transparent",
                }}
              >
                <button
                  type="button"
                  onClick={() => setSelectedId(p.id)}
                  className="min-w-0 flex-1 text-left"
                >
                  <div className="truncate text-xs font-medium">{p.title}</div>
                  <div
                    className="font-mono text-[10px]"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {p.category} · {p.badge}
                  </div>
                </button>
                <div className="flex items-center gap-0.5">
                  <button
                    type="button"
                    aria-label="Move up"
                    onClick={() => moveProject(idx, -1)}
                    className="rounded p-1 hover:bg-white/10"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Move down"
                    onClick={() => moveProject(idx, 1)}
                    className="rounded p-1 hover:bg-white/10"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Delete project"
                    onClick={() => deleteProject(p.id)}
                    className="rounded p-1 text-red-400 hover:bg-red-500/15"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </SectionGroup>

      {/* Active Project Editor */}
      {selected && (
        <SectionGroup title={`Editing: ${selected.title}`}>
          <SettingRow label="Category">
            <SegmentedControl
              layoutKey="proj-cat"
              value={selected.category}
              options={[
                { value: "ai-systems", label: "AI & Backend" },
                { value: "data-bi", label: "Data & BI" },
              ]}
              onChange={(cat) => patchProject(selected.id, { category: cat })}
            />
          </SettingRow>

          <div className="space-y-3 p-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <StudioInput
                label="System Title"
                value={selected.title}
                onChange={(v) => patchProject(selected.id, { title: v })}
              />
              <StudioInput
                label="Badge Label"
                value={selected.badge}
                onChange={(v) => patchProject(selected.id, { badge: v })}
              />
            </div>

            <StudioInput
              label="Architecture Flow Nodes (comma-separated)"
              value={selected.architectureFlow.join(", ")}
              onChange={(v) =>
                patchProject(selected.id, {
                  architectureFlow: v
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
            />

            <StudioInput
              label="Tech Stack Pills (comma-separated)"
              value={selected.techStack.join(", ")}
              onChange={(v) =>
                patchProject(selected.id, {
                  techStack: v
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
            />

            <StudioTextarea
              label="Card Summary"
              rows={2}
              value={selected.summary}
              onChange={(v) => patchProject(selected.id, { summary: v })}
            />

            <StudioTextarea
              label="Problem & System Scope"
              rows={2}
              value={selected.problemStatement}
              onChange={(v) =>
                patchProject(selected.id, { problemStatement: v })
              }
            />

            <StudioTextarea
              label="Engineering Notes (one per line)"
              rows={3}
              value={selected.architectureNotes.join("\n")}
              onChange={(v) =>
                patchProject(selected.id, {
                  architectureNotes: v.split("\n"),
                })
              }
            />

            <StudioTextarea
              label="Production Impact"
              rows={2}
              value={selected.impactOutcome}
              onChange={(v) => patchProject(selected.id, { impactOutcome: v })}
            />

            <div className="flex items-end gap-2">
              <div className="flex-1">
                <StudioInput
                  label="Preview / Dashboard Image URL"
                  value={selected.imageUrl}
                  onChange={(v) => patchProject(selected.id, { imageUrl: v })}
                />
              </div>
              <label
                className="inline-flex h-[34px] cursor-pointer items-center gap-1.5 rounded-lg border px-3 text-xs font-medium"
                style={{
                  borderColor: "var(--border-strong)",
                  backgroundColor: "var(--bg-surface)",
                }}
              >
                {uploadingId === selected.id ? (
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
                    handleImageUpload(selected.id, e.target.files?.[0])
                  }
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <StudioInput
                label="GitHub Repository URL"
                value={selected.codeUrl}
                onChange={(v) => patchProject(selected.id, { codeUrl: v })}
              />
              <StudioInput
                label="Live URL (Optional)"
                value={selected.liveUrl || ""}
                onChange={(v) => patchProject(selected.id, { liveUrl: v })}
              />
            </div>
          </div>
        </SectionGroup>
      )}
    </div>
  );
}
