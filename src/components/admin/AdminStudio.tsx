import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Briefcase,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Eye,
  KeyRound,
  LayoutGrid,
  Loader2,
  Lock,
  LogOut,
  Mail,
  Palette,
  Rocket,
  RotateCcw,
  SlidersHorizontal,
  User,
  Wrench,
  X,
} from "lucide-react";
import {
  AdminExperienceTab,
  AdminHeroTab,
  AdminLayoutTab,
  AdminSectionsContactTab,
  AdminSkillsTab,
} from "@/components/admin/AdminContentTabs";
import { AdminProjectsTab } from "@/components/admin/AdminProjectsTab";
import { AdminThemeTab } from "@/components/admin/AdminThemeTab";
import { type StudioTabId, usePortfolio } from "@/context/PortfolioContext";
import {
  REPO_NAME,
  REPO_OWNER,
  publishPortfolioConfig,
  verifyAdminToken,
} from "@/lib/githubCms";

const NAV_ITEMS: { id: StudioTabId; label: string; icon: typeof Palette }[] = [
  { id: "theme", label: "Theme & Motion", icon: Palette },
  { id: "layout", label: "Nav & Layout", icon: LayoutGrid },
  { id: "hero", label: "Hero & Resume", icon: User },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "projects", label: "Projects", icon: Cpu },
  { id: "skills", label: "Skills", icon: Wrench },
  { id: "contact", label: "Contact & JSON", icon: Mail },
];

const KINETIC_EASE = [0.22, 1, 0.36, 1] as const;

export function AdminStudio() {
  const {
    config,
    isAdminOpen,
    isAdminPeeking,
    setIsAdminPeeking,
    activeStudioTab,
    setActiveStudioTab,
    isAdminUnlocked,
    hasUnsavedDraft,
    authMode,
    githubToken,
    githubUser,
    closeAdmin,
    unlockWithGitHub,
    unlockLocalDraft,
    lockAdmin,
    discardDraft,
    markPublished,
  } = usePortfolio();

  const [tokenInput, setTokenInput] = useState(githubToken);
  const [rememberToken, setRememberToken] = useState(true);
  const [verifying, setVerifying] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [publishing, setPublishing] = useState(false);
  const [publishResult, setPublishResult] = useState<{
    commitSha: string;
    htmlUrl: string;
  } | null>(null);
  const [publishError, setPublishError] = useState<string | null>(null);

  useEffect(() => {
    setTokenInput(githubToken);
  }, [githubToken]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isAdminOpen) {
        if (isAdminPeeking) setIsAdminPeeking(false);
        else closeAdmin();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isAdminOpen, isAdminPeeking, setIsAdminPeeking, closeAdmin]);

  const handleGitHubUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tokenInput.trim()) return;
    setVerifying(true);
    setAuthError(null);
    try {
      const info = await verifyAdminToken(tokenInput);
      unlockWithGitHub(tokenInput.trim(), info, rememberToken);
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : "Unable to verify GitHub token."
      );
    } finally {
      setVerifying(false);
    }
  };

  const handlePublishLive = async () => {
    if (!githubToken || authMode !== "github") return;
    setPublishing(true);
    setPublishError(null);
    setPublishResult(null);
    try {
      const res = await publishPortfolioConfig(config, githubToken);
      markPublished({ ...config, updatedAt: new Date().toISOString() });
      setPublishResult(res);
    } catch (err) {
      setPublishError(
        err instanceof Error ? err.message : "Failed to publish to GitHub."
      );
    } finally {
      setPublishing(false);
    }
  };

  if (!isAdminOpen) return null;

  if (isAdminPeeking && isAdminUnlocked) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <div
          className="cinema-surface flex items-center gap-3 px-3.5 py-2.5 shadow-2xl"
          style={{ borderColor: "var(--border-strong)" }}
        >
          <span
            className="h-2 w-2 shrink-0 rounded-sm"
            style={{ backgroundColor: "var(--accent)" }}
          />
          <span className="whitespace-nowrap font-mono text-[11px] uppercase tracking-wider">
            Live Preview
          </span>
          <button
            type="button"
            onClick={() => setIsAdminPeeking(false)}
            className="tactile-btn inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1 text-xs font-semibold"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--accent-ink)",
            }}
          >
            <SlidersHorizontal className="h-3 w-3" />
            <span>Resume Studio</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.16, ease: KINETIC_EASE }}
        onClick={closeAdmin}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6"
      >
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio Admin Studio"
          initial={{ opacity: 0, scale: 0.98, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: 6 }}
          transition={{ duration: 0.2, ease: KINETIC_EASE }}
          onClick={(e) => e.stopPropagation()}
          className="cinema-surface flex h-[min(88vh,780px)] w-full max-w-5xl flex-col overflow-hidden"
          style={{
            borderColor: "var(--border-strong)",
            backgroundColor: "var(--bg-surface)",
          }}
        >
          {/* Precision Studio Header */}
          <div
            className="flex items-center justify-between border-b px-5 py-3.5"
            style={{
              borderColor: "var(--border-subtle)",
              backgroundColor: "var(--bg-page)",
            }}
          >
            <div className="flex items-center gap-3">
              <span
                className="h-2.5 w-2.5 rounded-sm"
                style={{ backgroundColor: "var(--accent)" }}
              />
              <span className="font-display text-xs font-bold tracking-wider uppercase">
                Portfolio Studio
              </span>
              <span
                className="hidden h-3.5 w-px sm:inline-block"
                style={{ backgroundColor: "var(--border-subtle)" }}
              />
              <span
                className="hidden font-mono text-[10px] sm:inline"
                style={{ color: "var(--text-secondary)" }}
              >
                {isAdminUnlocked
                  ? authMode === "github" && githubUser
                    ? `@${githubUser.login} · GitHub CMS`
                    : "Local Draft Mode · Instant Preview"
                  : "Authentication Required"}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {isAdminUnlocked && (
                <>
                  <button
                    type="button"
                    onClick={() => setIsAdminPeeking(true)}
                    className="tactile-btn inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium"
                    style={{
                      borderColor: "var(--border-subtle)",
                      backgroundColor: "var(--bg-surface)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    <Eye className="h-3 w-3" />
                    <span className="hidden sm:inline">Peek Site</span>
                  </button>
                  <button
                    type="button"
                    onClick={lockAdmin}
                    className="tactile-btn inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium"
                    style={{
                      borderColor: "var(--border-subtle)",
                      backgroundColor: "var(--bg-surface)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    <LogOut className="h-3 w-3" />
                    <span className="hidden sm:inline">Lock</span>
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={closeAdmin}
                aria-label="Close Admin Studio"
                className="tactile-btn inline-flex h-7 w-7 items-center justify-center rounded-md border"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-surface)",
                  color: "var(--text-primary)",
                }}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {!isAdminUnlocked ? (
            /* Auth Gate */
            <div className="flex flex-1 items-center justify-center overflow-y-auto p-6">
              <div className="cinema-surface w-full max-w-md p-6 sm:p-7">
                <div className="flex items-center gap-2.5">
                  <Lock className="h-4 w-4" style={{ color: "var(--accent)" }} />
                  <h2 className="text-base font-semibold">Admin CMS Unlock</h2>
                </div>
                <p
                  className="mt-2 text-xs leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Connect a GitHub Fine-Grained Token with{" "}
                  <strong>Contents: Read &amp; Write</strong> on{" "}
                  <code>
                    {REPO_OWNER}/{REPO_NAME}
                  </code>{" "}
                  to edit and commit live to GitHub Pages, or open Local Preview
                  Mode for immediate testing &amp; JSON export.
                </p>

                <form onSubmit={handleGitHubUnlock} className="mt-5 space-y-4">
                  <label className="block space-y-1.5">
                    <span
                      className="block text-[11px] font-medium"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      GitHub Personal Access Token
                    </span>
                    <div className="relative">
                      <KeyRound className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 opacity-50" />
                      <input
                        type="password"
                        value={tokenInput}
                        onChange={(e) => setTokenInput(e.target.value)}
                        placeholder="github_pat_... or ghp_..."
                        required
                        className="w-full rounded-lg border py-2 pl-9 pr-3 text-xs focus:border-[var(--accent)] focus:outline-none"
                        style={{
                          borderColor: "var(--border-subtle)",
                          backgroundColor: "var(--bg-page)",
                          color: "var(--text-primary)",
                        }}
                      />
                    </div>
                  </label>

                  <label className="flex cursor-pointer items-center gap-2 text-xs">
                    <input
                      type="checkbox"
                      checked={rememberToken}
                      onChange={(e) => setRememberToken(e.target.checked)}
                      className="h-3.5 w-3.5 accent-[var(--accent)]"
                    />
                    <span style={{ color: "var(--text-secondary)" }}>
                      Remember token in this browser
                    </span>
                  </label>

                  {authError && (
                    <p className="rounded-lg border border-red-500/30 bg-red-500/10 p-2.5 text-xs text-red-400">
                      {authError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={verifying}
                    className="tactile-btn inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold"
                    style={{
                      backgroundColor: "var(--accent)",
                      color: "var(--accent-ink)",
                    }}
                  >
                    {verifying && (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    )}
                    <span>
                      {verifying
                        ? "Verifying Repo Access..."
                        : "Unlock & Publish to GitHub"}
                    </span>
                  </button>
                </form>

                <div
                  className="mt-5 border-t pt-4"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  <button
                    type="button"
                    onClick={() => unlockLocalDraft()}
                    className="tactile-btn inline-flex w-full items-center justify-center rounded-lg border px-4 py-2 text-xs font-medium"
                    style={{
                      borderColor: "var(--border-strong)",
                      backgroundColor: "var(--bg-page)",
                    }}
                  >
                    Open in Local Preview Mode (Edit Everything A–Z)
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Two-Pane A-Z Editor Workspace */
            <div className="flex min-h-0 flex-1 flex-col md:flex-row">
              <aside
                className="flex shrink-0 gap-1 overflow-x-auto border-b p-2.5 md:w-52 md:flex-col md:border-b-0 md:border-r md:p-3"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-page)",
                }}
              >
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active = activeStudioTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveStudioTab(item.id)}
                      className="flex shrink-0 items-center gap-2.5 rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors"
                      style={{
                        borderColor: active
                          ? "var(--border-strong)"
                          : "transparent",
                        backgroundColor: active
                          ? "var(--bg-elevated)"
                          : "transparent",
                        color: active
                          ? "var(--text-primary)"
                          : "var(--text-secondary)",
                      }}
                    >
                      <Icon
                        className="h-3.5 w-3.5 shrink-0"
                        style={{
                          color: active
                            ? "var(--accent)"
                            : "var(--text-secondary)",
                        }}
                      />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </aside>

              <div className="flex min-h-0 flex-1 flex-col">
                <div className="flex-1 overflow-y-auto p-5 sm:p-6">
                  {activeStudioTab === "theme" && <AdminThemeTab />}
                  {activeStudioTab === "layout" && <AdminLayoutTab />}
                  {activeStudioTab === "hero" && <AdminHeroTab />}
                  {activeStudioTab === "experience" && <AdminExperienceTab />}
                  {activeStudioTab === "projects" && <AdminProjectsTab />}
                  {activeStudioTab === "skills" && <AdminSkillsTab />}
                  {activeStudioTab === "contact" && <AdminSectionsContactTab />}
                </div>

                {/* Bottom Action & Publish Bar */}
                <div
                  className="space-y-2 border-t px-5 py-3.5"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-page)",
                  }}
                >
                  {publishResult && (
                    <div className="flex items-center justify-between rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-400">
                      <span className="flex items-center gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Published ({publishResult.commitSha}). GitHub Pages
                        deploying…
                      </span>
                      <a
                        href={publishResult.htmlUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 underline"
                      >
                        Commit <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  )}

                  {publishError && (
                    <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-400">
                      {publishError}
                    </p>
                  )}

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {hasUnsavedDraft && (
                        <button
                          type="button"
                          onClick={discardDraft}
                          className="tactile-btn inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium"
                          style={{
                            borderColor: "var(--border-strong)",
                            color: "var(--text-secondary)",
                          }}
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          <span>Discard Draft</span>
                        </button>
                      )}
                    </div>

                    {authMode === "github" ? (
                      <button
                        type="button"
                        disabled={publishing}
                        onClick={handlePublishLive}
                        className="tactile-btn inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold"
                        style={{
                          backgroundColor: "var(--accent)",
                          color: "var(--accent-ink)",
                        }}
                      >
                        {publishing ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Rocket className="h-3.5 w-3.5" />
                        )}
                        <span>
                          {publishing ? "Publishing..." : "Publish Live"}
                        </span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={lockAdmin}
                        className="tactile-btn inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium"
                        style={{
                          borderColor: "var(--accent)",
                          color: "var(--accent)",
                        }}
                      >
                        <KeyRound className="h-3.5 w-3.5" />
                        <span>Connect GitHub Token to Publish</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
