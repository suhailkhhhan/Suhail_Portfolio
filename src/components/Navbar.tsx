import { useEffect, useState } from "react";
import { Menu, SlidersHorizontal, X } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";

export function Navbar() {
  const { config, isAdminUnlocked, hasUnsavedDraft, openAdmin } =
    usePortfolio();
  const [activeHref, setActiveHref] = useState<string>("#home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const ids = [
      "home",
      ...config.site.navItems.map((n) => n.href.replace("#", "")),
    ];
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY + 140;
      let current = "#home";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) {
          current = `#${id}`;
        }
      }
      setActiveHref(current);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => window.removeEventListener("scroll", onScroll);
  }, [config.site.navItems]);

  return (
    <header
      className="fixed inset-x-0 top-0 z-40 border-b"
      style={{
        borderColor: "var(--border-subtle)",
        backgroundColor: "var(--bg-page)",
      }}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-8"
      >
        <a
          href="#home"
          className="flex items-center gap-3 transition-opacity hover:opacity-85"
        >
          <span
            className="h-2.5 w-2.5 rounded-sm"
            style={{ backgroundColor: "var(--accent)" }}
          />
          <span className="flex items-baseline gap-2.5">
            <span
              className="whitespace-nowrap font-display text-sm font-bold tracking-wider uppercase"
              style={{ color: "var(--text-primary)" }}
            >
              {config.site.brandName}
            </span>
            <span className="mono-tag hidden whitespace-nowrap text-[10px] xl:inline">
              // {config.site.brandTag}
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-5 md:flex lg:gap-7">
          {config.site.navItems.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setActiveHref(item.href)}
                className="relative whitespace-nowrap py-4 text-xs font-medium tracking-wide uppercase transition-colors"
                style={{
                  color: isActive
                    ? "var(--text-primary)"
                    : "var(--text-secondary)",
                }}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute inset-x-0 bottom-0 h-[2px]"
                    style={{ backgroundColor: "var(--accent)" }}
                  />
                )}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openAdmin()}
            aria-label="Open Admin Settings Studio"
            title="Admin Settings (Ctrl+Shift+A)"
            className="tactile-btn inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border px-2.5 py-1.5 font-mono text-[11px] font-medium"
            style={{
              borderColor:
                isAdminUnlocked || hasUnsavedDraft
                  ? "var(--accent)"
                  : "var(--border-strong)",
              color:
                isAdminUnlocked || hasUnsavedDraft
                  ? "var(--accent)"
                  : "var(--text-secondary)",
              backgroundColor: "var(--bg-surface)",
            }}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">
              {isAdminUnlocked
                ? `Admin${hasUnsavedDraft ? " · Draft" : ""}`
                : "Admin"}
            </span>
          </button>

          <a
            href="#contact"
            className="tactile-btn hidden shrink-0 items-center whitespace-nowrap rounded-md px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider sm:inline-flex"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--accent-ink)",
            }}
          >
            Hire / Connect
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="tactile-btn inline-flex h-8 w-8 items-center justify-center rounded-md border md:hidden"
            style={{
              borderColor: "var(--border-subtle)",
              color: "var(--text-primary)",
            }}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          className="border-t px-4 md:hidden"
          style={{
            borderColor: "var(--border-subtle)",
            backgroundColor: "var(--bg-page)",
          }}
        >
          <div
            className="flex flex-col divide-y"
            style={{ borderColor: "var(--border-subtle)" }}
          >
            <a
              href="#home"
              onClick={() => setMobileOpen(false)}
              className="py-3 font-mono text-xs uppercase tracking-wider"
              style={{ color: "var(--text-primary)" }}
            >
              00 // Overview
            </a>
            {config.site.navItems.map((item, idx) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 font-mono text-xs uppercase tracking-wider"
                style={{
                  color:
                    activeHref === item.href
                      ? "var(--accent)"
                      : "var(--text-secondary)",
                }}
              >
                0{idx + 1} // {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
