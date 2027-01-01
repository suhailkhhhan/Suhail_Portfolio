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
      <header className="fixed inset-x-0 top-0 z-40 px-4 pt-3.5 sm:px-6">
        <nav
          aria-label="Primary navigation"
          className="apple-glass mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5"
        >
          <a
            href="#home"
            className="flex items-center gap-3 rounded-lg px-1 py-0.5 transition-opacity hover:opacity-85"
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: "var(--accent)" }}
            />
            <span className="flex items-baseline gap-2.5">
              <span
                className="text-sm font-semibold tracking-tight"
                style={{ color: "var(--text-primary)" }}
              >
                {config.site.brandName}
              </span>
              <span className="mono-tag hidden text-[10px] sm:inline">
                {config.site.brandTag}
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {config.site.navItems.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setActiveHref(item.href)}
                  className="relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors"
                  style={{
                    color: isActive
                      ? "var(--text-primary)"
                      : "var(--text-secondary)",
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                        mass: 0.8,
                      }}
                      className="absolute inset-0 -z-10 rounded-lg border"
                      style={{
                        backgroundColor: "var(--bg-elevated)",
                        borderColor: "var(--border-strong)",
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
                className="tactile-btn inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-medium"
                style={{
                  backgroundColor:
                    "color-mix(in srgb, var(--accent) 12%, var(--bg-elevated))",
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
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="tactile-btn inline-flex h-8 w-8 items-center justify-center rounded-lg border md:hidden"
              style={{
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
                backgroundColor: "var(--bg-elevated)",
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
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm md:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{
                type: "spring",
                stiffness: 380,
                damping: 32,
                mass: 0.8,
              }}
              onClick={(e) => e.stopPropagation()}
              className="apple-glass mx-4 mt-20 rounded-2xl p-2 shadow-2xl"
            >
              <div className="flex flex-col gap-0.5">
                <a
                  href="#home"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-2.5 text-sm font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  Overview
                </a>
                {config.site.navItems.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-4 py-2.5 text-sm font-medium"
                    style={{
                      color:
                        activeHref === item.href
                          ? "var(--accent)"
                          : "var(--text-secondary)",
                      backgroundColor:
                        activeHref === item.href
                          ? "var(--bg-elevated)"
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
