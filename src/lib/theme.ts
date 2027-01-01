import type { ThemeSettings } from "@/types/portfolio";

export interface ThemePreset {
  id: string;
  name: string;
  description: string;
  values: Partial<ThemeSettings>;
}

export const SURGICAL_ACCENTS = [
  { name: "Higgsfield Volt", value: "#D2FF28" },
  { name: "International Orange", value: "#FF4F00" },
  { name: "Electric Violet", value: "#8B5CF6" },
  { name: "Electric Cobalt", value: "#3B82F6" },
  { name: "Signal Cyan", value: "#06B6D4" },
];

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: "higgsfield-cinema",
    name: "Higgsfield Cinema",
    description: "Deep #050506 cinema black with Acid Volt #D2FF28 shader beams",
    values: {
      presetName: "Higgsfield Cinema",
      mode: "dark",
      bgPage: "#050506",
      bgSurface: "#0B0B0E",
      bgElevated: "#121217",
      textPrimary: "#F7F7F8",
      textSecondary: "#90909A",
      accent: "#D2FF28",
      accentSecondary: "#6EE7B7",
      borderOpacity: 0.1,
      cardRadius: 16,
      glassBlur: 18,
      backgroundMode: "beams",
      grainEnabled: true,
    },
  },
  {
    id: "cinema-violet",
    name: "Cinema Violet",
    description: "Obsidian AI studio with electric violet shader beams",
    values: {
      presetName: "Cinema Violet",
      mode: "dark",
      bgPage: "#050509",
      bgSurface: "#0B0B12",
      bgElevated: "#13131E",
      textPrimary: "#F8F8FA",
      textSecondary: "#9494A6",
      accent: "#8B5CF6",
      accentSecondary: "#38BDF8",
      borderOpacity: 0.1,
      cardRadius: 16,
      glassBlur: 18,
      backgroundMode: "beams",
      grainEnabled: true,
    },
  },
  {
    id: "solar-orange",
    name: "Solar Obsidian",
    description: "High-contrast #070708 dark canvas with International Orange #FF4F00",
    values: {
      presetName: "Solar Obsidian",
      mode: "dark",
      bgPage: "#070708",
      bgSurface: "#0E0E11",
      bgElevated: "#16161B",
      textPrimary: "#FAFAFA",
      textSecondary: "#94949E",
      accent: "#FF4F00",
      accentSecondary: "#FB923C",
      borderOpacity: 0.1,
      cardRadius: 16,
      glassBlur: 16,
      backgroundMode: "beams",
      grainEnabled: false,
    },
  },
  {
    id: "studio-light",
    name: "Studio Daylight",
    description: "Clean #FAFAFA studio light with crisp hairlines",
    values: {
      presetName: "Studio Daylight",
      mode: "light",
      bgPage: "#FAFAFA",
      bgSurface: "#FFFFFF",
      bgElevated: "#F2F2F5",
      textPrimary: "#09090B",
      textSecondary: "#52525B",
      accent: "#2563EB",
      accentSecondary: "#FF4F00",
      borderOpacity: 0.09,
      cardRadius: 16,
      glassBlur: 16,
      backgroundMode: "hairline-grid",
      grainEnabled: false,
    },
  },
];

export const FONT_OPTIONS = [
  { label: "Space Grotesk", value: "Space Grotesk" },
  { label: "Inter", value: "Inter" },
  { label: "Geist", value: "Geist" },
  { label: "Plus Jakarta Sans", value: "Plus Jakarta Sans" },
  { label: "Syne", value: "Syne" },
];

export const MONO_FONT_OPTIONS = [
  { label: "JetBrains Mono", value: "JetBrains Mono" },
  { label: "Geist Mono", value: "Geist Mono" },
  { label: "IBM Plex Mono", value: "IBM Plex Mono" },
];

const loadedFonts = new Set<string>([
  "Space Grotesk",
  "Inter",
  "JetBrains Mono",
]);

export function ensureGoogleFont(family: string) {
  if (!family || loadedFonts.has(family) || typeof document === "undefined") return;
  loadedFonts.add(family);
  const encoded = encodeURIComponent(family).replace(/%20/g, "+");
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = `https://fonts.googleapis.com/css2?family=${encoded}:wght@300;400;500;600;700&display=swap`;
  document.head.appendChild(link);
}

export function hexToRgbString(hex: string): string {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const num = parseInt(full.slice(0, 6), 16);
  if (Number.isNaN(num)) return "210, 255, 40";
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
}

export function getContrastInk(hex: string): string {
  const [r, g, b] = hexToRgbString(hex)
    .split(",")
    .map((n) => Number(n.trim()) / 255);
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance > 0.56 ? "#050506" : "#FFFFFF";
}

export function applyThemeToDocument(theme: ThemeSettings) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;

  ensureGoogleFont(theme.fontDisplay);
  ensureGoogleFont(theme.fontBody);
  ensureGoogleFont(theme.fontMono);

  root.dataset.themeMode = theme.mode;
  root.style.setProperty("--bg-page", theme.bgPage);
  root.style.setProperty("--bg-surface", theme.bgSurface);
  root.style.setProperty("--bg-elevated", theme.bgElevated);
  root.style.setProperty("--text-primary", theme.textPrimary);
  root.style.setProperty("--text-secondary", theme.textSecondary);
  root.style.setProperty("--accent", theme.accent);
  root.style.setProperty("--accent-ink", getContrastInk(theme.accent));
  root.style.setProperty("--accent-rgb", hexToRgbString(theme.accent));
  root.style.setProperty("--accent-secondary", theme.accentSecondary);
  root.style.setProperty(
    "--border-subtle",
    theme.mode === "light"
      ? `rgba(9, 9, 11, ${theme.borderOpacity})`
      : `rgba(255, 255, 255, ${theme.borderOpacity})`
  );
  root.style.setProperty(
    "--border-strong",
    theme.mode === "light"
      ? `rgba(9, 9, 11, ${Math.min(0.24, theme.borderOpacity * 2.1)})`
      : `rgba(255, 255, 255, ${Math.min(0.26, theme.borderOpacity * 2.2)})`
  );
  root.style.setProperty("--card-radius", `${theme.cardRadius}px`);
  root.style.setProperty("--glass-blur", `${theme.glassBlur}px`);
  root.style.setProperty(
    "--font-display",
    `"${theme.fontDisplay}", "Space Grotesk", "Inter", sans-serif`
  );
  root.style.setProperty(
    "--font-body",
    `"${theme.fontBody}", "Inter", -apple-system, BlinkMacSystemFont, sans-serif`
  );
  root.style.setProperty(
    "--font-mono",
    `"${theme.fontMono}", "JetBrains Mono", ui-monospace, monospace`
  );
  root.style.fontSize = `${Math.round(16 * (theme.fontScale || 1))}px`;
}
