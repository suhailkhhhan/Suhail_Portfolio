import { useEffect, useMemo, useRef, useState } from "react";

type ChartMode = "datasets" | "funnel";

interface BarPoint {
  id: string;
  shortLabel: string;
  fullLabel: string;
  value: number;
  displayValue: string;
  detail: string;
  dots: number;
}

const DATASET_BARS: BarPoint[] = [
  {
    id: "ola",
    shortLabel: "OLA",
    fullLabel: "OLA Ride Ops",
    value: 71200,
    displayValue: "71,200",
    detail: "Ride bookings · 24M value · Power BI",
    dots: 14,
  },
  {
    id: "hr",
    shortLabel: "HR",
    fullLabel: "HR Attrition",
    value: 4410,
    displayValue: "4,410",
    detail: "16.12% churn · 35.7% ages 18–25",
    dots: 9,
  },
  {
    id: "shop",
    shortLabel: "Retail",
    fullLabel: "Shopping Behavior",
    value: 3900,
    displayValue: "3,900",
    detail: "PostgreSQL cohorts · Power BI",
    dots: 8,
  },
  {
    id: "bank",
    shortLabel: "Bank",
    fullLabel: "Banking BI",
    value: 3000,
    displayValue: "6 CSVs",
    detail: "5-page DAX risk & branch report",
    dots: 6,
  },
  {
    id: "noida",
    shortLabel: "Noida",
    fullLabel: "Hotel Discovery",
    value: 1000,
    displayValue: "1,000",
    detail: "Google Maps + Playwright OTA scan",
    dots: 5,
  },
];

const FUNNEL_BARS: BarPoint[] = [
  {
    id: "scraped",
    shortLabel: "Scraped",
    fullLabel: "Noida Discovery",
    value: 1000,
    displayValue: "~1,000",
    detail: "Hotels mapped via Google Maps",
    dots: 14,
  },
  {
    id: "mmt",
    shortLabel: "On MMT",
    fullLabel: "MakeMyTrip Match",
    value: 800,
    displayValue: "~800",
    detail: "~80% already listed on MMT",
    dots: 11,
  },
  {
    id: "unlisted",
    shortLabel: "Unlisted",
    fullLabel: "Unlisted Pool",
    value: 200,
    displayValue: "~200",
    detail: "Cleaned & deduplicated in Pandas",
    dots: 5,
  },
  {
    id: "leads",
    shortLabel: "Leads",
    fullLabel: "Verified Leads",
    value: 50,
    displayValue: "50",
    detail: "Delivered to sales for outreach",
    dots: 3,
  },
];

function easeOutCubic(x: number): number {
  const c = Math.max(0, Math.min(1, x));
  return 1 - Math.pow(1 - c, 3);
}

export function DottedAnalyticsCard() {
  const [mode, setMode] = useState<ChartMode>("datasets");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressRef = useRef<number>(0);

  const bars = mode === "datasets" ? DATASET_BARS : FUNNEL_BARS;
  const activeBar = activeIndex !== null ? bars[activeIndex] ?? null : null;

  const headlineFigure = useMemo(() => {
    if (activeBar) return activeBar.displayValue;
    return mode === "datasets" ? "83,510+" : "1,000 -> 50";
  }, [activeBar, mode]);

  const headlineCaption = useMemo(() => {
    if (activeBar) return `${activeBar.fullLabel} · ${activeBar.detail}`;
    return mode === "datasets"
      ? "Records analyzed & scraped across 5 projects"
      : "GetRoomBookings Noida lead qualification funnel";
  }, [activeBar, mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const width = 400;
    const height = 168;
    const dpr = Math.max(2, Math.min(3, window.devicePixelRatio || 1));
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const startTime = performance.now();
    const duration = prefersReduced ? 0 : 420;
    let raf = 0;

    const render = (now: number) => {
      const t = duration === 0 ? 1 : easeOutCubic((now - startTime) / duration);
      progressRef.current = t;

      const rootStyle = getComputedStyle(document.documentElement);
      const isDark = document.documentElement.dataset.themeMode === "dark";
      const accentColor =
        rootStyle.getPropertyValue("--accent").trim() || "#2B36FF";
      const inkBase = isDark ? "rgba(237, 237, 237, 0.9)" : "#141416";
      const mutedDot = isDark
        ? "rgba(237, 237, 237, 0.18)"
        : "rgba(20, 20, 22, 0.16)";
      const bandFill = isDark
        ? "rgba(76, 110, 245, 0.14)"
        : "rgba(43, 54, 255, 0.08)";

      ctx.clearRect(0, 0, width, height);

      const count = bars.length;
      const colSpan = width / count;
      const maxDots = 14;
      const dotRadius = 3.5;
      const rowStep = 10;
      const baseBottom = height - 10;

      // Subtle baseline
      ctx.strokeStyle = isDark
        ? "rgba(255, 255, 255, 0.08)"
        : "rgba(20, 20, 22, 0.08)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(8, baseBottom + 6);
      ctx.lineTo(width - 8, baseBottom + 6);
      ctx.stroke();

      bars.forEach((bar, cIdx) => {
        const centerX = colSpan * cIdx + colSpan / 2;
        const isHovered = activeIndex === cIdx;
        const isHighlighted =
          isHovered || (activeIndex === null && cIdx === (mode === "funnel" ? count - 1 : 0));

        if (isHovered) {
          ctx.fillStyle = bandFill;
          ctx.beginPath();
          ctx.roundRect(centerX - 24, 6, 48, baseBottom + 2, 10);
          ctx.fill();
        }

        const visibleDots = Math.max(
          1,
          Math.round(Math.min(maxDots, bar.dots) * t)
        );

        for (let r = 0; r < visibleDots; r++) {
          const cy = baseBottom - r * rowStep;
          const fill =
            activeIndex !== null
              ? isHovered
                ? accentColor
                : mutedDot
              : isHighlighted
                ? accentColor
                : inkBase;

          ctx.fillStyle = fill;
          ctx.beginPath();
          ctx.arc(centerX, cy, isHovered ? dotRadius + 0.5 : dotRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      if (t < 1) {
        raf = requestAnimationFrame(render);
      }
    };

    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [bars, activeIndex, mode]);

  const handleCanvasMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const idx = Math.min(
      bars.length - 1,
      Math.max(0, Math.floor((x / rect.width) * bars.length))
    );
    setActiveIndex(idx);
  };

  return (
    <div className="paper-tile p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="paper-label">
          <i className="paper-dot" aria-hidden="true" />
          Analytics &amp; pipeline scale
        </span>

        <div
          role="tablist"
          aria-label="Switch analytical view"
          className="inline-flex rounded-lg p-1"
          style={{ backgroundColor: "var(--bg-elevated)" }}
        >
          {(
            [
              { id: "datasets", label: "Datasets" },
              { id: "funnel", label: "Noida funnel" },
            ] as const
          ).map((tab) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setMode(tab.id);
                  setActiveIndex(null);
                }}
                className="tactile-btn rounded-md px-2.5 py-1 text-xs font-medium"
                style={{
                  backgroundColor: active
                    ? "var(--text-primary)"
                    : "transparent",
                  color: active ? "var(--bg-surface)" : "var(--text-secondary)",
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5">
        <div
          className="display-figure text-4xl sm:text-[2.75rem]"
          style={{ color: "var(--text-primary)" }}
        >
          {headlineFigure}
        </div>
        <p
          className="mt-2 truncate text-xs"
          style={{ color: "var(--text-secondary)" }}
        >
          {headlineCaption}
        </p>
      </div>

      <div className="relative mt-5">
        <canvas
          ref={canvasRef}
          onMouseMove={handleCanvasMove}
          onMouseLeave={() => setActiveIndex(null)}
          onClick={handleCanvasMove}
          className="block h-[168px] w-full cursor-pointer"
          aria-label="Interactive dotted chart of Suhail Khan's analyzed datasets and GetRoomBookings lead funnel"
        />

        {activeBar && (
          <div
            className="pointer-events-none absolute right-2 top-1 rounded-lg px-2.5 py-1.5 font-mono text-xs"
            style={{
              backgroundColor: "var(--text-primary)",
              color: "var(--bg-surface)",
            }}
          >
            <span className="opacity-70">{activeBar.shortLabel} </span>
            <span className="font-medium">{activeBar.displayValue}</span>
          </div>
        )}

        <div
          className="mt-2 grid text-center font-mono text-[11px]"
          style={{
            gridTemplateColumns: `repeat(${bars.length}, minmax(0, 1fr))`,
            color: "var(--text-secondary)",
          }}
        >
          {bars.map((bar, idx) => (
            <button
              key={bar.id}
              type="button"
              onMouseEnter={() => setActiveIndex(idx)}
              onFocus={() => setActiveIndex(idx)}
              onMouseLeave={() => setActiveIndex(null)}
              onBlur={() => setActiveIndex(null)}
              className="truncate rounded py-0.5 transition-colors"
              style={{
                color:
                  activeIndex === idx ? "var(--accent)" : "var(--text-secondary)",
                fontWeight: activeIndex === idx ? 500 : 400,
              }}
            >
              {bar.shortLabel}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
