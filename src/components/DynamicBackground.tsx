import CursorGrid from "@/components/react-bits/CursorGrid";
import { usePortfolio } from "@/context/PortfolioContext";

export function DynamicBackground() {
  const { config } = usePortfolio();
  const { theme } = config;

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Base solid color */}
      <div
        className="absolute inset-0 transition-colors duration-300"
        style={{ backgroundColor: theme.bgPage }}
      />

      {/* Mode: CursorGrid (React Bits interactive WebGL grid) */}
      {theme.backgroundMode === "cursor-grid" && (
        <div className="absolute inset-0 opacity-80">
          <CursorGrid
            cellSize={theme.gridCellSize || 56}
            color={theme.accent}
            gridColor={theme.mode === "light" ? "#18181b" : "#ffffff"}
            radius={180}
            gridOpacity={theme.mode === "light" ? 0.06 : 0.055}
            fillOpacity={0.07}
            maxOpacity={0.65}
            spotlight={0.55}
            ambient={0.18}
            edgeFade={0.18}
            lightMode={theme.mode === "light"}
          />
        </div>
      )}

      {/* Mode: Graphite Studio Glow (inspired by budget-mixer stage light) */}
      {theme.backgroundMode === "graphite-glow" && (
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 72% 52% at 50% 18%, color-mix(in srgb, ${theme.accent} 16%, ${theme.bgElevated}) 0%, color-mix(in srgb, ${theme.bgSurface} 60%, ${theme.bgPage}) 52%, ${theme.bgPage} 100%)`,
          }}
        />
      )}

      {/* Mode: Custom Gradient */}
      {theme.backgroundMode === "gradient" && (
        <div
          className="absolute inset-0"
          style={{ background: theme.backgroundGradient }}
        />
      )}

      {/* Mode: Custom Image */}
      {theme.backgroundMode === "image" && theme.backgroundImageUrl && (
        <>
          <img
            src={theme.backgroundImageUrl}
            alt=""
            className="h-full w-full object-cover transition-all duration-500"
            style={{
              opacity: theme.backgroundImageOpacity,
              filter: `blur(${theme.backgroundImageBlur}px) saturate(1.1)`,
              transform: "scale(1.04)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(180deg, color-mix(in srgb, ${theme.bgPage} 55%, transparent) 0%, ${theme.bgPage} 100%)`,
            }}
          />
        </>
      )}

      {/* Subtle ambient top horizon light for depth on all non-solid modes */}
      {theme.backgroundMode !== "solid" && (
        <div
          className="absolute -top-48 left-1/2 h-[420px] w-[min(1100px,95vw)] -translate-x-1/2 rounded-full blur-3xl"
          style={{
            background: `radial-gradient(circle, color-mix(in srgb, ${theme.accent} 18%, transparent), transparent 70%)`,
            opacity: theme.mode === "light" ? 0.35 : 0.65,
          }}
        />
      )}

      {/* Film grain overlay from Graphite Studio */}
      {theme.grainEnabled && (
        <svg
          className="absolute inset-0 h-full w-full mix-blend-overlay"
          style={{ opacity: theme.mode === "light" ? 0.03 : 0.05 }}
        >
          <filter id="portfolio-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.82"
              numOctaves={2}
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#portfolio-grain)" />
        </svg>
      )}
    </div>
  );
}
