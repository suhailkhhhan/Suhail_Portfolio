import { usePortfolio } from "@/context/PortfolioContext";

export function DynamicBackground() {
  const { config } = usePortfolio();
  const { theme } = config;
  const cell = theme.gridCellSize || 48;
  const lineColor =
    theme.mode === "light"
      ? "rgba(15, 23, 42, 0.04)"
      : "rgba(255, 255, 255, 0.035)";

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0"
        style={{ backgroundColor: theme.bgPage }}
      />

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

      {theme.backgroundMode === "radial-horizon" && (
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 75% 48% at 50% 0%, color-mix(in srgb, ${theme.accent} 10%, transparent) 0%, transparent 72%)`,
          }}
        />
      )}

      {theme.backgroundMode === "gradient" && (
        <div
          className="absolute inset-0"
          style={{ background: theme.backgroundGradient }}
        />
      )}

      {theme.backgroundMode === "image" && theme.backgroundImageUrl && (
        <>
          <img
            src={theme.backgroundImageUrl}
            alt=""
            className="h-full w-full object-cover"
            style={{
              opacity: theme.backgroundImageOpacity,
              filter: theme.backgroundImageBlur
                ? `blur(${theme.backgroundImageBlur}px)`
                : undefined,
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(180deg, color-mix(in srgb, ${theme.bgPage} 45%, transparent) 0%, ${theme.bgPage} 100%)`,
            }}
          />
        </>
      )}
    </div>
  );
}
