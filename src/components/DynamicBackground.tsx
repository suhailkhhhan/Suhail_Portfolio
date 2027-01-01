import { usePortfolio } from "@/context/PortfolioContext";

export function DynamicBackground() {
  const { config } = usePortfolio();
  const { theme } = config;
  const cell = theme.gridCellSize || 48;
  const lineColor =
    theme.mode === "light"
      ? "rgba(9, 9, 11, 0.045)"
      : "rgba(255, 255, 255, 0.038)";

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 transition-colors duration-300"
        style={{ backgroundColor: theme.bgPage }}
      />

      {/* Precision CSS Architectural Hairline Grid (0ms GPU overhead) */}
      {theme.backgroundMode === "hairline-grid" && (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(to right, ${lineColor} 1px, transparent 1px), linear-gradient(to bottom, ${lineColor} 1px, transparent 1px)`,
            backgroundSize: `${cell}px ${cell}px`,
            maskImage:
              "radial-gradient(ellipse 85% 70% at 50% 15%, #000 35%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 70% at 50% 15%, #000 35%, transparent 100%)",
          }}
        />
      )}

      {/* Radial Horizon */}
      {theme.backgroundMode === "radial-horizon" && (
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 72% 46% at 50% 0%, color-mix(in srgb, ${theme.accent} 10%, transparent) 0%, transparent 72%)`,
          }}
        />
      )}

      {/* Custom Gradient */}
      {theme.backgroundMode === "gradient" && (
        <div
          className="absolute inset-0"
          style={{ background: theme.backgroundGradient }}
        />
      )}

      {/* Custom Image */}
      {theme.backgroundMode === "image" && theme.backgroundImageUrl && (
        <>
          <img
            src={theme.backgroundImageUrl}
            alt=""
            className="h-full w-full object-cover"
            style={{
              opacity: theme.backgroundImageOpacity,
              filter: `blur(${theme.backgroundImageBlur}px)`,
              transform: "scale(1.03)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(180deg, color-mix(in srgb, ${theme.bgPage} 50%, transparent) 0%, ${theme.bgPage} 100%)`,
            }}
          />
        </>
      )}

      {/* Film grain overlay when enabled */}
      {theme.grainEnabled && (
        <svg
          className="absolute inset-0 h-full w-full mix-blend-overlay"
          style={{ opacity: theme.mode === "light" ? 0.025 : 0.045 }}
        >
          <filter id="precision-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.82"
              numOctaves={2}
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#precision-grain)" />
        </svg>
      )}
    </div>
  );
}
