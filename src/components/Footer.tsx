import { Lock } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";

export function Footer() {
  const { config, openAdmin } = usePortfolio();

  return (
    <footer
      className="border-t px-4 py-8 sm:px-8"
      style={{
        borderColor: "var(--border-subtle)",
        backgroundColor: "var(--bg-page)",
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
          © {config.site.copyrightYear} {config.site.footerText}
        </p>

        <div className="flex items-center gap-4">
          <span
            className="hidden font-mono text-xs sm:inline"
            style={{ color: "var(--text-secondary)" }}
          >
            Ctrl+Shift+A · Studio
          </span>
          <button
            type="button"
            onClick={() => openAdmin()}
            aria-label="Open Admin Studio"
            className="tactile-btn inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors hover:border-[var(--accent)]"
            style={{
              borderColor: "var(--border-subtle)",
              backgroundColor: "var(--bg-surface)",
              color: "var(--text-secondary)",
            }}
          >
            <Lock className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Admin</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
