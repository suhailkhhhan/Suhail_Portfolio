import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { DEFAULT_PORTFOLIO_CONFIG } from "@/data/defaultConfig";
import type { GitHubAuthInfo } from "@/lib/githubCms";
import { applyThemeToDocument } from "@/lib/theme";
import type { PortfolioConfig } from "@/types/portfolio";

const DRAFT_STORAGE_KEY = "suhail_portfolio_admin_draft_v5";
const TOKEN_STORAGE_KEY = "suhail_portfolio_admin_gh_token";
const LOCAL_ADMIN_KEY = "suhail_portfolio_admin_local_unlocked";

export type StudioTabId =
  | "theme"
  | "layout"
  | "hero"
  | "experience"
  | "projects"
  | "skills"
  | "contact";

interface PortfolioContextValue {
  config: PortfolioConfig;
  isLoadingConfig: boolean;
  isAdminOpen: boolean;
  isAdminPeeking: boolean;
  setIsAdminPeeking: (peeking: boolean) => void;
  activeStudioTab: StudioTabId;
  setActiveStudioTab: (tab: StudioTabId) => void;
  isAdminUnlocked: boolean;
  hasUnsavedDraft: boolean;
  authMode: "github" | "local" | null;
  githubToken: string;
  githubUser: GitHubAuthInfo | null;
  openAdmin: (tab?: StudioTabId) => void;
  closeAdmin: () => void;
  unlockWithGitHub: (
    token: string,
    info: GitHubAuthInfo,
    remember: boolean
  ) => void;
  unlockLocalDraft: () => void;
  lockAdmin: () => void;
  updateConfig: (updater: (prev: PortfolioConfig) => PortfolioConfig) => void;
  replaceConfig: (next: PortfolioConfig) => void;
  discardDraft: () => void;
  markPublished: (publishedConfig: PortfolioConfig) => void;
  liveBaseConfig: PortfolioConfig;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

function mergeWithDefaults(partial: Partial<PortfolioConfig>): PortfolioConfig {
  if (partial.version !== DEFAULT_PORTFOLIO_CONFIG.version) {
    return DEFAULT_PORTFOLIO_CONFIG;
  }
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
    experience: Array.isArray(partial.experience)
      ? partial.experience
      : DEFAULT_PORTFOLIO_CONFIG.experience,
    projects: Array.isArray(partial.projects)
      ? partial.projects
      : DEFAULT_PORTFOLIO_CONFIG.projects,
    skillGroups: Array.isArray(partial.skillGroups)
      ? partial.skillGroups
      : DEFAULT_PORTFOLIO_CONFIG.skillGroups,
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
      // ignore storage errors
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
  const [isAdminPeeking, setIsAdminPeeking] = useState<boolean>(false);
  const [activeStudioTab, setActiveStudioTab] = useState<StudioTabId>("theme");
  const [githubToken, setGithubToken] = useState<string>(() => {
    try {
      return (
        sessionStorage.getItem(TOKEN_STORAGE_KEY) ||
        localStorage.getItem(TOKEN_STORAGE_KEY) ||
        ""
      );
    } catch {
      return "";
    }
  });
  const [githubUser, setGithubUser] = useState<GitHubAuthInfo | null>(null);
  const [authMode, setAuthMode] = useState<"github" | "local" | null>(() => {
    try {
      return localStorage.getItem(LOCAL_ADMIN_KEY) === "1" ? "local" : null;
    } catch {
      return null;
    }
  });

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
        // Fallback to DEFAULT_PORTFOLIO_CONFIG
      })
      .finally(() => {
        if (!cancelled) setIsLoadingConfig(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    applyThemeToDocument(config.theme);
    document.title = config.site.pageTitle || "Suhail Khan — AI Engineer";
  }, [config.theme, config.site.pageTitle]);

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
      // ignore quota errors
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
        localStorage.removeItem(LOCAL_ADMIN_KEY);
        if (remember) {
          localStorage.setItem(TOKEN_STORAGE_KEY, token);
          sessionStorage.removeItem(TOKEN_STORAGE_KEY);
        } else {
          sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
          localStorage.removeItem(TOKEN_STORAGE_KEY);
        }
      } catch {
        // ignore
      }
    },
    []
  );

  const unlockLocalDraft = useCallback(() => {
    try {
      localStorage.setItem(LOCAL_ADMIN_KEY, "1");
    } catch {
      // ignore
    }
    setAuthMode("local");
  }, []);

  const lockAdmin = useCallback(() => {
    try {
      localStorage.removeItem(LOCAL_ADMIN_KEY);
      sessionStorage.removeItem(TOKEN_STORAGE_KEY);
      const savedLocal = localStorage.getItem(TOKEN_STORAGE_KEY);
      if (!savedLocal) {
        setGithubToken("");
      }
    } catch {
      // ignore
    }
    setAuthMode(null);
    setGithubUser(null);
    setIsAdminPeeking(false);
  }, []);

  const openAdmin = useCallback((tab?: StudioTabId) => {
    setIsAdminPeeking(false);
    if (tab) setActiveStudioTab(tab);
    setIsAdminOpen(true);
  }, []);

  const closeAdmin = useCallback(() => {
    setIsAdminPeeking(false);
    setIsAdminOpen(false);
    if (window.location.hash === "#admin") {
      history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }
  }, []);

  const value = useMemo<PortfolioContextValue>(
    () => ({
      config,
      isLoadingConfig,
      isAdminOpen,
      isAdminPeeking,
      setIsAdminPeeking,
      activeStudioTab,
      setActiveStudioTab,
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
      isAdminPeeking,
      activeStudioTab,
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
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used inside PortfolioProvider");
  }
  return ctx;
}
