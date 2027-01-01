import { useState } from "react";
import { ArrowDown, ArrowUp, Loader2, Plus, Trash2, Upload } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { uploadAssetToGitHub } from "@/lib/githubCms";
import type { CaseStudyProject } from "@/types/portfolio";

export function AdminProjectsTab() {
  const { config, updateConfig, githubToken, authMode } = usePortfolio();
  const [expandedId, setExpandedId] = useState<string>(
    config.projects[0]?.id || ""
  );
  const [uploadingId, setUploadingId] = useState<string | null>(null);

  const addProject = (category: "analytics" | "engineering") => {
    const id = `proj-${Date.now()}`;
    const newProj: CaseStudyProject = {
      id,
      title:
        category === "analytics"
          ? "New Analytics Case Study"
          : "New Engineering Project",
      category,
      badge:
        category === "analytics"
          ? "SQL · Power BI · Python"
          : "Backend · System",
      techStack:
        category === "analytics"
          ? ["Python", "SQL", "Power BI"]
          : ["Java", "Spring Boot", "MySQL"],
      summary: "Concise summary of the business problem and outcome.",
      businessQuestion:
        "What specific decision or operational question does this project answer?",
      approach: [
        "Cleaned and validated raw dataset.",
        "Queried key metrics and built dashboard/service.",
      ],
      keyFinding: "Quantified headline finding from your analysis.",
      recommendation: "Actionable recommendation for stakeholders.",
      imageUrl: "",
      codeUrl: "https://github.com/suhailkhhhan/",
      liveUrl: "",
      featured: true,
    };
    updateConfig((prev) => ({
      ...prev,
      projects: [newProj, ...prev.projects],
    }));
    setExpandedId(id);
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
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => addProject("analytics")}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold"
          style={{ backgroundColor: "var(--accent)", color: "#06100c" }}
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add Case Study</span>
        </button>
        <button
          type="button"
          onClick={() => addProject("engineering")}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold"
          style={{
            borderColor: "var(--border-strong)",
            backgroundColor: "var(--bg-page)",
          }}
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add Engineering Project</span>
        </button>
      </div>

      <div className="space-y-3">
        {config.projects.map((project, idx) => {
          const open = expandedId === project.id;
          return (
            <div
              key={project.id}
              className="rounded-xl border p-3"
              style={{
                borderColor: open ? "var(--accent)" : "var(--border-subtle)",
                backgroundColor: "var(--bg-page)",
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setExpandedId(open ? "" : project.id)}
                  className="flex-1 text-left"
                >
                  <p className="text-xs font-semibold">{project.title}</p>
                  <p
                    className="font-mono text-[10px] uppercase"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {project.category} · {project.badge}
                  </p>
                </button>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label="Move up"
                    onClick={() => moveProject(idx, -1)}
                    className="rounded-lg p-1.5 hover:bg-white/10"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Move down"
                    onClick={() => moveProject(idx, 1)}
                    className="rounded-lg p-1.5 hover:bg-white/10"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Delete project"
                    onClick={() => deleteProject(project.id)}
                    className="rounded-lg p-1.5 text-red-400 hover:bg-red-500/15"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {open && (
                <div className="mt-4 space-y-3 border-t pt-3 text-xs" style={{ borderColor: "var(--border-subtle)" }}>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="space-y-1">
                      <span className="opacity-70">Title</span>
                      <input
                        type="text"
                        value={project.title}
                        onChange={(e) =>
                          patchProject(project.id, { title: e.target.value })
                        }
                        className="w-full rounded-lg border px-2.5 py-1.5"
                        style={{
                          borderColor: "var(--border-subtle)",
                          backgroundColor: "var(--bg-surface)",
                        }}
                      />
                    </label>
                    <label className="space-y-1">
                      <span className="opacity-70">Category</span>
                      <select
                        value={project.category}
                        onChange={(e) =>
                          patchProject(project.id, {
                            category: e.target.value as "analytics" | "engineering",
                          })
                        }
                        className="w-full rounded-lg border px-2.5 py-1.5"
                        style={{
                          borderColor: "var(--border-subtle)",
                          backgroundColor: "var(--bg-surface)",
                        }}
                      >
                        <option value="analytics">Analytics</option>
                        <option value="engineering">Engineering</option>
                      </select>
                    </label>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <label className="space-y-1">
                      <span className="opacity-70">Badge</span>
                      <input
                        type="text"
                        value={project.badge}
                        onChange={(e) =>
                          patchProject(project.id, { badge: e.target.value })
                        }
                        className="w-full rounded-lg border px-2.5 py-1.5"
                        style={{
                          borderColor: "var(--border-subtle)",
                          backgroundColor: "var(--bg-surface)",
                        }}
                      />
                    </label>
                    <label className="space-y-1">
                      <span className="opacity-70">Tech Stack (comma-separated)</span>
                      <input
                        type="text"
                        value={project.techStack.join(", ")}
                        onChange={(e) =>
                          patchProject(project.id, {
                            techStack: e.target.value
                              .split(",")
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                        className="w-full rounded-lg border px-2.5 py-1.5"
                        style={{
                          borderColor: "var(--border-subtle)",
                          backgroundColor: "var(--bg-surface)",
                        }}
                      />
                    </label>
                  </div>

                  <label className="block space-y-1">
                    <span className="opacity-70">Summary</span>
                    <textarea
                      rows={2}
                      value={project.summary}
                      onChange={(e) =>
                        patchProject(project.id, { summary: e.target.value })
                      }
                      className="w-full rounded-lg border px-2.5 py-1.5"
                      style={{
                        borderColor: "var(--border-subtle)",
                        backgroundColor: "var(--bg-surface)",
                      }}
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="opacity-70">Business Question</span>
                    <textarea
                      rows={2}
                      value={project.businessQuestion}
                      onChange={(e) =>
                        patchProject(project.id, {
                          businessQuestion: e.target.value,
                        })
                      }
                      className="w-full rounded-lg border px-2.5 py-1.5"
                      style={{
                        borderColor: "var(--border-subtle)",
                        backgroundColor: "var(--bg-surface)",
                      }}
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="opacity-70">Approach Bullets (one per line)</span>
                    <textarea
                      rows={3}
                      value={project.approach.join("\n")}
                      onChange={(e) =>
                        patchProject(project.id, {
                          approach: e.target.value.split("\n"),
                        })
                      }
                      className="w-full rounded-lg border px-2.5 py-1.5"
                      style={{
                        borderColor: "var(--border-subtle)",
                        backgroundColor: "var(--bg-surface)",
                      }}
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="opacity-70">Key Finding</span>
                    <textarea
                      rows={2}
                      value={project.keyFinding}
                      onChange={(e) =>
                        patchProject(project.id, { keyFinding: e.target.value })
                      }
                      className="w-full rounded-lg border px-2.5 py-1.5"
                      style={{
                        borderColor: "var(--border-subtle)",
                        backgroundColor: "var(--bg-surface)",
                      }}
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="opacity-70">Recommendation</span>
                    <textarea
                      rows={2}
                      value={project.recommendation}
                      onChange={(e) =>
                        patchProject(project.id, {
                          recommendation: e.target.value,
                        })
                      }
                      className="w-full rounded-lg border px-2.5 py-1.5"
                      style={{
                        borderColor: "var(--border-subtle)",
                        backgroundColor: "var(--bg-surface)",
                      }}
                    />
                  </label>

                  <div className="space-y-1.5">
                    <span className="opacity-70">Dashboard / Project Image URL</span>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={project.imageUrl}
                        onChange={(e) =>
                          patchProject(project.id, { imageUrl: e.target.value })
                        }
                        placeholder="assets/Image/..."
                        className="flex-1 rounded-lg border px-2.5 py-1.5"
                        style={{
                          borderColor: "var(--border-subtle)",
                          backgroundColor: "var(--bg-surface)",
                        }}
                      />
                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-medium" style={{ borderColor: "var(--border-strong)" }}>
                        {uploadingId === project.id ? (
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
                            handleImageUpload(project.id, e.target.files?.[0])
                          }
                        />
                      </label>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <label className="space-y-1">
                      <span className="opacity-70">GitHub Code URL</span>
                      <input
                        type="text"
                        value={project.codeUrl}
                        onChange={(e) =>
                          patchProject(project.id, { codeUrl: e.target.value })
                        }
                        className="w-full rounded-lg border px-2.5 py-1.5"
                        style={{
                          borderColor: "var(--border-subtle)",
                          backgroundColor: "var(--bg-surface)",
                        }}
                      />
                    </label>
                    <label className="space-y-1">
                      <span className="opacity-70">Live Demo URL (optional)</span>
                      <input
                        type="text"
                        value={project.liveUrl || ""}
                        onChange={(e) =>
                          patchProject(project.id, { liveUrl: e.target.value })
                        }
                        className="w-full rounded-lg border px-2.5 py-1.5"
                        style={{
                          borderColor: "var(--border-subtle)",
                          backgroundColor: "var(--bg-surface)",
                        }}
                      />
                    </label>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
