import {
  Briefcase,
  Cpu,
  Github,
  Home,
  Layers,
  Linkedin,
  Mail,
  SlidersHorizontal,
} from "lucide-react";
import Dock, { type DockItemData } from "@/components/react-bits/Dock";
import { usePortfolio } from "@/context/PortfolioContext";

export function FloatingDock() {
  const { config, openAdmin } = usePortfolio();
  if (!config.theme.animations.macDock) return null;

  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const items: DockItemData[] = [
    {
      label: "Overview",
      icon: <Home className="h-4 w-4" />,
      onClick: () => jumpTo("home"),
    },
    {
      label: "Getroombookings",
      icon: <Briefcase className="h-4 w-4" />,
      onClick: () => jumpTo("experience"),
    },
    {
      label: "Systems",
      icon: <Cpu className="h-4 w-4" />,
      onClick: () => jumpTo("projects"),
    },
    {
      label: "Capabilities",
      icon: <Layers className="h-4 w-4" />,
      onClick: () => jumpTo("skills"),
    },
    {
      label: "Connect",
      icon: <Mail className="h-4 w-4" />,
      onClick: () => jumpTo("contact"),
    },
    { separator: true },
    {
      label: "LinkedIn",
      icon: <Linkedin className="h-4 w-4" />,
      onClick: () =>
        window.open(config.contact.linkedinUrl, "_blank", "noreferrer"),
    },
    {
      label: "GitHub",
      icon: <Github className="h-4 w-4" />,
      onClick: () =>
        window.open(config.contact.githubUrl, "_blank", "noreferrer"),
    },
    {
      label: "Admin Studio",
      icon: <SlidersHorizontal className="h-4 w-4" />,
      onClick: openAdmin,
    },
  ];

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 hidden h-24 sm:block">
      <div className="pointer-events-auto relative h-full w-full">
        <Dock
          items={items}
          position="bottom"
          theme={config.theme.mode}
          accentColor={config.theme.accent}
          baseItemSize={42}
          magnification={58}
          panelHeight={56}
          distance={140}
          gap={8}
          roundness={0.55}
          showIndicators={false}
        />
      </div>
    </div>
  );
}
