import Beams from "@/components/react-bits/Beams";
import { usePortfolio } from "@/context/PortfolioContext";

export function DynamicBackground() {
  const { config } = usePortfolio();
  const { theme } = config;
  const cell = theme.gridCellSize || 48;
  const lineColor =
    theme.mode === "light"
      ? "rgba(9, 9, 11, 0.05)"
      : "rgba(255, 255, 255, 0.04)";

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 transition-colors duration-300"
        style={{ backgroundColor: theme.bgPage }}
      />

      {/* Higgsfield Cinema WebGL2 Beams Backdrop */}
      {theme.backgroundMode === "beams" && theme.animations.heroBeams && (
        <div className="absolute inset-0 opacity-85">
          <Beams
            color={theme.accent}
            beamWidth={62}
            rotation={-24}
            speed={1.1}
            waveLength={220}
            depth={1.2}
            glow={0.85}
            brightness={theme.mode === "light" ? 0.5 : 1.05}
            mouseInteraction
            mouseStrength={1}
            fade={0.28}
            opacity={theme.mode === "light" ? 0.3 : 0.78}
            lightMode={theme.mode === "light"}
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(180deg, transparent 0%, color-mix(in srgb, ${theme.bgPage} 45%, transparent) 55%, ${theme.bgPage} 100%)`,
            }}
          />
        </div>
      )}

      {/* Fallback or explicit CSS Architectural Hairline Grid */}
      {(theme.backgroundMode === "hairline-grid" ||
        (theme.backgroundMode === "beams" && !theme.animations.heroBeams)) && (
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
            background: `radial-gradient(ellipse 75% 50% at 50% 0%, color-mix(in srgb, ${theme.accent} 16%, transparent) 0%, transparent 72%)`,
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
              filter: `blur(${theme.backgroundImageBlur}px)`,
              transform: "scale(1.03)",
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

      {theme.grainEnabled && (
        <svg
          className="absolute inset-0 h-full w-full mix-blend-overlay"
          style={{ opacity: theme.mode === "light" ? 0.025 : 0.04 }}
        >
          <filter id="cinema-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.82"
              numOctaves={2}
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#cinema-grain)" />
        </svg>
      )}
    </div>
  );
}
