import { Lock } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";

export function Footer() {
  const { config, openAdmin } = usePortfolio();

  return (
    <footer
      className="border-t px-4 py-8 sm:px-6"
      style={{
        borderColor: "var(--border-subtle)",
        backgroundColor: "color-mix(in srgb, var(--bg-page) 85%, transparent)",
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
          © {config.site.copyrightYear} {config.site.footerText}
        </p>

        <button
          type="button"
          onClick={openAdmin}
          title="Admin Studio (Ctrl+Shift+A)"
          aria-label="Open Admin Studio"
          className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] opacity-45 transition-opacity hover:opacity-100"
          style={{ color: "var(--text-secondary)" }}
        >
          <Lock className="h-3 w-3" />
          <span>Admin</span>
        </button>
      </div>
    </footer>
  );
}
