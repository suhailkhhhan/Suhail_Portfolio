import ScrollVelocity from "@/components/react-bits/ScrollVelocity";
import { usePortfolio } from "@/context/PortfolioContext";

interface KineticMarqueeProps {
  texts: string[];
}

export function KineticMarquee({ texts }: KineticMarqueeProps) {
  const { config } = usePortfolio();
  if (!config.theme.animations.scrollVelocity) return null;

  return (
    <div
      className="overflow-hidden border-y py-5"
      style={{
        borderColor: "var(--border-subtle)",
        backgroundColor: "color-mix(in srgb, var(--bg-surface) 55%, transparent)",
      }}
    >
      <ScrollVelocity
        texts={texts}
        velocity={56}
        numCopies={4}
        skewWithVelocity={5}
        scaleWithVelocity={0.03}
        outlineAlternate
        fadeEdges
        draggable
        gap={36}
        className="font-display text-2xl font-bold tracking-tight uppercase sm:text-4xl"
        color={config.theme.textPrimary}
      />
    </div>
  );
}
