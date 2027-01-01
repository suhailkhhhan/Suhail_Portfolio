import { useMemo } from "react";
import LogoLoop, { type LogoItem } from "@/components/react-bits/LogoLoop";
import { SectionHeading } from "@/components/SectionHeading";
import { SkillIcon } from "@/components/SkillIcon";
import { usePortfolio } from "@/context/PortfolioContext";

export function SkillsSection() {
  const { config } = usePortfolio();
  const meta = config.sections.skills;
  const { skills, theme } = config;

  const loopItems = useMemo<LogoItem[]>(
    () =>
      skills.map((skill) => ({
        title: skill.name,
        ariaLabel: skill.name,
        node: (
          <div
            className="inline-flex items-center gap-2.5 rounded-xl border px-3.5 py-2"
            style={{
              borderColor: "var(--border-subtle)",
              backgroundColor: "var(--bg-surface)",
            }}
          >
            <SkillIcon
              iconKey={skill.iconKey}
              customUrl={skill.customIconUrl}
              name={skill.name}
              className="h-5 w-5"
            />
            <span
              className="text-xs font-medium"
              style={{ color: "var(--text-primary)" }}
            >
              {skill.name}
            </span>
          </div>
        ),
      })),
    [skills]
  );

  if (!meta.visible) return null;

  return (
    <section id="skills" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          heading={meta.heading}
          highlight={meta.highlight}
          subtitle={meta.subtitle}
        />

        {theme.animations.skillMarquee && skills.length > 0 && (
          <div
            className="mb-10 overflow-hidden rounded-2xl border py-4"
            style={{
              borderColor: "var(--border-subtle)",
              backgroundColor:
                "color-mix(in srgb, var(--bg-surface) 75%, transparent)",
            }}
          >
            <LogoLoop
              logos={loopItems}
              speed={48}
              pauseOnHover
              fadeOut
              gap={16}
              logoHeight={40}
              ariaLabel="Technical stack marquee"
            />
          </div>
        )}

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {skills.map((skill) => (
            <div
              key={skill.id}
              className="graphite-panel group p-5 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="graphite-liner" />
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <SkillIcon
                    iconKey={skill.iconKey}
                    customUrl={skill.customIconUrl}
                    name={skill.name}
                    className="h-9 w-9"
                  />
                  <span className="mono-label text-[10px]">
                    {skill.category.split(" ")[0]}
                  </span>
                </div>
                <div>
                  <h3
                    className="text-base font-semibold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {skill.name}
                  </h3>
                  <p
                    className="mt-1 text-xs"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {skill.proficiency}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
