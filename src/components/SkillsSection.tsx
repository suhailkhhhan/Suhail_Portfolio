import { motion } from "motion/react";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import { SectionHeading } from "@/components/SectionHeading";
import { usePortfolio } from "@/context/PortfolioContext";

const KINETIC_EASE = [0.22, 1, 0.36, 1] as const;

export function SkillsSection() {
  const { config } = usePortfolio();
  const meta = config.sections.skills;
  const { skillGroups, theme } = config;

  if (!meta.visible) return null;

  return (
    <section id="skills" className="px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow={meta.eyebrow}
          heading={meta.heading}
          highlight={meta.highlight}
          subtitle={meta.subtitle}
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {skillGroups.map((group, idx) => {
            const content = (
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h3
                    className="text-lg font-bold tracking-tight"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {group.title}
                  </h3>
                  <span
                    className="mono-tag text-[10px]"
                    style={{ color: "var(--accent)" }}
                  >
                    {group.caption}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors hover:border-[var(--accent)]"
                      style={{
                        borderColor: "var(--border-subtle)",
                        backgroundColor: "var(--bg-page)",
                        color: "var(--text-primary)",
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: KINETIC_EASE,
                }}
              >
                {theme.animations.spotlightCards ? (
                  <SpotlightCard
                    theme={theme.mode}
                    spotlightColor={theme.accent}
                    intensity={0.14}
                    borderGlow={0.5}
                    className="cinema-surface h-full p-6 sm:p-7"
                    style={{
                      borderRadius: "var(--card-radius)",
                      backgroundColor: "var(--bg-surface)",
                    }}
                  >
                    {content}
                  </SpotlightCard>
                ) : (
                  <div className="cinema-surface h-full p-6 sm:p-7">
                    {content}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
