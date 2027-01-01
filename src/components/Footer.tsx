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
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="font-mono text-xs" style={{ color: "var(--text-secondary)" }}>
          © {config.site.copyrightYear} {config.site.footerText}
        </p>

        <div className="flex items-center gap-4">
          <span className="mono-tag hidden text-[10px] sm:inline">
            Ctrl+Shift+A · Admin Studio
          </span>
          <button
            type="button"
            onClick={() => openAdmin()}
            aria-label="Open Admin Studio"
            className="tactile-btn inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] opacity-70 transition-opacity hover:opacity-100"
            style={{
              borderColor: "var(--border-subtle)",
              color: "var(--text-secondary)",
            }}
          >
            <Lock className="h-3 w-3" />
            <span>Admin</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
