import type { ThemeSettings } from "@/types/portfolio";

export interface ThemePreset {
  id: string;
  name: string;
  description: string;
  values: Partial<ThemeSettings>;
}

export const SURGICAL_ACCENTS = [
  { name: "International Orange", value: "#FF4F00" },
  { name: "Electric Cobalt", value: "#2563EB" },
  { name: "Signal Emerald", value: "#10B981" },
  { name: "Crimson Red", value: "#E11D48" },
  { name: "Amber Gold", value: "#F59E0B" },
];

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: "obsidian-orange",
    name: "Obsidian Precision",
    description: "Linear #0A0A0A monochrome with International Orange accent",
    values: {
      presetName: "Obsidian Precision",
      mode: "dark",
      bgPage: "#0A0A0A",
      bgSurface: "#111112",
      bgElevated: "#171719",
      textPrimary: "#FAFAFA",
      textSecondary: "#8E8E93",
      accent: "#FF4F00",
      accentSecondary: "#FF7A3D",
      borderOpacity: 0.09,
      cardRadius: 16,
      glassBlur: 16,
      backgroundMode: "hairline-grid",
      grainEnabled: false,
    },
  },
  {
    id: "obsidian-cobalt",
    name: "Obsidian Cobalt",
    description: "Monochrome dark engineering canvas with Electric Cobalt accent",
    values: {
      presetName: "Obsidian Cobalt",
      mode: "dark",
      bgPage: "#0A0A0A",
      bgSurface: "#101114",
      bgElevated: "#16181D",
      textPrimary: "#F8FAFC",
      textSecondary: "#94A3B8",
      accent: "#2563EB",
      accentSecondary: "#60A5FA",
      borderOpacity: 0.09,
      cardRadius: 16,
      glassBlur: 16,
      backgroundMode: "hairline-grid",
      grainEnabled: false,
    },
  },
  {
    id: "apple-paper",
    name: "Apple Paper",
    description: "High-contrast #FAFAFA daylight canvas with crisp hairlines",
    values: {
      presetName: "Apple Paper",
      mode: "light",
      bgPage: "#FAFAFA",
      bgSurface: "#FFFFFF",
      bgElevated: "#F4F4F5",
      textPrimary: "#09090B",
      textSecondary: "#52525B",
      accent: "#FF4F00",
      accentSecondary: "#2563EB",
      borderOpacity: 0.09,
      cardRadius: 16,
      glassBlur: 18,
      backgroundMode: "hairline-grid",
      grainEnabled: false,
    },
  },
  {
    id: "graphite-emerald",
    name: "Graphite Emerald",
    description: "Matte charcoal studio surfaces with emerald telemetry accent",
    values: {
      presetName: "Graphite Emerald",
      mode: "dark",
      bgPage: "#070708",
      bgSurface: "#111113",
      bgElevated: "#18181B",
      textPrimary: "#F4F4F5",
      textSecondary: "#A1A1AA",
      accent: "#10B981",
      accentSecondary: "#34D399",
      borderOpacity: 0.09,
      cardRadius: 16,
      glassBlur: 18,
      backgroundMode: "radial-horizon",
      grainEnabled: true,
    },
  },
];

export const FONT_OPTIONS = [
  { label: "Inter", value: "Inter" },
  { label: "Geist", value: "Geist" },
  { label: "Plus Jakarta Sans", value: "Plus Jakarta Sans" },
  { label: "Space Grotesk", value: "Space Grotesk" },
  { label: "Instrument Serif", value: "Instrument Serif" },
];

export const MONO_FONT_OPTIONS = [
  { label: "JetBrains Mono", value: "JetBrains Mono" },
  { label: "Geist Mono", value: "Geist Mono" },
  { label: "IBM Plex Mono", value: "IBM Plex Mono" },
];

const loadedFonts = new Set<string>(["Inter", "Geist", "JetBrains Mono"]);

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
  if (Number.isNaN(num)) return "255, 79, 0";
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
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
    `"${theme.fontDisplay}", "Inter", "Geist", -apple-system, BlinkMacSystemFont, sans-serif`
  );
  root.style.setProperty(
    "--font-body",
    `"${theme.fontBody}", "Inter", "Geist", -apple-system, BlinkMacSystemFont, sans-serif`
  );
  root.style.setProperty(
    "--font-mono",
    `"${theme.fontMono}", "JetBrains Mono", ui-monospace, monospace`
  );
  root.style.fontSize = `${Math.round(16 * (theme.fontScale || 1))}px`;
}
