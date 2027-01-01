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
    <>
      <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6">
        <nav
          aria-label="Primary navigation"
          className="apple-glass-bar mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 shadow-lg"
        >
          <a
            href="#home"
            className="flex items-center gap-3 rounded-lg px-1.5 py-1 text-left transition-opacity hover:opacity-85"
          >
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{
                backgroundColor: "var(--accent)",
                boxShadow: "0 0 12px var(--accent)",
              }}
            />
            <span className="flex flex-col">
              <span
                className="text-sm font-semibold tracking-tight"
                style={{ color: "var(--text-primary)" }}
              >
                {config.site.brandName}
              </span>
              <span className="mono-label hidden text-[10px] sm:block">
                {config.site.brandTag}
              </span>
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 md:flex">
            {config.site.navItems.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setActiveHref(item.href)}
                  className="relative rounded-xl px-3.5 py-1.5 text-sm font-medium transition-colors"
                  style={{
                    color: isActive
                      ? "var(--text-primary)"
                      : "var(--text-secondary)",
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", bounce: 0, duration: 0.35 }}
                      className="absolute inset-0 -z-10 rounded-xl border"
                      style={{
                        backgroundColor:
                          "color-mix(in srgb, var(--accent) 14%, var(--bg-elevated))",
                        borderColor:
                          "color-mix(in srgb, var(--accent) 32%, transparent)",
                      }}
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            {(isAdminUnlocked || hasUnsavedDraft) && (
              <button
                type="button"
                onClick={openAdmin}
                className="tactile-btn inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium"
                style={{
                  backgroundColor:
                    "color-mix(in srgb, var(--accent) 16%, transparent)",
                  borderColor:
                    "color-mix(in srgb, var(--accent) 40%, transparent)",
                  color: "var(--accent)",
                }}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>Studio{hasUnsavedDraft ? " · Draft" : ""}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="tactile-btn inline-flex h-9 w-9 items-center justify-center rounded-xl border md:hidden"
              style={{
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
                backgroundColor: "var(--bg-elevated)",
              }}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile navigation sheet (fixes missing mobile nav bug) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 bg-black/55 backdrop-blur-sm md:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ type: "spring", bounce: 0, duration: 0.32 }}
              onClick={(e) => e.stopPropagation()}
              className="apple-glass-bar mx-4 mt-20 rounded-2xl p-3 shadow-2xl"
            >
              <div className="flex flex-col gap-1">
                <a
                  href="#home"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium transition-colors"
                  style={{ color: "var(--text-primary)" }}
                >
                  Overview
                </a>
                {config.site.navItems.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-4 py-3 text-sm font-medium transition-colors"
                    style={{
                      color:
                        activeHref === item.href
                          ? "var(--accent)"
                          : "var(--text-secondary)",
                      backgroundColor:
                        activeHref === item.href
                          ? "color-mix(in srgb, var(--accent) 10%, transparent)"
                          : "transparent",
                    }}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
