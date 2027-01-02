import { ArrowRight, FileText, Pencil } from "lucide-react";
import { DottedAnalyticsCard } from "@/components/DottedAnalyticsCard";
import { Reveal } from "@/components/Reveal";
import { usePortfolio } from "@/context/PortfolioContext";
import { handleAnchorClick } from "@/lib/scroll";

export function HeroSection() {
  const { config, isAdminUnlocked, openAdmin } = usePortfolio();
  const { hero, contact, theme } = config;

  return (
    <section
      id="home"
      className="relative flex flex-col justify-center px-4 pb-16 pt-24 sm:px-8 lg:pb-20 lg:pt-28"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Top Availability & Location Row */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="paper-label">
              <i className="paper-dot" aria-hidden="true" />
              {hero.availabilityText}
            </span>
            {isAdminUnlocked && (
              <button
                type="button"
                onClick={() => openAdmin("hero")}
                className="tactile-btn inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border px-2 py-0.5 font-mono text-xs"
                style={{
                  borderColor: "var(--border-strong)",
                  backgroundColor: "var(--bg-surface)",
                  color: "var(--accent)",
                }}
              >
                <Pencil className="h-3 w-3" strokeWidth={1.5} />
                <span>Edit</span>
              </button>
            )}
          </div>

          <p
            className="hidden font-mono text-xs sm:block"
            style={{ color: "var(--text-secondary)" }}
          >
            {hero.eyebrowCommand}
          </p>
        </div>

        {/* Main Hero Split */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="mb-5 flex items-center gap-3">
              {hero.showPortrait && (
                <img
                  src={hero.portraitUrl}
                  alt="Suhail Khan"
                  className="h-12 w-12 rounded-xl border object-cover object-top"
                  style={{ borderColor: "var(--border-strong)" }}
                />
              )}
              <div>
                <p
                  className="text-sm font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  Suhail Khan
                </p>
                <p
                  className="text-xs"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {hero.roleLine}
                </p>
              </div>
            </div>

            <h1
              className="display-title text-4xl font-normal sm:text-5xl lg:text-[3.5rem]"
              style={{ color: "var(--text-primary)" }}
            >
              {hero.headlinePrefix.trim()}{" "}
              <span style={{ color: "var(--accent)" }}>
                {hero.headlineAccent.trim()}
              </span>{" "}
              {hero.headlineSuffix.trim()}
            </h1>

            <p
              className="mt-5 max-w-[54ch] text-base leading-relaxed sm:text-lg"
              style={{ color: "var(--text-secondary)" }}
            >
              {hero.summary}
            </p>

            {/* Primary + Secondary Action */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={hero.primaryCtaHref}
                onClick={(e) => handleAnchorClick(e, hero.primaryCtaHref)}
                className="tactile-btn accent-cta inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-lg px-5 text-sm font-medium"
              >
                <span>{hero.primaryCtaLabel}</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </a>

              <a
                href={hero.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="tactile-btn paper-tile inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-lg px-5 text-sm font-medium"
                style={{ color: "var(--text-primary)" }}
              >
                <FileText
                  className="h-4 w-4"
                  strokeWidth={1.5}
                  style={{ color: "var(--text-secondary)" }}
                />
                <span>{hero.resumeLabel}</span>
              </a>
            </div>

            <div
              className="mt-5 flex flex-wrap items-center gap-5 text-xs"
              style={{ color: "var(--text-secondary)" }}
            >
              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[var(--text-primary)]"
              >
                github.com/suhailkhhhan
              </a>
              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[var(--text-primary)]"
              >
                linkedin.com/in/suhailkhan-india
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="transition-colors hover:text-[var(--text-primary)]"
              >
                {contact.email}
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Dotted Analytics Chart */}
          <div className="lg:col-span-5">
            <DottedAnalyticsCard />
          </div>
        </div>

        {/* Quiet Paper Metric Tiles */}
        <Reveal disabled={!theme.animations.scrollReveals}>
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {hero.stats.map((stat) => (
              <div key={stat.id} className="paper-tile p-5">
                <div
                  className="display-figure text-3xl sm:text-[2rem]"
                  style={{ color: "var(--text-primary)" }}
                >
                  {stat.value}
                </div>
                <div
                  className="mt-2.5 text-sm font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  {stat.label}
                </div>
                <div
                  className="mt-1 text-xs"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {stat.detail}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
