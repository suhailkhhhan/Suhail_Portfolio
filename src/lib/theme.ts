import type { ThemeSettings } from "@/types/portfolio";

export interface ThemePreset {
  id: string;
  name: string;
  description: string;
  values: Partial<ThemeSettings>;
}

export const SURGICAL_ACCENTS = [
  { name: "Electric Volt", value: "#D2FF28" },
  { name: "International Orange", value: "#FF4F00" },
  { name: "Electric Violet", value: "#8B5CF6" },
  { name: "Cobalt Blue", value: "#3B82F6" },
  { name: "Signal Cyan", value: "#06B6D4" },
];

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: "higgsfield-volt",
    name: "Cinema Volt",
    description: "Deep #050506 obsidian with #D2FF28 volt beams & 60fps glare",
    values: {
      presetName: "Cinema Volt",
      mode: "dark",
      bgPage: "#050506",
      bgSurface: "#0C0C0F",
      bgElevated: "#141419",
      textPrimary: "#F7F7F8",
      textSecondary: "#9494A0",
      accent: "#D2FF28",
      accentSecondary: "#6EE7B7",
      borderOpacity: 0.1,
      cardRadius: 12,
      backgroundMode: "kinetic-beams",
    },
  },
  {
    id: "cinema-violet",
    name: "Cinema Violet",
    description: "Studio dark backdrop with electric violet motion accent",
    values: {
      presetName: "Cinema Violet",
      mode: "dark",
      bgPage: "#06050A",
      bgSurface: "#0D0C14",
      bgElevated: "#151422",
      textPrimary: "#F8F8FA",
      textSecondary: "#9797AA",
      accent: "#8B5CF6",
      accentSecondary: "#38BDF8",
      borderOpacity: 0.1,
      cardRadius: 12,
      backgroundMode: "kinetic-beams",
    },
  },
  {
    id: "solar-orange",
    name: "Solar Obsidian",
    description: "Sharp dark monochrome with International Orange #FF4F00",
    values: {
      presetName: "Solar Obsidian",
      mode: "dark",
      bgPage: "#070708",
      bgSurface: "#0F0F12",
      bgElevated: "#18181D",
      textPrimary: "#FAFAFA",
      textSecondary: "#94949E",
      accent: "#FF4F00",
      accentSecondary: "#FB923C",
      borderOpacity: 0.1,
      cardRadius: 10,
      backgroundMode: "kinetic-beams",
    },
  },
  {
    id: "editorial-light",
    name: "Editorial Daylight",
    description: "High-contrast #FAFAFA light surface with crisp hairlines",
    values: {
      presetName: "Editorial Daylight",
      mode: "light",
      bgPage: "#FAFAFA",
      bgSurface: "#FFFFFF",
      bgElevated: "#F2F2F5",
      textPrimary: "#09090B",
      textSecondary: "#52525B",
      accent: "#2563EB",
      accentSecondary: "#FF4F00",
      borderOpacity: 0.1,
      cardRadius: 12,
      backgroundMode: "hairline-grid",
    },
  },
];

export const FONT_OPTIONS = [
  { label: "Space Grotesk", value: "Space Grotesk" },
  { label: "Inter", value: "Inter" },
  { label: "Plus Jakarta Sans", value: "Plus Jakarta Sans" },
  { label: "Syne", value: "Syne" },
  { label: "Outfit", value: "Outfit" },
];

export const MONO_FONT_OPTIONS = [
  { label: "JetBrains Mono", value: "JetBrains Mono" },
  { label: "IBM Plex Mono", value: "IBM Plex Mono" },
  { label: "Fira Code", value: "Fira Code" },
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
  return luminance > 0.54 ? "#050506" : "#FFFFFF";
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
  root.style.setProperty(
    "--font-display",
    `"${theme.fontDisplay}", "Space Grotesk", "Inter", sans-serif`
  );
  root.style.setProperty(
    "--font-body",
    `"${theme.fontBody}", "Inter", system-ui, sans-serif`
  );
  root.style.setProperty(
    "--font-mono",
    `"${theme.fontMono}", "JetBrains Mono", ui-monospace, monospace`
  );
  root.style.fontSize = `${Math.round(16 * (theme.fontScale || 1))}px`;
}
