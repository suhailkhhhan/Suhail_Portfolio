import type { MouseEvent } from "react";

export function handleAnchorClick(
  e: MouseEvent<HTMLAnchorElement>,
  href: string,
  onAfter?: () => void
) {
  if (!href.startsWith("#")) return;
  const id = href.slice(1);
  const target = document.getElementById(id);
  if (!target) return;

  e.preventDefault();
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  target.scrollIntoView({
    behavior: reduced ? "auto" : "smooth",
    block: "start",
  });

  if (window.location.hash !== href) {
    history.pushState(null, "", href);
  }
  onAfter?.();
}
