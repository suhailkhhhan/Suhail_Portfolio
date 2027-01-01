import { useEffect, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  Bot,
  Camera,
  FileText,
  Pencil,
  Play,
  Smartphone,
  Terminal,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import AnimatedContent from "@/components/react-bits/AnimatedContent";
import BlurText from "@/components/react-bits/BlurText";
import DecryptedText from "@/components/react-bits/DecryptedText";
import GlareHover from "@/components/react-bits/GlareHover";
import Magnet from "@/components/react-bits/Magnet";
import ShinyText from "@/components/react-bits/ShinyText";
import { usePortfolio } from "@/context/PortfolioContext";

const KINETIC_EASE = [0.22, 1, 0.36, 1] as const;

const REELS = [
  {
    id: "ota",
    label: "01 // OTA SCRAPER ENGINE",
    title: "Getroombookings Autonomous Pipeline",
    icon: Smartphone,
    metrics: [
      "AGODA_API: 200 OK",
      "GMAPS_NODES: ACTIVE",
      "MOBILE_TRIGGER: READY",
    ],
  },
  {
    id: "vision",
    label: "02 // YOLOV3 TRAFFIC CV",
    title: "Real-Time Violation Inference",
    icon: Camera,
    metrics: [
      "HELMET_MISSING: 0.94",
      "TRIPLE_RIDE: 0.89",
      "SPEED_LIMIT: DETECTED",
    ],
  },
  {
    id: "claude",
    label: "03 // CLAUDE LINKEDIN OPS",
    title: "Autonomous AI Outreach Workflow",
    icon: Bot,
    metrics: [
      "SIGNAL_PARSE: OK",
      "TONE_CALIBRATE: 98%",
      "QUEUE_DISPATCH: LIVE",
    ],
  },
  {
    id: "bi",
    label: "04 // BANKING 5-PAGE BI",
    title: "MySQL Warehouse & Power BI",
    icon: Activity,
    metrics: ["EXEC_OVERVIEW", "CREDIT_RISK_VIEWS", "BRANCH_RANKING"],
  },
] as const;

export function HeroSection() {
  const { config, isAdminUnlocked, openAdmin } = usePortfolio();
  const { hero, contact, theme } = config;
  const [reelIndex, setReelIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setReelIndex((prev) => (prev + 1) % REELS.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, []);

  const activeReel = REELS[reelIndex];
  const ReelIcon = activeReel.icon;

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-4 pb-16 pt-24 sm:px-8 lg:pt-28"
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* Top System Telemetry Line */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div
              className="inline-flex items-center gap-2.5 rounded-md border px-3 py-1.5"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-surface)",
              }}
            >
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: "var(--accent)" }}
              />
              <span className="mono-tag text-[11px]">
                {hero.availabilityText}
              </span>
            </div>
            {isAdminUnlocked && (
              <button
                type="button"
                onClick={() => openAdmin("hero")}
                className="tactile-btn inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded border px-2 py-1 font-mono text-[10px]"
                style={{
                  borderColor: "var(--border-strong)",
                  backgroundColor: "var(--bg-surface)",
                  color: "var(--accent)",
                }}
              >
                <Pencil className="h-2.5 w-2.5" />
                <span>Edit Hero</span>
              </button>
            )}
          </div>

          <div
            className="hidden items-center gap-2 font-mono text-[11px] sm:inline-flex"
            style={{ color: "var(--text-secondary)" }}
          >
            <Terminal
              className="h-3.5 w-3.5"
              style={{ color: "var(--accent)" }}
            />
            {theme.animations.decryptedText ? (
              <DecryptedText
                text={hero.eyebrowCommand}
                animateOn="view"
                speed={28}
                maxIterations={8}
                sequential
                revealDirection="start"
                scrambleColor={theme.accent}
              />
            ) : (
              <span>{hero.eyebrowCommand}</span>
            )}
          </div>
        </div>

        {/* Main Hero Split */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="display-title text-4xl font-bold sm:text-6xl lg:text-[4.25rem]">
              {theme.animations.blurText ? (
                <BlurText
                  text={hero.headlinePrefix.trim()}
                  animateBy="words"
                  effect="blur"
                  trigger="load"
                  delay={40}
                  stepDuration={0.28}
                  blur={6}
                  distance={12}
                  className="inline-flex"
                />
              ) : (
                <span>{hero.headlinePrefix.trim()}</span>
              )}{" "}
              {theme.animations.shinyText ? (
                <ShinyText
                  text={hero.headlineAccent.trim()}
                  color={theme.accent}
                  shineColor="#ffffff"
                  speed={2.4}
                  delay={1}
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
                  effect="blur"
                  trigger="load"
                  delay={50}
                  stepDuration={0.3}
                  blur={6}
                  distance={12}
                  className="inline-flex"
                />
              ) : (
                <span>{hero.headlineSuffix.trim()}</span>
              )}
            </h1>

            <p
              className="mt-6 max-w-[60ch] text-base leading-relaxed sm:text-lg"
              style={{ color: "var(--text-secondary)" }}
            >
              {hero.summary}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              {theme.animations.magnetButtons ? (
                <Magnet padding={36} magnetStrength={3.5}>
                  <a
                    href={hero.primaryCtaHref}
                    className="tactile-btn inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-6 py-3.5 text-sm font-semibold"
                    style={{
                      backgroundColor: "var(--accent)",
                      color: "var(--accent-ink)",
                    }}
                  >
                    <Play className="h-4 w-4 fill-current" />
                    <span>{hero.primaryCtaLabel}</span>
                  </a>
                </Magnet>
              ) : (
                <a
                  href={hero.primaryCtaHref}
                  className="tactile-btn inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-6 py-3.5 text-sm font-semibold"
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--accent-ink)",
                  }}
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>{hero.primaryCtaLabel}</span>
                </a>
              )}

              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="tactile-btn inline-flex items-center gap-2 whitespace-nowrap rounded-lg border px-5 py-3.5 text-sm font-medium"
                style={{
                  borderColor: "var(--border-strong)",
                  backgroundColor: "var(--bg-surface)",
                  color: "var(--text-primary)",
                }}
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4 opacity-70" />
              </a>

              <a
                href={hero.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="tactile-btn inline-flex items-center gap-2 whitespace-nowrap rounded-lg border px-5 py-3.5 text-sm font-medium"
                style={{
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-secondary)",
                }}
              >
                <FileText className="h-4 w-4" />
                <span>{hero.resumeLabel}</span>
              </a>
            </div>
          </div>

          {/* Right: 60fps Live System Reel with GlareHover */}
          <div className="lg:col-span-5">
            <GlareHover
              width="100%"
              height="auto"
              borderRadius={`${theme.cardRadius}px`}
              glareColor={theme.accent}
              glareOpacity={theme.animations.glareCards ? 0.28 : 0}
              glareSize={35}
              mode="hover"
            >
              <div className="cinema-surface w-full overflow-hidden p-5">
                <div
                  className="flex items-center justify-between gap-3 border-b pb-4"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  <div className="flex items-center gap-3">
                    {hero.showPortrait && (
                      <img
                        src={hero.portraitUrl}
                        alt="Suhail Khan"
                        className="h-11 w-11 rounded-lg border object-cover object-top"
                        style={{ borderColor: "var(--accent)" }}
                      />
                    )}
                    <div>
                      <p
                        className="text-sm font-semibold"
                        style={{ color: "var(--text-primary)" }}
                      >
                        Suhail Khan
                      </p>
                      <p
                        className="font-mono text-[10px] uppercase tracking-wider"
                        style={{ color: "var(--accent)" }}
                      >
                        {hero.roleLine}
                      </p>
                    </div>
                  </div>
                  <span
                    className="shrink-0 whitespace-nowrap rounded border px-2 py-0.5 font-mono text-[10px]"
                    style={{
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    LIVE REEL
                  </span>
                </div>

                {/* GPU-Only Animated Live Telemetry Screen */}
                <div
                  className="relative mt-4 h-56 overflow-hidden rounded-lg border p-4"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-page)",
                  }}
                >
                  <motion.div
                    animate={{ y: [0, 200, 0] }}
                    transition={{
                      duration: 3.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-65"
                    style={{ backgroundColor: "var(--accent)" }}
                  />

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeReel.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.28, ease: KINETIC_EASE }}
                      className="flex h-full flex-col justify-between"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p
                            className="font-mono text-[10px]"
                            style={{ color: "var(--accent)" }}
                          >
                            {activeReel.label}
                          </p>
                          <h3
                            className="mt-1 text-base font-semibold"
                            style={{ color: "var(--text-primary)" }}
                          >
                            {activeReel.title}
                          </h3>
                        </div>
                        <div
                          className="flex h-8 w-8 items-center justify-center rounded-lg border"
                          style={{
                            borderColor: "var(--border-subtle)",
                            color: "var(--accent)",
                          }}
                        >
                          <ReelIcon className="h-4 w-4" />
                        </div>
                      </div>

                      <div className="space-y-2">
                        {activeReel.metrics.map((metric) => (
                          <div
                            key={metric}
                            className="flex items-center justify-between rounded-lg border px-3 py-1.5 font-mono text-[11px]"
                            style={{
                              borderColor: "var(--border-subtle)",
                              backgroundColor: "var(--bg-surface)",
                            }}
                          >
                            <span style={{ color: "var(--text-primary)" }}>
                              {metric}
                            </span>
                            <span
                              className="h-1.5 w-1.5 rounded-full"
                              style={{ backgroundColor: "var(--accent)" }}
                            />
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Reel Switcher */}
                <div className="mt-3 grid grid-cols-4 gap-1.5">
                  {REELS.map((r, i) => {
                    const active = i === reelIndex;
                    return (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setReelIndex(i)}
                        aria-label={`Preview ${r.title}`}
                        className="h-1.5 rounded-full transition-colors"
                        style={{
                          backgroundColor: active
                            ? "var(--accent)"
                            : "var(--border-subtle)",
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            </GlareHover>
          </div>
        </div>

        {/* Metrics Strip */}
        <AnimatedContent
          trigger="mount"
          distance={24}
          duration={0.55}
          delay={0.12}
          disabled={!theme.animations.scrollReveals}
        >
          <div
            className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border sm:grid-cols-4"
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
                  className="font-mono text-2xl font-bold tracking-tight tabular-nums"
                  style={{ color: "var(--accent)" }}
                >
                  {stat.value}
                </div>
                <div
                  className="mt-1 text-xs font-semibold"
                  style={{ color: "var(--text-primary)" }}
                >
                  {stat.label}
                </div>
                <div
                  className="mt-0.5 font-mono text-[10px]"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {stat.detail}
                </div>
              </div>
            ))}
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
