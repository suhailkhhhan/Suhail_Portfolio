import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { DEFAULT_PORTFOLIO_CONFIG } from "@/data/defaultConfig";
import { applyThemeToDocument } from "@/lib/theme";
import type { GitHubAuthInfo } from "@/lib/githubCms";
import type { PortfolioConfig } from "@/types/portfolio";

const DRAFT_STORAGE_KEY = "suhail_portfolio_admin_draft_v2";
const TOKEN_STORAGE_KEY = "suhail_portfolio_admin_gh_token";
const LOCAL_ADMIN_PIN_KEY = "suhail_portfolio_admin_local_pin";

interface PortfolioContextValue {
  config: PortfolioConfig;
  isLoadingConfig: boolean;
  isAdminOpen: boolean;
  isAdminUnlocked: boolean;
  hasUnsavedDraft: boolean;
  authMode: "github" | "local" | null;
  githubToken: string;
  githubUser: GitHubAuthInfo | null;
  openAdmin: () => void;
  closeAdmin: () => void;
  unlockWithGitHub: (token: string, info: GitHubAuthInfo, remember: boolean) => void;
  unlockLocalDraft: (pin: string) => void;
  lockAdmin: () => void;
  updateConfig: (updater: (prev: PortfolioConfig) => PortfolioConfig) => void;
  replaceConfig: (next: PortfolioConfig) => void;
  discardDraft: () => void;
  markPublished: (publishedConfig: PortfolioConfig) => void;
  liveBaseConfig: PortfolioConfig;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

function mergeWithDefaults(partial: Partial<PortfolioConfig>): PortfolioConfig {
  return {
    ...DEFAULT_PORTFOLIO_CONFIG,
    ...partial,
    site: { ...DEFAULT_PORTFOLIO_CONFIG.site, ...(partial.site || {}) },
    hero: { ...DEFAULT_PORTFOLIO_CONFIG.hero, ...(partial.hero || {}) },
    sections: {
      ...DEFAULT_PORTFOLIO_CONFIG.sections,
      ...(partial.sections || {}),
    },
    contact: {
      ...DEFAULT_PORTFOLIO_CONFIG.contact,
      ...(partial.contact || {}),
    },
    theme: {
      ...DEFAULT_PORTFOLIO_CONFIG.theme,
      ...(partial.theme || {}),
      animations: {
        ...DEFAULT_PORTFOLIO_CONFIG.theme.animations,
        ...(partial.theme?.animations || {}),
      },
    },
    projects: Array.isArray(partial.projects)
      ? partial.projects
      : DEFAULT_PORTFOLIO_CONFIG.projects,
    skills: Array.isArray(partial.skills)
      ? partial.skills
      : DEFAULT_PORTFOLIO_CONFIG.skills,
    workflow: Array.isArray(partial.workflow)
      ? partial.workflow
      : DEFAULT_PORTFOLIO_CONFIG.workflow,
    experience: Array.isArray(partial.experience)
      ? partial.experience
      : DEFAULT_PORTFOLIO_CONFIG.experience,
  };
}

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [liveBaseConfig, setLiveBaseConfig] = useState<PortfolioConfig>(
    DEFAULT_PORTFOLIO_CONFIG
  );
  const [config, setConfig] = useState<PortfolioConfig>(() => {
    try {
      const savedDraft = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (savedDraft) {
        return mergeWithDefaults(JSON.parse(savedDraft));
      }
    } catch {
      // ignore corrupted draft
    }
    return DEFAULT_PORTFOLIO_CONFIG;
  });
  const [isLoadingConfig, setIsLoadingConfig] = useState(true);
  const [hasUnsavedDraft, setHasUnsavedDraft] = useState<boolean>(() => {
    try {
      return Boolean(localStorage.getItem(DRAFT_STORAGE_KEY));
    } catch {
      return false;
    }
  });
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.location.hash === "#admin";
  });
  const [githubToken, setGithubToken] = useState<string>(() => {
    try {
      return localStorage.getItem(TOKEN_STORAGE_KEY) || "";
    } catch {
      return "";
    }
  });
  const [githubUser, setGithubUser] = useState<GitHubAuthInfo | null>(null);
  const [authMode, setAuthMode] = useState<"github" | "local" | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`./portfolio-config.json?t=${Date.now()}`, { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error("No external config");
        return res.json();
      })
      .then((remote) => {
        if (cancelled) return;
        const merged = mergeWithDefaults(remote);
        setLiveBaseConfig(merged);
        const hasDraft = Boolean(localStorage.getItem(DRAFT_STORAGE_KEY));
        if (!hasDraft) {
          setConfig(merged);
        }
      })
      .catch(() => {
        // Fallback to bundled DEFAULT_PORTFOLIO_CONFIG
      })
      .finally(() => {
        if (!cancelled) setIsLoadingConfig(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Apply theme & title dynamically whenever config changes
  useEffect(() => {
    applyThemeToDocument(config.theme);
    document.title = config.site.pageTitle || "Suhail Khan | Portfolio";
  }, [config.theme, config.site.pageTitle]);

  // Global keyboard shortcut Ctrl+Shift+A / Cmd+Shift+A + #admin hash listener
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "a") {
        e.preventDefault();
        setIsAdminOpen((open) => !open);
      }
    };
    const onHashChange = () => {
      if (window.location.hash === "#admin") {
        setIsAdminOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("hashchange", onHashChange);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  const persistDraft = useCallback((next: PortfolioConfig) => {
    try {
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(next));
      setHasUnsavedDraft(true);
    } catch {
      // ignore storage quota errors
    }
  }, []);

  const updateConfig = useCallback(
    (updater: (prev: PortfolioConfig) => PortfolioConfig) => {
      setConfig((prev) => {
        const next = updater(prev);
        persistDraft(next);
        return next;
      });
    },
    [persistDraft]
  );

  const replaceConfig = useCallback(
    (next: PortfolioConfig) => {
      const merged = mergeWithDefaults(next);
      setConfig(merged);
      persistDraft(merged);
    },
    [persistDraft]
  );

  const discardDraft = useCallback(() => {
    try {
      localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // ignore
    }
    setHasUnsavedDraft(false);
    setConfig(liveBaseConfig);
  }, [liveBaseConfig]);

  const markPublished = useCallback((publishedConfig: PortfolioConfig) => {
    try {
      localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // ignore
    }
    setHasUnsavedDraft(false);
    setLiveBaseConfig(publishedConfig);
    setConfig(publishedConfig);
  }, []);

  const unlockWithGitHub = useCallback(
    (token: string, info: GitHubAuthInfo, remember: boolean) => {
      setGithubToken(token);
      setGithubUser(info);
      setAuthMode("github");
      try {
        if (remember) localStorage.setItem(TOKEN_STORAGE_KEY, token);
        else localStorage.removeItem(TOKEN_STORAGE_KEY);
      } catch {
        // ignore
      }
    },
    []
  );

  const unlockLocalDraft = useCallback((pin: string) => {
    try {
      localStorage.setItem(LOCAL_ADMIN_PIN_KEY, pin || "local");
    } catch {
      // ignore
    }
    setAuthMode("local");
  }, []);

  const lockAdmin = useCallback(() => {
    setAuthMode(null);
    setGithubUser(null);
  }, []);

  const openAdmin = useCallback(() => setIsAdminOpen(true), []);
  const closeAdmin = useCallback(() => {
    setIsAdminOpen(false);
    if (window.location.hash === "#admin") {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }, []);

  const value = useMemo<PortfolioContextValue>(
    () => ({
      config,
      isLoadingConfig,
      isAdminOpen,
      isAdminUnlocked: authMode !== null,
      hasUnsavedDraft,
      authMode,
      githubToken,
      githubUser,
      openAdmin,
      closeAdmin,
      unlockWithGitHub,
      unlockLocalDraft,
      lockAdmin,
      updateConfig,
      replaceConfig,
      discardDraft,
      markPublished,
      liveBaseConfig,
    }),
    [
      config,
      isLoadingConfig,
      isAdminOpen,
      authMode,
      hasUnsavedDraft,
      githubToken,
      githubUser,
      openAdmin,
      closeAdmin,
      unlockWithGitHub,
      unlockLocalDraft,
      lockAdmin,
      updateConfig,
      replaceConfig,
      discardDraft,
      markPublished,
      liveBaseConfig,
    ]
  );

  return (
    <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used inside PortfolioProvider");
  }
  return ctx;
}
