import {
  BarChart3,
  Code2,
  Database,
  FileSpreadsheet,
  Layers,
  Palette,
  Server,
  Sparkles,
  Terminal,
} from "lucide-react";
import type { SkillItem } from "@/types/portfolio";

interface SkillIconProps {
  iconKey: SkillItem["iconKey"];
  customUrl?: string;
  name: string;
  className?: string;
}

export function SkillIcon({
  iconKey,
  customUrl,
  name,
  className = "h-7 w-7",
}: SkillIconProps) {
  if (iconKey === "custom" && customUrl) {
    return (
      <img
        src={customUrl}
        alt={name}
        className={`${className} rounded object-contain`}
      />
    );
  }

  switch (iconKey) {
    case "python":
      return (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
          alt="Python"
          className={`${className} object-contain`}
        />
      );
    case "sql":
      return (
        <div
          className="flex h-10 w-10 items-center justify-center rounded-xl border"
          style={{
            borderColor: "var(--border-subtle)",
            backgroundColor: "color-mix(in srgb, var(--accent) 12%, transparent)",
            color: "var(--accent)",
          }}
        >
          <Database className="h-5 w-5" />
        </div>
      );
    case "powerbi":
      return (
        <div
          className="flex h-10 w-10 items-center justify-center rounded-xl border"
          style={{
            borderColor: "rgba(245, 158, 11, 0.25)",
            backgroundColor: "rgba(245, 158, 11, 0.12)",
            color: "#fbbf24",
          }}
        >
          <BarChart3 className="h-5 w-5" />
        </div>
      );
    case "excel":
      return (
        <div
          className="flex h-10 w-10 items-center justify-center rounded-xl border"
          style={{
            borderColor: "rgba(16, 185, 129, 0.28)",
            backgroundColor: "rgba(16, 185, 129, 0.12)",
            color: "#34d399",
          }}
        >
          <FileSpreadsheet className="h-5 w-5" />
        </div>
      );
    case "mysql":
      return (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg"
          alt="MySQL"
          className={`${className} object-contain`}
        />
      );
    case "postgresql":
      return (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg"
          alt="PostgreSQL"
          className={`${className} object-contain`}
        />
      );
    case "java":
      return (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg"
          alt="Java"
          className={`${className} object-contain`}
        />
      );
    case "springboot":
      return (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg"
          alt="Spring Boot"
          className={`${className} object-contain`}
        />
      );
    case "html":
      return (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg"
          alt="HTML5"
          className={`${className} object-contain`}
        />
      );
    case "css":
      return (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg"
          alt="CSS3"
          className={`${className} object-contain`}
        />
      );
    default:
      return (
        <div
          className="flex h-10 w-10 items-center justify-center rounded-xl border"
          style={{
            borderColor: "var(--border-subtle)",
            color: "var(--accent)",
          }}
        >
          {name.toLowerCase().includes("api") ? (
            <Server className="h-5 w-5" />
          ) : name.toLowerCase().includes("css") ? (
            <Palette className="h-5 w-5" />
          ) : name.toLowerCase().includes("sql") ? (
            <Terminal className="h-5 w-5" />
          ) : name.toLowerCase().includes("data") ? (
            <Layers className="h-5 w-5" />
          ) : name.toLowerCase().includes("ai") ? (
            <Sparkles className="h-5 w-5" />
          ) : (
            <Code2 className="h-5 w-5" />
          )}
        </div>
      );
  }
}
