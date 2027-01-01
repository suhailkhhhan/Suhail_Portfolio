import { useEffect, useRef, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  Bot,
  Camera,
  FileText,
  Play,
  Smartphone,
  Terminal,
} from "lucide-react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import BlurText from "@/components/react-bits/BlurText";
import DecryptedText from "@/components/react-bits/DecryptedText";
import LaserFlow from "@/components/react-bits/LaserFlow";
import Magnet from "@/components/react-bits/Magnet";
import ShinyText from "@/components/react-bits/ShinyText";
import TiltedCard from "@/components/react-bits/TiltedCard";
import { usePortfolio } from "@/context/PortfolioContext";

const KINETIC_EASE = [0.22, 1, 0.36, 1] as const;

const REELS = [
  {
    id: "ota",
    label: "01 // OTA SCRAPER ENGINE",
    title: "Getroombookings Autonomous Pipeline",
    tag: "LIVE PARITY STREAM",
    icon: Smartphone,
    metrics: ["AGODA_API: 200 OK", "GMAPS_NODES: ACTIVE", "MOBILE_TRIGGER: READY"],
  },
  {
    id: "vision",
    label: "02 // YOLOV3 TRAFFIC CV",
    title: "Real-Time Violation Inference",
    tag: "OPENCV + SPRING BOOT",
    icon: Camera,
    metrics: ["HELMET_MISSING: 0.94", "TRIPLE_RIDE: 0.89", "SPEED_LIMIT: DETECTED"],
  },
  {
    id: "claude",
    label: "03 // CLAUDE LINKEDIN OPS",
    title: "Autonomous AI Outreach Workflow",
    tag: "CLAUDE AUTOMATION",
    icon: Bot,
    metrics: ["SIGNAL_PARSE: OK", "TONE_CALIBRATE: 98%", "QUEUE_DISPATCH: LIVE"],
  },
  {
    id: "bi",
    label: "04 // BANKING 5-PAGE BI",
    title: "MySQL Warehouse & Power BI",
    tag: "6 RELATIONAL TABLES",
    icon: Activity,
    metrics: ["EXEC_OVERVIEW", "CREDIT_RISK_VIEWS", "BRANCH_RANKING"],
  },
] as const;

export function HeroSection() {
  const { config } = usePortfolio();
  const { hero, contact, theme } = config;
  const sectionRef = useRef<HTMLElement>(null);
  const stageCardRef = useRef<HTMLDivElement>(null);
  const [reelIndex, setReelIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 48]);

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
      ref={sectionRef}
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-4 pb-16 pt-24 sm:px-8 lg:pt-28"
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* Top System Telemetry Line */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: KINETIC_EASE }}
          className="mb-8 flex flex-wrap items-center justify-between gap-4"
        >
          <div
            className="inline-flex items-center gap-2.5 rounded-md border px-3 py-1.5"
            style={{
              borderColor: "var(--border-subtle)",
              backgroundColor:
                "color-mix(in srgb, var(--bg-surface) 80%, transparent)",
            }}
          >
            <span className="relative flex h-2 w-2">
              <span
                className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                style={{ backgroundColor: "var(--accent)" }}
              />
              <span
                className="relative inline-flex h-2 w-2 rounded-full"
                style={{ backgroundColor: "var(--accent)" }}
              />
            </span>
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
                speed={30}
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

        {/* Main Hero Split: High-Impact Typography + LaserFlow Animated 3D Stage */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: KINETIC_EASE }}
            className="lg:col-span-7"
          >
            <h1 className="display-title text-4xl font-bold sm:text-6xl lg:text-[4.25rem]">
              {theme.animations.blurText ? (
                <BlurText
                  text={hero.headlinePrefix.trim()}
                  animateBy="words"
                  effect="focus"
                  trigger="load"
                  delay={45}
                  stepDuration={0.34}
                  blur={8}
                  distance={16}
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
                  glow={0.35}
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
                  stepDuration={0.36}
                  blur={8}
                  distance={16}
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

            {/* Magnetic CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              {theme.animations.magnetButtons ? (
                <Magnet padding={44} magnetStrength={3.5}>
                  <a
                    href={hero.primaryCtaHref}
                    className="tactile-btn inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-6 py-3.5 text-sm font-semibold shadow-lg"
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
                  className="tactile-btn inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-6 py-3.5 text-sm font-semibold shadow-lg"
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
          </motion.div>

          {/* Right: Higgsfield LaserFlow + 3D TiltedCard Live System Reel */}
          <motion.div
            style={{ scale: stageScale, y: stageY }}
            className="relative lg:col-span-5"
          >
            {/* LaserFlow pouring energy onto the stage frame */}
            {theme.animations.laserFlow && theme.mode === "dark" && (
              <div
                className="pointer-events-none absolute -inset-x-24 -top-28 -bottom-10 -z-0 hidden sm:block"
                style={{
                  maskImage:
                    "radial-gradient(ellipse 62% 48% at 50% 56%, #000 18%, rgba(0,0,0,0.65) 55%, transparent 96%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 62% 48% at 50% 56%, #000 18%, rgba(0,0,0,0.65) 55%, transparent 96%)",
                }}
              >
                <LaserFlow
                  surfaceRef={stageCardRef}
                  color={theme.accent}
                  intensity={0.95}
                  beamWidth={3.2}
                  spread={0.88}
                  spill={0.62}
                  fog={0.35}
                  streaks={0.45}
                  mouseInteraction
                />
              </div>
            )}

            <div ref={stageCardRef} className="relative z-10">
              <TiltedCard
                containerHeight="auto"
                containerWidth="100%"
                imageHeight="auto"
                imageWidth="100%"
                rotateAmplitude={theme.animations.tiltedCards ? 9 : 0}
                scaleOnHover={theme.animations.tiltedCards ? 1.02 : 1}
                glare={0.32}
                glareColor={theme.accent}
                showTooltip={false}
                radius={theme.cardRadius}
              >
                <div className="cinema-surface overflow-hidden p-5">
                  {/* Top Creator Header */}
                  <div className="flex items-center justify-between gap-3 border-b pb-4" style={{ borderColor: "var(--border-subtle)" }}>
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
                      className="rounded border px-2 py-0.5 font-mono text-[10px]"
                      style={{
                        borderColor: "var(--border-subtle)",
                        color: "var(--text-secondary)",
                      }}
                    >
                      LIVE REEL
                    </span>
                  </div>

                  {/* Animated Cycling AI / System Canvas */}
                  <div
                    className="relative mt-4 h-56 overflow-hidden rounded-xl border p-4"
                    style={{
                      borderColor: "var(--border-subtle)",
                      backgroundColor: "var(--bg-page)",
                    }}
                  >
                    {/* Animated Scanning Laser Line */}
                    <motion.div
                      animate={{ y: [0, 210, 0] }}
                      transition={{
                        duration: 3.4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-60"
                      style={{
                        backgroundColor: "var(--accent)",
                        boxShadow: "0 0 12px var(--accent)",
                      }}
                    />

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeReel.id}
                        initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                        transition={{ duration: 0.35, ease: KINETIC_EASE }}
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

                        {/* Animated Live Telemetry Simulation Bars */}
                        <div className="space-y-2">
                          {activeReel.metrics.map((metric, idx) => (
                            <motion.div
                              key={metric}
                              initial={{ opacity: 0, x: -8 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: idx * 0.08 }}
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
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Interactive Reel Switcher Pills */}
                  <div className="mt-3 grid grid-cols-4 gap-1.5">
                    {REELS.map((r, i) => {
                      const active = i === reelIndex;
                      return (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() => setReelIndex(i)}
                          aria-label={`Preview ${r.title}`}
                          className="h-1.5 overflow-hidden rounded-full transition-colors"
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
              </TiltedCard>
            </div>
          </motion.div>
        </div>

        {/* Kinetic Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.14, ease: KINETIC_EASE }}
          className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border sm:grid-cols-4"
          style={{
            borderColor: "var(--border-subtle)",
            backgroundColor: "var(--border-subtle)",
          }}
        >
          {hero.stats.map((stat) => (
            <div
              key={stat.id}
              className="p-5 transition-colors hover:bg-white/[0.02]"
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
        </motion.div>
      </div>
    </section>
  );
}
