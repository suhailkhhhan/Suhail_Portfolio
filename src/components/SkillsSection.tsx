import AnimatedContent from "@/components/react-bits/AnimatedContent";
import GlareHover from "@/components/react-bits/GlareHover";
import { SectionHeading } from "@/components/SectionHeading";
import { usePortfolio } from "@/context/PortfolioContext";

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
          editTab="skills"
        />

        <AnimatedContent
          distance={20}
          duration={0.5}
          stagger={0.07}
          once
          disabled={!theme.animations.scrollReveals}
          className="grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          {skillGroups.map((group) => (
            <GlareHover
              key={group.id}
              width="100%"
              height="100%"
              borderRadius={`${theme.cardRadius}px`}
              glareColor={theme.accent}
              glareOpacity={theme.animations.glareCards ? 0.2 : 0}
              mode="hover"
            >
              <div className="cinema-surface h-full w-full p-6 sm:p-7">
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
                      className="rounded-md border px-3 py-1.5 font-mono text-xs transition-colors hover:border-[var(--accent)]"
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
            </GlareHover>
          ))}
        </AnimatedContent>
      </div>
    </section>
  );
}
