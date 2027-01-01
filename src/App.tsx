import { Suspense, lazy } from "react";
import { MotionConfig } from "motion/react";
import { ContactSection } from "@/components/ContactSection";
import { DynamicBackground } from "@/components/DynamicBackground";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { WorkflowSection } from "@/components/WorkflowSection";
import { PortfolioProvider, usePortfolio } from "@/context/PortfolioContext";
import type { SectionKey } from "@/types/portfolio";

const AdminStudio = lazy(() =>
  import("@/components/admin/AdminStudio").then((m) => ({
    default: m.AdminStudio,
  }))
);

function PortfolioShell() {
  const { config, isAdminOpen } = usePortfolio();

  const renderSection = (key: SectionKey) => {
    switch (key) {
      case "projects":
        return <ProjectsSection key="projects" />;
      case "skills":
        return <SkillsSection key="skills" />;
      case "workflow":
        return <WorkflowSection key="workflow" />;
      case "experience":
        return <ExperienceSection key="experience" />;
      case "engineering":
        return null;
      case "contact":
        return <ContactSection key="contact" />;
      default:
        return null;
    }
  };

  return (
    <div className="relative min-h-screen">
      <DynamicBackground />
      <Navbar />
      <main>
        <HeroSection />
        {config.site.sectionOrder.map(renderSection)}
      </main>
      <Footer />
      {isAdminOpen && (
        <Suspense fallback={null}>
          <AdminStudio />
        </Suspense>
      )}
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PortfolioProvider>
        <PortfolioShell />
      </PortfolioProvider>
    </MotionConfig>
  );
}

export default App;
