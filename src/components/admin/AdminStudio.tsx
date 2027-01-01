import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Briefcase,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Eye,
  KeyRound,
  Layers,
  Loader2,
  Lock,
  LogOut,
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
  AdminSectionsContactTab,
  AdminSkillsTab,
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

type StudioTab =
  | "theme"
  | "hero"
  | "experience"
  | "projects"
  | "skills"
  | "sections";

const NAV_ITEMS: { id: StudioTab; label: string; icon: typeof Palette }[] = [
  { id: "theme", label: "Appearance", icon: Palette },
  { id: "hero", label: "Identity & Hero", icon: User },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "projects", label: "Systems", icon: Cpu },
  { id: "skills", label: "Capabilities", icon: Wrench },
  { id: "sections", label: "A–Z & Backup", icon: Layers },
];

const APPLE_SPRING = {
  type: "spring" as const,
  stiffness: 380,
  damping: 32,
  mass: 0.8,
};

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
  const [peeking, setPeeking] = useState(false);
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
        if (peeking) setPeeking(false);
        else closeAdmin();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isAdminOpen, peeking, closeAdmin]);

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

  // Compact floating pill while peeking at the live site
  if (peeking && isAdminUnlocked) {
    return (
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-2xl border px-3 py-2 shadow-2xl apple-glass">
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: "var(--accent)" }}
        />
        <span className="font-mono text-[11px]">Live Preview</span>
        <button
          type="button"
          onClick={() => setPeeking(false)}
          className="tactile-btn inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold"
          style={{
            backgroundColor: "var(--accent)",
            color: "var(--accent-ink)",
          }}
        >
          <SlidersHorizontal className="h-3 w-3" />
          <span>Resume Studio</span>
        </button>
      </div>
    );
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        onClick={closeAdmin}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 backdrop-blur-md sm:p-6"
      >
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio Admin Studio"
          initial={{ opacity: 0, scale: 0.97, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 8 }}
          transition={APPLE_SPRING}
          onClick={(e) => e.stopPropagation()}
          className="apple-glass flex h-[min(86vh,740px)] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
          style={{
            borderColor: "var(--border-strong)",
            backgroundColor:
              "color-mix(in srgb, var(--bg-surface) 95%, transparent)",
          }}
        >
          {/* Window Chrome Header */}
          <div
            className="flex items-center justify-between border-b px-5 py-3.5"
            style={{ borderColor: "var(--border-subtle)" }}
          >
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={closeAdmin}
                  aria-label="Close Studio"
                  className="h-3 w-3 rounded-full bg-[#ff5f57] transition-opacity hover:opacity-80"
                />
                <button
                  type="button"
                  onClick={() => isAdminUnlocked && setPeeking(true)}
                  aria-label="Peek Live Site"
                  className="h-3 w-3 rounded-full bg-[#febc2e] transition-opacity hover:opacity-80"
                />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              </div>

              <div className="h-4 w-px" style={{ backgroundColor: "var(--border-subtle)" }} />

              <div>
                <span className="text-xs font-semibold">Portfolio Studio</span>
                <span
                  className="ml-2 font-mono text-[10px]"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {isAdminUnlocked
                    ? authMode === "github" && githubUser
                      ? `@${githubUser.login} · GitHub CMS`
                      : "Local Draft Mode"
                    : "Locked"}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {isAdminUnlocked && (
                <>
                  <button
                    type="button"
                    onClick={() => setPeeking(true)}
                    className="tactile-btn inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-medium"
                    style={{
                      borderColor: "var(--border-subtle)",
                      backgroundColor: "var(--bg-page)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    <Eye className="h-3 w-3" />
                    <span className="hidden sm:inline">Peek Site</span>
                  </button>
                  <button
                    type="button"
                    onClick={lockAdmin}
                    className="tactile-btn inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-medium"
                    style={{
                      borderColor: "var(--border-subtle)",
                      backgroundColor: "var(--bg-page)",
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
                className="tactile-btn inline-flex h-7 w-7 items-center justify-center rounded-lg border"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-page)",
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
              <div className="precision-card w-full max-w-md p-6 sm:p-7">
                <div className="flex items-center gap-2.5">
                  <Lock className="h-4 w-4" style={{ color: "var(--accent)" }} />
                  <h2 className="text-base font-semibold">Admin Access</h2>
                </div>
                <p
                  className="mt-2 text-xs leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Authenticate with a GitHub Fine-Grained Personal Access Token
                  (<strong>Contents: Read &amp; Write</strong> on{" "}
                  <code>
                    {REPO_OWNER}/{REPO_NAME}
                  </code>
                  ) to edit and publish live to GitHub Pages.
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
                        : "Unlock with GitHub"}
                    </span>
                  </button>
                </form>

                <div
                  className="mt-5 border-t pt-4"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  <button
                    type="button"
                    onClick={() => unlockLocalDraft("local")}
                    className="tactile-btn inline-flex w-full items-center justify-center rounded-lg border px-4 py-2 text-xs font-medium"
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
            /* Linear Two-Pane Settings Layout */
            <div className="flex min-h-0 flex-1 flex-col md:flex-row">
              {/* Left Sidebar Navigation */}
              <aside
                className="flex shrink-0 gap-1 overflow-x-auto border-b p-2.5 md:w-52 md:flex-col md:border-b-0 md:border-r md:p-3"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-page)",
                }}
              >
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active = tab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTab(item.id)}
                      className="flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors"
                      style={{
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

              {/* Right Content Pane */}
              <div className="flex min-h-0 flex-1 flex-col">
                <div className="flex-1 overflow-y-auto p-5 sm:p-6">
                  {tab === "theme" && <AdminThemeTab />}
                  {tab === "hero" && <AdminHeroTab />}
                  {tab === "experience" && <AdminExperienceTab />}
                  {tab === "projects" && <AdminProjectsTab />}
                  {tab === "skills" && <AdminSkillsTab />}
                  {tab === "sections" && <AdminSectionsContactTab />}
                </div>

                {/* Bottom Publish Bar */}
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
