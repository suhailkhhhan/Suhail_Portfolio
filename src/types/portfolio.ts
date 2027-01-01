export type BackgroundMode =
  | "beams"
  | "hairline-grid"
  | "radial-horizon"
  | "gradient"
  | "image"
  | "solid";

export type SectionKey = "experience" | "projects" | "skills" | "contact";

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
    heroBeams: boolean;
    laserFlow: boolean;
    scrollVelocity: boolean;
    tiltedCards: boolean;
    blurText: boolean;
    decryptedText: boolean;
    shinyText: boolean;
    spotlightCards: boolean;
    magnetButtons: boolean;
    springSpeed: "snappy" | "balanced" | "calm";
  };
}

export interface HeroStat {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export interface ExperienceCardHighlight {
  id: string;
  title: string;
  tag: string;
  description: string;
  metricBadge: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  badge: string;
  period: string;
  location: string;
  summary: string;
  architectureFlow: string[];
  pillars: ExperienceCardHighlight[];
  highlights: string[];
  certificateImageUrl?: string;
  certificateTitle?: string;
}

export interface CaseStudyProject {
  id: string;
  title: string;
  category: "ai-systems" | "data-bi";
  badge: string;
  architectureFlow: string[];
  techStack: string[];
  summary: string;
  problemStatement: string;
  architectureNotes: string[];
  impactOutcome: string;
  imageUrl: string;
  codeUrl: string;
  liveUrl?: string;
  featured: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  caption: string;
  items: string[];
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SectionMeta {
  visible: boolean;
  eyebrow: string;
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
    eyebrowCommand: string;
    headlinePrefix: string;
    headlineAccent: string;
    headlineSuffix: string;
    roleLine: string;
    summary: string;
    portraitUrl: string;
    showPortrait: boolean;
    resumeUrl: string;
    resumeLabel: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    stats: HeroStat[];
  };
  sections: Record<SectionKey, SectionMeta>;
  experience: ExperienceItem[];
  projects: CaseStudyProject[];
  skillGroups: SkillGroup[];
  contact: {
    heading: string;
    subtitle: string;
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
