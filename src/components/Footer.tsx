import { Lock } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";

export function Footer() {
  const { config, openAdmin } = usePortfolio();

  return (
    <footer
      className="border-t px-4 pb-28 pt-8 sm:px-6"
      style={{
        borderColor: "var(--border-subtle)",
        backgroundColor: "var(--bg-page)",
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="font-mono text-xs" style={{ color: "var(--text-secondary)" }}>
          © {config.site.copyrightYear} {config.site.footerText}
        </p>

        <div className="flex items-center gap-4">
          <span className="mono-tag hidden text-[10px] sm:inline">
            Ctrl+Shift+A · Studio
          </span>
          <button
            type="button"
            onClick={openAdmin}
            aria-label="Open Admin Studio"
            className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[11px] opacity-65 transition-opacity hover:opacity-100"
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
