import { usePortfolio } from "@/context/PortfolioContext";

export function DynamicBackground() {
  const { config } = usePortfolio();
  const { theme } = config;
  const cell = theme.gridCellSize || 48;
  const lineColor =
    theme.mode === "light"
      ? "rgba(9, 9, 11, 0.05)"
      : "rgba(255, 255, 255, 0.038)";

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 transition-colors duration-200"
        style={{ backgroundColor: theme.bgPage }}
      />

      {/* 60fps Pure GPU-Composited Kinetic Beams + Architectural Grid */}
      {(theme.backgroundMode === "kinetic-beams" ||
        theme.backgroundMode === "hairline-grid") && (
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

      {theme.backgroundMode === "kinetic-beams" &&
        theme.animations.kineticBeams && (
          <>
            <div
              className="kinetic-beam-a absolute -top-40 left-1/4 h-[520px] w-[72vw] rounded-full opacity-25"
              style={{
                background: `radial-gradient(ellipse at center, color-mix(in srgb, ${theme.accent} 42%, transparent) 0%, transparent 68%)`,
              }}
            />
            <div
              className="kinetic-beam-b absolute -top-24 right-[-10%] h-[440px] w-[55vw] rounded-full opacity-20"
              style={{
                background: `radial-gradient(ellipse at center, color-mix(in srgb, ${theme.accentSecondary} 36%, transparent) 0%, transparent 70%)`,
              }}
            />
          </>
        )}

      {theme.backgroundMode === "radial-horizon" && (
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 75% 48% at 50% 0%, color-mix(in srgb, ${theme.accent} 18%, transparent) 0%, transparent 72%)`,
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
