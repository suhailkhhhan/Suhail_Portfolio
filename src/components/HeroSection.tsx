import { ArrowUpRight, Download, Github } from "lucide-react";
import { motion } from "motion/react";
import BlurText from "@/components/react-bits/BlurText";
import CountUp from "@/components/react-bits/CountUp";
import Magnet from "@/components/react-bits/Magnet";
import { usePortfolio } from "@/context/PortfolioContext";

export function HeroSection() {
  const { config } = usePortfolio();
  const { hero, theme } = config;
  const springDuration =
    theme.animations.springSpeed === "snappy"
      ? 0.3
      : theme.animations.springSpeed === "calm"
        ? 0.6
        : 0.42;

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center px-4 pb-20 pt-28 sm:px-6 lg:pt-32"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left thesis column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", bounce: 0, duration: springDuration }}
          className="lg:col-span-7"
        >
          {hero.availabilityText && (
            <div
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor:
                  "color-mix(in srgb, var(--bg-elevated) 82%, transparent)",
              }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{
                  backgroundColor: "var(--accent)",
                  boxShadow: "0 0 10px var(--accent)",
                }}
              />
              <span className="mono-label text-[11px]">
                {hero.availabilityText}
              </span>
            </div>
          )}

          {theme.animations.blurText ? (
            <h1 className="display-heading text-4xl font-semibold sm:text-6xl lg:text-[4rem]">
              <BlurText
                text={hero.name}
                animateBy="words"
                effect="focus"
                trigger="load"
                delay={70}
                stepDuration={0.38}
                blur={8}
                distance={18}
                className="display-heading"
              />
            </h1>
          ) : (
            <h1 className="display-heading text-4xl font-semibold sm:text-6xl lg:text-[4rem]">
              {hero.name}
            </h1>
          )}

          <p
            className="mt-4 text-xl font-medium tracking-tight sm:text-2xl"
            style={{ color: "var(--accent)" }}
          >
            {hero.roleLine}
          </p>

          <p
            className="mt-5 max-w-[62ch] text-base leading-relaxed sm:text-lg"
            style={{ color: "var(--text-secondary)" }}
          >
            {hero.summary}
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            {theme.animations.magnetButtons ? (
              <Magnet padding={48} magnetStrength={4}>
                <a
                  href={hero.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="tactile-btn inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl px-5 py-3 text-sm font-medium shadow-lg"
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "#06100c",
                  }}
                >
                  <Download className="h-4 w-4" />
                  <span>{hero.resumeLabel}</span>
                </a>
              </Magnet>
            ) : (
              <a
                href={hero.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="tactile-btn inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl px-5 py-3 text-sm font-medium shadow-lg"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "#06100c",
                }}
              >
                <Download className="h-4 w-4" />
                <span>{hero.resumeLabel}</span>
              </a>
            )}

            <a
              href={hero.secondaryCtaUrl}
              target="_blank"
              rel="noreferrer"
              className="tactile-btn inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border px-5 py-3 text-sm font-medium"
              style={{
                borderColor: "var(--border-strong)",
                backgroundColor: "var(--bg-elevated)",
                color: "var(--text-primary)",
              }}
            >
              <Github className="h-4 w-4" />
              <span>{hero.secondaryCtaLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
            </a>
          </div>

          {/* Quantified Pipeline Scale */}
          <div
            className="mt-12 grid grid-cols-1 gap-4 border-t pt-8 sm:grid-cols-3"
            style={{ borderColor: "var(--border-subtle)" }}
          >
            {hero.stats.map((stat) => (
              <div key={stat.id} className="space-y-1">
                <div
                  className="font-mono text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl"
                  style={{ color: "var(--text-primary)" }}
                >
                  {stat.displayOverride ? (
                    stat.displayOverride
                  ) : theme.animations.countUpMetrics ? (
                    <CountUp
                      to={stat.value}
                      separator=","
                      prefix={stat.prefix || ""}
                      suffix={stat.suffix || ""}
                      duration={1.3}
                      trigger="load"
                    />
                  ) : (
                    `${stat.prefix || ""}${stat.value.toLocaleString("en-US")}${stat.suffix || ""}`
                  )}
                </div>
                <div
                  className="text-sm font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  {stat.label}
                </div>
                <div
                  className="text-xs"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {stat.detail}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Graphite Framed Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            type: "spring",
            bounce: 0,
            duration: springDuration + 0.08,
            delay: 0.06,
          }}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <div className="graphite-panel w-full max-w-[360px] p-3">
            <div className="graphite-liner" />
            <div
              className="relative aspect-[4/4.3] w-full overflow-hidden"
              style={{
                borderRadius: "calc(var(--card-radius) - 6px)",
                backgroundColor: "var(--bg-page)",
              }}
            >
              <img
                src={hero.portraitUrl}
                alt={hero.name}
                className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 0%, rgba(7, 7, 8, 0.86) 100%)",
                }}
              />
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl border border-white/10 bg-black/55 px-3.5 py-2.5 backdrop-blur-md">
                <div>
                  <p className="mono-label text-[10px] text-white/60">Focus</p>
                  <p className="text-xs font-medium text-white">
                    SQL · Python · Power BI
                  </p>
                </div>
                <span
                  className="rounded-lg px-2 py-1 font-mono text-[11px] font-medium"
                  style={{
                    backgroundColor:
                      "color-mix(in srgb, var(--accent) 22%, transparent)",
                    color: "var(--accent)",
                  }}
                >
                  BI Ready
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
