import { Pencil } from "lucide-react";
import { usePortfolio, type StudioTabId } from "@/context/PortfolioContext";

interface SectionHeadingProps {
  eyebrow: string;
  heading: string;
  highlight: string;
  subtitle: string;
  editTab?: StudioTabId;
}

export function SectionHeading({
  eyebrow,
  heading,
  highlight,
  subtitle,
  editTab,
}: SectionHeadingProps) {
  const { isAdminUnlocked, openAdmin } = usePortfolio();

  return (
    <div className="mb-10 max-w-2xl">
      <div className="mb-3 flex items-center gap-3">
        {eyebrow && (
          <span className="paper-label">
            <i className="paper-dot" aria-hidden="true" />
            {eyebrow}
          </span>
        )}
        {isAdminUnlocked && editTab && (
          <button
            type="button"
            onClick={() => openAdmin(editTab)}
            className="tactile-btn inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border px-2 py-0.5 font-mono text-xs"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: "var(--bg-surface)",
              color: "var(--accent)",
            }}
          >
            <Pencil className="h-3 w-3" strokeWidth={1.5} />
            <span>Edit</span>
          </button>
        )}
      </div>

      <h2 className="display-title text-3xl font-normal sm:text-4xl">
        <span style={{ color: "var(--text-primary)" }}>{heading} </span>
        <span style={{ color: "var(--text-secondary)" }}>{highlight}</span>
      </h2>
      {subtitle && (
        <p
          className="mt-3 text-sm leading-relaxed sm:text-base"
          style={{ color: "var(--text-secondary)" }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
