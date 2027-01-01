import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  KeyRound,
  Layers,
  Loader2,
  Lock,
  LogOut,
  Palette,
  Rocket,
  RotateCcw,
  Sparkles,
  User,
  Wrench,
  X,
} from "lucide-react";
import {
  AdminHeroTab,
  AdminSectionsContactTab,
  AdminSkillsExperienceTab,
} from "@/components/admin/AdminContentTabs";
import { AdminProjectsTab } from "@/components/admin/AdminProjectsTab";
import { AdminThemeTab } from "@/components/admin/AdminThemeTab";
import { usePortfolio } from "@/context/PortfolioContext";
import {
  REPO_NAME,
  REPO_OWNER,
  publishPortfolioConfig,
  verifyAdminToken,
} from "@/lib/githubCms";

type StudioTab = "theme" | "hero" | "projects" | "skills" | "sections";

export function AdminStudio() {
  const {
    config,
    isAdminOpen,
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

  const [tab, setTab] = useState<StudioTab>("theme");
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
      if (e.key === "Escape" && isAdminOpen) closeAdmin();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isAdminOpen, closeAdmin]);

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

  return (
    <AnimatePresence>
      {isAdminOpen && (
        <motion.aside
          aria-label="Admin Portfolio Studio"
          initial={{ x: "100%", opacity: 0.6 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: "100%", opacity: 0.6 }}
          transition={{ type: "spring", bounce: 0, duration: 0.36 }}
          className="apple-glass-bar fixed inset-y-0 right-0 z-50 flex w-full max-w-[540px] flex-col border-l shadow-2xl"
          style={{
            borderColor: "var(--border-strong)",
            backgroundColor:
              "color-mix(in srgb, var(--bg-surface) 92%, transparent)",
          }}
        >
          {/* Studio Header */}
          <div
            className="flex items-center justify-between border-b px-5 py-4"
            style={{ borderColor: "var(--border-subtle)" }}
          >
            <div className="flex items-center gap-3">
              <div
                className="flex h-9 w-9 items-center justify-center rounded-xl border"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor:
                    "color-mix(in srgb, var(--accent) 16%, var(--bg-page))",
                  color: "var(--accent)",
                }}
              >
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-sm font-semibold">
                  Portfolio Admin Studio
                </h2>
                <p
                  className="mono-label text-[10px]"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {isAdminUnlocked
                    ? authMode === "github" && githubUser
                      ? `@${githubUser.login} · GitHub CMS`
                      : "Local Preview Mode"
                    : "Admin Authentication Required"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {isAdminUnlocked && (
                <button
                  type="button"
                  onClick={lockAdmin}
                  title="Lock Admin Studio"
                  className="tactile-btn inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-page)",
                    color: "var(--text-secondary)",
                  }}
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Lock</span>
                </button>
              )}
              <button
                type="button"
                onClick={closeAdmin}
                aria-label="Close Admin Studio"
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
          </div>

          {!isAdminUnlocked ? (
            /* Auth Gate */
            <div className="flex-1 overflow-y-auto p-6">
              <div className="graphite-panel p-6">
                <div className="graphite-liner" />
                <div className="flex items-center gap-2.5">
                  <Lock
                    className="h-4 w-4"
                    style={{ color: "var(--accent)" }}
                  />
                  <h3 className="text-base font-semibold">
                    Owner Access Only
                  </h3>
                </div>
                <p
                  className="mt-2 text-xs leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Sign in with a GitHub Fine-Grained Personal Access Token that
                  has <strong>Contents: Read &amp; Write</strong> on{" "}
                  <code>
                    {REPO_OWNER}/{REPO_NAME}
                  </code>
                  . Every edit previews live and publishes directly to GitHub
                  Pages—never stored in source code.
                </p>

                <form onSubmit={handleGitHubUnlock} className="mt-5 space-y-4">
                  <label className="block space-y-1.5 text-xs">
                    <span className="mono-label text-[10px]">
                      GitHub Personal Access Token
                    </span>
                    <div className="relative">
                      <KeyRound className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 opacity-50" />
                      <input
                        type="password"
                        value={tokenInput}
                        onChange={(e) => setTokenInput(e.target.value)}
                        placeholder="github_pat_... or ghp_..."
                        required
                        className="w-full rounded-xl border py-2.5 pl-9 pr-3 text-xs focus:outline-none"
                        style={{
                          borderColor: "var(--border-subtle)",
                          backgroundColor: "var(--bg-page)",
                          color: "var(--text-primary)",
                        }}
                      />
                    </div>
                  </label>

                  <label className="flex items-center gap-2 text-xs">
                    <input
                      type="checkbox"
                      checked={rememberToken}
                      onChange={(e) => setRememberToken(e.target.checked)}
                      className="h-4 w-4 accent-[var(--accent)]"
                    />
                    <span style={{ color: "var(--text-secondary)" }}>
                      Remember token in this browser only
                    </span>
                  </label>

                  {authError && (
                    <p className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-400">
                      {authError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={verifying}
                    className="tactile-btn inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
                    style={{
                      backgroundColor: "var(--accent)",
                      color: "#06100c",
                    }}
                  >
                    {verifying && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                    <span>
                      {verifying
                        ? "Verifying Repo Permissions..."
                        : "Unlock Admin Studio"}
                    </span>
                  </button>
                </form>

                <div
                  className="mt-6 border-t pt-5"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  <p
                    className="text-xs"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Want to customize &amp; export JSON locally without a token?
                  </p>
                  <button
                    type="button"
                    onClick={() => unlockLocalDraft("local")}
                    className="tactile-btn mt-2.5 inline-flex w-full items-center justify-center rounded-xl border px-4 py-2 text-xs font-medium"
                    style={{
                      borderColor: "var(--border-strong)",
                      backgroundColor: "var(--bg-page)",
                    }}
                  >
                    Open in Local Preview Mode
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Unlocked Full A-Z Editor */
            <>
              {/* Tab bar */}
              <div
                className="grid grid-cols-5 gap-1 border-b px-4 py-2.5"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                {(
                  [
                    { id: "theme", label: "Theme", icon: Palette },
                    { id: "hero", label: "Hero", icon: User },
                    { id: "projects", label: "Projects", icon: FolderGit2 },
                    { id: "skills", label: "Skills", icon: Wrench },
                    { id: "sections", label: "A–Z", icon: Layers },
                  ] as const
                ).map((t) => {
                  const Icon = t.icon;
                  const active = tab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTab(t.id)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl px-2 py-1.5 text-xs font-medium transition-colors"
                      style={{
                        backgroundColor: active
                          ? "color-mix(in srgb, var(--accent) 16%, var(--bg-page))"
                          : "transparent",
                        color: active
                          ? "var(--accent)"
                          : "var(--text-secondary)",
                      }}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{t.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Tab body */}
              <div className="flex-1 overflow-y-auto p-5">
                {tab === "theme" && <AdminThemeTab />}
                {tab === "hero" && <AdminHeroTab />}
                {tab === "projects" && <AdminProjectsTab />}
                {tab === "skills" && <AdminSkillsExperienceTab />}
                {tab === "sections" && <AdminSectionsContactTab />}
              </div>

              {/* Publish Bar */}
              <div
                className="space-y-2.5 border-t px-5 py-4"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-page)",
                }}
              >
                {publishResult && (
                  <div className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-400">
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Published ({publishResult.commitSha}). Deploying Pages…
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
                  <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-400">
                    {publishError}
                  </p>
                )}

                <div className="flex items-center gap-2">
                  {hasUnsavedDraft && (
                    <button
                      type="button"
                      onClick={discardDraft}
                      className="tactile-btn inline-flex items-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-medium"
                      style={{
                        borderColor: "var(--border-strong)",
                        color: "var(--text-secondary)",
                      }}
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Discard Draft</span>
                    </button>
                  )}

                  {authMode === "github" ? (
                    <button
                      type="button"
                      disabled={publishing}
                      onClick={handlePublishLive}
                      className="tactile-btn inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold shadow-lg"
                      style={{
                        backgroundColor: "var(--accent)",
                        color: "#06100c",
                      }}
                    >
                      {publishing ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Rocket className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {publishing
                          ? "Pushing to GitHub..."
                          : "Save & Publish Live to GitHub"}
                      </span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={lockAdmin}
                      className="tactile-btn inline-flex flex-1 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold"
                      style={{
                        borderColor: "var(--accent)",
                        color: "var(--accent)",
                      }}
                    >
                      <KeyRound className="h-3.5 w-3.5" />
                      <span>Connect GitHub Token to Publish Live</span>
                    </button>
                  )}
                </div>
              </div>
            </>
          )}
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
