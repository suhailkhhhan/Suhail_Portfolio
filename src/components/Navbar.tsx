import { useEffect, useState } from "react";
import { Menu, SlidersHorizontal, X } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { handleAnchorClick } from "@/lib/scroll";

export function Navbar() {
  const { config, isAdminUnlocked, hasUnsavedDraft, openAdmin } =
    usePortfolio();
  const [activeHref, setActiveHref] = useState("#home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const ids = [
      "home",
      ...config.site.navItems.map((n) => n.href.replace("#", "")),
    ];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [config.site.navItems]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <header
      className="fixed inset-x-0 top-0 z-40 border-b backdrop-blur-md"
      style={{
        borderColor: "var(--border-subtle)",
        backgroundColor: "color-mix(in srgb, var(--bg-page) 88%, transparent)",
      }}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-8"
      >
        <a
          href="#home"
          onClick={(e) =>
            handleAnchorClick(e, "#home", () => {
              setActiveHref("#home");
              setMobileOpen(false);
            })
          }
          className="flex items-center gap-2.5 transition-opacity hover:opacity-80"
        >
          <span className="paper-dot" aria-hidden="true" />
          <span
            className="text-base font-medium tracking-tight"
            style={{ color: "var(--text-primary)" }}
          >
            {config.site.brandName}
          </span>
        </a>

        <div className="hidden items-center gap-6 md:flex lg:gap-8">
          {config.site.navItems.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) =>
                  handleAnchorClick(e, item.href, () => setActiveHref(item.href))
                }
                aria-current={isActive ? "location" : undefined}
                className="relative whitespace-nowrap py-4 text-sm font-normal transition-colors"
                style={{
                  color: isActive
                    ? "var(--text-primary)"
                    : "var(--text-secondary)",
                }}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute inset-x-0 -bottom-px h-0.5 rounded-full"
                    style={{ backgroundColor: "var(--accent)" }}
                  />
                )}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => openAdmin()}
            title="Open Portfolio Studio (Ctrl+Shift+A)"
            className="tactile-btn inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 text-xs font-medium"
            style={{
              borderColor:
                isAdminUnlocked || hasUnsavedDraft
                  ? "var(--accent)"
                  : "var(--border-subtle)",
              color:
                isAdminUnlocked || hasUnsavedDraft
                  ? "var(--accent)"
                  : "var(--text-secondary)",
              backgroundColor: "var(--bg-surface)",
            }}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span className="hidden sm:inline">
              {hasUnsavedDraft
                ? "Draft"
                : isAdminUnlocked
                  ? "Studio"
                  : "Customize"}
            </span>
          </button>

          <a
            href="#contact"
            onClick={(e) =>
              handleAnchorClick(e, "#contact", () => setActiveHref("#contact"))
            }
            className="tactile-btn accent-cta hidden h-9 shrink-0 items-center whitespace-nowrap rounded-lg px-4 text-sm font-medium sm:inline-flex"
          >
            Get in touch
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="tactile-btn inline-flex h-9 w-9 items-center justify-center rounded-lg border md:hidden"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: "var(--bg-surface)",
              color: "var(--text-primary)",
            }}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          className="border-t px-4 md:hidden"
          style={{
            borderColor: "var(--border-subtle)",
            backgroundColor: "var(--bg-surface)",
          }}
        >
          <div className="flex flex-col py-2">
            <a
              href="#home"
              onClick={(e) =>
                handleAnchorClick(e, "#home", () => {
                  setActiveHref("#home");
                  setMobileOpen(false);
                })
              }
              className="py-2.5 text-sm font-medium"
              style={{ color: "var(--text-primary)" }}
            >
              Overview
            </a>
            {config.site.navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) =>
                  handleAnchorClick(e, item.href, () => {
                    setActiveHref(item.href);
                    setMobileOpen(false);
                  })
                }
                className="py-2.5 text-sm font-normal"
                style={{
                  color:
                    activeHref === item.href
                      ? "var(--accent)"
                      : "var(--text-secondary)",
                }}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
