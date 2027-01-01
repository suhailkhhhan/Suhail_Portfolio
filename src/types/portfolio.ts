export type BackgroundMode =
  | "cursor-grid"
  | "graphite-glow"
  | "gradient"
  | "image"
  | "solid";

export type SectionKey =
  | "projects"
  | "skills"
  | "workflow"
  | "experience"
  | "engineering"
  | "contact";

export interface ThemeSettings {
  presetName: string;
  mode: "dark" | "light";
  bgPage: string;
  bgSurface: string;
  bgElevated: string;
  textPrimary: string;
  textSecondary: string;
  accent: string;
  accentSecondary: string;
  borderOpacity: number;
  cardRadius: number;
  glassBlur: number;
  fontDisplay: string;
  fontBody: string;
  fontMono: string;
  fontScale: number;
  backgroundMode: BackgroundMode;
  backgroundGradient: string;
  backgroundImageUrl: string;
  backgroundImageOpacity: number;
  backgroundImageBlur: number;
  grainEnabled: boolean;
  gridCellSize: number;
  animations: {
    blurText: boolean;
    spotlightCards: boolean;
    magnetButtons: boolean;
    countUpMetrics: boolean;
    skillMarquee: boolean;
    springSpeed: "snappy" | "balanced" | "calm";
  };
}

export interface HeroStat {
  id: string;
  value: number;
  prefix?: string;
  suffix?: string;
  displayOverride?: string;
  label: string;
  detail: string;
}

export interface CaseStudyProject {
  id: string;
  title: string;
  category: "analytics" | "engineering";
  badge: string;
  techStack: string[];
  summary: string;
  businessQuestion: string;
  approach: string[];
  keyFinding: string;
  recommendation: string;
  imageUrl: string;
  codeUrl: string;
  liveUrl?: string;
  featured: boolean;
}

export interface SkillItem {
  id: string;
  name: string;
  category: "Analytics & BI" | "Data & Databases" | "Backend & Web";
  iconKey:
    | "python"
    | "sql"
    | "powerbi"
    | "excel"
    | "mysql"
    | "postgresql"
    | "java"
    | "springboot"
    | "html"
    | "css"
    | "custom";
  customIconUrl?: string;
  proficiency: string;
}

export interface WorkflowStep {
  id: string;
  stepNumber: string;
  title: string;
  toolTag: string;
  summary: string;
  deliverable: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location?: string;
  highlights: string[];
  certificateImageUrl?: string;
  certificateTitle?: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SectionMeta {
  visible: boolean;
  heading: string;
  highlight: string;
  subtitle: string;
}

export interface PortfolioConfig {
  version: number;
  updatedAt: string;
  site: {
    pageTitle: string;
    brandName: string;
    brandTag: string;
    navItems: NavItem[];
    sectionOrder: SectionKey[];
    footerText: string;
    copyrightYear: string;
  };
  hero: {
    availabilityText: string;
    name: string;
    roleLine: string;
    summary: string;
    portraitUrl: string;
    resumeUrl: string;
    resumeLabel: string;
    secondaryCtaLabel: string;
    secondaryCtaUrl: string;
    stats: HeroStat[];
  };
  sections: Record<SectionKey, SectionMeta>;
  projects: CaseStudyProject[];
  skills: SkillItem[];
  workflow: WorkflowStep[];
  experience: ExperienceItem[];
  contact: {
    formEndpoint: string;
    email: string;
    location: string;
    availabilityNote: string;
    githubUrl: string;
    linkedinUrl: string;
    submitButtonLabel: string;
  };
  theme: ThemeSettings;
}
