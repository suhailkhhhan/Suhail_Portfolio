import { useRef } from "react";
import { ArrowDownRight, ArrowUpRight, FileText, Terminal } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import BlurText from "@/components/react-bits/BlurText";
import DecryptedText from "@/components/react-bits/DecryptedText";
import Magnet from "@/components/react-bits/Magnet";
import ShinyText from "@/components/react-bits/ShinyText";
import { usePortfolio } from "@/context/PortfolioContext";

const APPLE_SPRING = {
  type: "spring" as const,
  stiffness: 380,
  damping: 32,
  mass: 0.8,
};

export function HeroSection() {
  const { config } = usePortfolio();
  const { hero, contact, theme } = config;
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const cardParallaxY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative px-4 pb-20 pt-28 sm:px-6 lg:pb-24 lg:pt-36"
    >
      <div className="mx-auto max-w-6xl">
        {/* Top bar: status + decrypted system identifier */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={APPLE_SPRING}
          className="mb-8 flex flex-wrap items-center justify-between gap-4"
        >
          <div
            className="inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5"
            style={{
              borderColor: "var(--border-subtle)",
              backgroundColor: "var(--bg-surface)",
            }}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: "var(--accent)" }}
            />
            <span className="mono-tag text-[11px]">
              {hero.availabilityText}
            </span>
          </div>

          <div
            className="hidden items-center gap-2 font-mono text-[11px] sm:inline-flex"
            style={{ color: "var(--text-secondary)" }}
          >
            <Terminal className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
            {theme.animations.decryptedText ? (
              <DecryptedText
                text={hero.eyebrowCommand}
                animateOn="view"
                speed={32}
                maxIterations={8}
                sequential
                revealDirection="start"
                scrambleColor={theme.accent}
              />
            ) : (
              <span>{hero.eyebrowCommand}</span>
            )}
          </div>
        </motion.div>

        {/* Main 12-col Grid */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...APPLE_SPRING, delay: 0.04 }}
            className={hero.showPortrait ? "lg:col-span-8" : "lg:col-span-10"}
          >
            <h1 className="display-title text-4xl font-semibold sm:text-5xl lg:text-[3.75rem]">
              {theme.animations.blurText ? (
                <BlurText
                  text={hero.headlinePrefix.trim()}
                  animateBy="words"
                  effect="focus"
                  trigger="load"
                  delay={45}
                  stepDuration={0.32}
                  blur={6}
                  distance={14}
                  className="inline-flex"
                />
              ) : (
                <span>{hero.headlinePrefix.trim()}</span>
              )}{" "}
              {theme.animations.shinyText ? (
                <ShinyText
                  text={hero.headlineAccent.trim()}
                  color={theme.accent}
                  shineColor={theme.mode === "light" ? "#ffffff" : "#ffd2bd"}
                  speed={3.2}
                  delay={1.5}
                  className="display-title"
                />
              ) : (
                <span style={{ color: "var(--accent)" }}>
                  {hero.headlineAccent.trim()}
                </span>
              )}{" "}
              {theme.animations.blurText ? (
                <BlurText
                  text={hero.headlineSuffix.trim()}
                  animateBy="words"
                  effect="focus"
                  trigger="load"
                  delay={55}
                  stepDuration={0.34}
                  blur={6}
                  distance={14}
                  className="inline-flex"
                />
              ) : (
                <span>{hero.headlineSuffix.trim()}</span>
              )}
            </h1>

            <p
              className="mt-6 max-w-[64ch] text-base leading-relaxed sm:text-lg"
              style={{ color: "var(--text-secondary)" }}
            >
              {hero.summary}
            </p>

            {/* Primary CTAs: View Systems, LinkedIn, Resume */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {theme.animations.magnetButtons ? (
                <Magnet padding={40} magnetStrength={4}>
                  <a
                    href={hero.primaryCtaHref}
                    className="tactile-btn inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-5 py-3 text-sm font-medium text-white shadow-sm"
                    style={{ backgroundColor: "var(--accent)" }}
                  >
                    <span>{hero.primaryCtaLabel}</span>
                    <ArrowDownRight className="h-4 w-4" />
                  </a>
                </Magnet>
              ) : (
                <a
                  href={hero.primaryCtaHref}
                  className="tactile-btn inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-5 py-3 text-sm font-medium text-white shadow-sm"
                  style={{ backgroundColor: "var(--accent)" }}
                >
                  <span>{hero.primaryCtaLabel}</span>
                  <ArrowDownRight className="h-4 w-4" />
                </a>
              )}

              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="tactile-btn inline-flex items-center gap-2 whitespace-nowrap rounded-xl border px-4 py-3 text-sm font-medium"
                style={{
                  borderColor: "var(--border-strong)",
                  backgroundColor: "var(--bg-surface)",
                  color: "var(--text-primary)",
                }}
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
              </a>

              <a
                href={hero.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="tactile-btn inline-flex items-center gap-2 whitespace-nowrap rounded-xl border px-4 py-3 text-sm font-medium"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "transparent",
                  color: "var(--text-secondary)",
                }}
              >
                <FileText className="h-3.5 w-3.5" />
                <span>{hero.resumeLabel}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Identity Card with Parallax Depth */}
          {hero.showPortrait && (
            <motion.div
              style={{ y: cardParallaxY }}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ ...APPLE_SPRING, delay: 0.1 }}
              className="lg:col-span-4"
            >
              <div className="precision-card overflow-hidden p-3">
                <div
                  className="relative aspect-[4/4.2] w-full overflow-hidden"
                  style={{
                    borderRadius: "calc(var(--card-radius) - 4px)",
                    backgroundColor: "var(--bg-page)",
                  }}
                >
                  <img
                    src={hero.portraitUrl}
                    alt="Suhail Khan"
                    className="h-full w-full object-cover object-top"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent 0%, rgba(10,10,10,0.88) 100%)",
                    }}
                  />
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl border border-white/10 bg-black/65 px-3 py-2 backdrop-blur-md">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-white/60">
                        {config.site.brandName}
                      </p>
                      <p className="text-xs font-medium text-white">
                        {hero.roleLine}
                      </p>
                    </div>
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: "var(--accent)" }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Precision Tabular Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...APPLE_SPRING, delay: 0.14 }}
          className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border sm:grid-cols-4"
          style={{
            borderColor: "var(--border-subtle)",
            backgroundColor: "var(--border-subtle)",
          }}
        >
          {hero.stats.map((stat) => (
            <div
              key={stat.id}
              className="p-5"
              style={{ backgroundColor: "var(--bg-surface)" }}
            >
              <div
                className="font-mono text-xl font-semibold tracking-tight tabular-nums sm:text-2xl"
                style={{ color: "var(--text-primary)" }}
              >
                {stat.value}
              </div>
              <div
                className="mt-1 text-xs font-medium"
                style={{ color: "var(--text-primary)" }}
              >
                {stat.label}
              </div>
              <div
                className="mt-0.5 font-mono text-[11px]"
                style={{ color: "var(--text-secondary)" }}
              >
                {stat.detail}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
