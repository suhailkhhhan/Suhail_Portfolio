import { motion } from "motion/react";
import { SectionHeading } from "@/components/SectionHeading";
import { usePortfolio } from "@/context/PortfolioContext";

const APPLE_SPRING = {
  type: "spring" as const,
  stiffness: 380,
  damping: 32,
  mass: 0.8,
};

export function SkillsSection() {
  const { config } = usePortfolio();
  const meta = config.sections.skills;
  const groups = config.skillGroups;

  if (!meta.visible) return null;

  return (
    <section id="skills" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={meta.eyebrow}
          heading={meta.heading}
          highlight={meta.highlight}
          subtitle={meta.subtitle}
        />

        {/* Categorized Precision Grid — Zero Progress Bars */}
        <div
          className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border md:grid-cols-2"
          style={{
            borderColor: "var(--border-subtle)",
            backgroundColor: "var(--border-subtle)",
          }}
        >
          {groups.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ ...APPLE_SPRING, delay: idx * 0.04 }}
              className="p-6 sm:p-8"
              style={{ backgroundColor: "var(--bg-surface)" }}
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3
                  className="text-lg font-semibold tracking-tight"
                  style={{ color: "var(--text-primary)" }}
                >
                  {group.title}
                </h3>
                <span className="mono-tag text-[10px]">{group.caption}</span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors"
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
