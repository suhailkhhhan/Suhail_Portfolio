import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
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
    const onScroll = () => {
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
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [config.site.navItems]);

  return (
    <header
      className="studio-glass fixed inset-x-0 top-0 z-40 border-b"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-8"
      >
        {/* Left Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-3 transition-opacity hover:opacity-85"
        >
          <span
            className="h-2.5 w-2.5 rounded-sm"
            style={{
              backgroundColor: "var(--accent)",
              boxShadow: "0 0 14px var(--accent)",
            }}
          />
          <span
            className="font-display text-sm font-bold tracking-wider uppercase"
            style={{ color: "var(--text-primary)" }}
          >
            {config.site.brandName}
          </span>
          <span className="mono-tag hidden text-[10px] sm:inline">
            // {config.site.brandTag}
          </span>
        </a>

        {/* Center Minimal Studio Links with Underline Indicator */}
        <div className="hidden items-center gap-7 md:flex">
          {config.site.navItems.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setActiveHref(item.href)}
                className="relative py-4 text-xs font-medium tracking-wide uppercase transition-colors"
                style={{
                  color: isActive
                    ? "var(--text-primary)"
                    : "var(--text-secondary)",
                }}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="header-active-line"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 32,
                    }}
                    className="absolute inset-x-0 bottom-0 h-[2px]"
                    style={{ backgroundColor: "var(--accent)" }}
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          {(isAdminUnlocked || hasUnsavedDraft) && (
            <button
              type="button"
              onClick={openAdmin}
              className="tactile-btn inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium"
              style={{
                borderColor: "var(--accent)",
                color: "var(--accent)",
                backgroundColor:
                  "color-mix(in srgb, var(--accent) 12%, transparent)",
              }}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Studio{hasUnsavedDraft ? "*" : ""}</span>
            </button>
          )}

          <a
            href="#contact"
            className="tactile-btn hidden items-center rounded-md px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider sm:inline-flex"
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

      {/* Edge-to-edge Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t md:hidden"
            style={{
              borderColor: "var(--border-subtle)",
              backgroundColor: "var(--bg-page)",
            }}
          >
            <div className="flex flex-col divide-y px-4" style={{ borderColor: "var(--border-subtle)" }}>
              <a
                href="#home"
                onClick={() => setMobileOpen(false)}
                className="py-3.5 font-mono text-xs uppercase tracking-wider"
                style={{ color: "var(--text-primary)" }}
              >
                00 // Overview
              </a>
              {config.site.navItems.map((item, idx) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3.5 font-mono text-xs uppercase tracking-wider"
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
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
