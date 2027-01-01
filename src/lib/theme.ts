import type { ThemeSettings } from "@/types/portfolio";

export interface ThemePreset {
  id: string;
  name: string;
  description: string;
  values: Partial<ThemeSettings>;
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: "graphite-studio",
    name: "Graphite Studio",
    description: "Obsidian matte surfaces, crisp hairlines, emerald data accent",
    values: {
      presetName: "Graphite Studio",
      mode: "dark",
      bgPage: "#070708",
      bgSurface: "#111114",
      bgElevated: "#18181c",
      textPrimary: "#f1f1f3",
      textSecondary: "#9ca3af",
      accent: "#10b981",
      accentSecondary: "#22d3ee",
      borderOpacity: 0.1,
      cardRadius: 20,
      glassBlur: 20,
      backgroundMode: "cursor-grid",
      grainEnabled: true,
    },
  },
  {
    id: "blue-night",
    name: "Midnight Cyan",
    description: "Deep slate navy lit by cool cyan and cobalt accents",
    values: {
      presetName: "Midnight Cyan",
      mode: "dark",
      bgPage: "#050914",
      bgSurface: "#0b1222",
      bgElevated: "#121c33",
      textPrimary: "#eef4ff",
      textSecondary: "#94a3b8",
      accent: "#38bdf8",
      accentSecondary: "#818cf8",
      borderOpacity: 0.12,
      cardRadius: 20,
      glassBlur: 22,
      backgroundMode: "graphite-glow",
      grainEnabled: true,
    },
  },
  {
    id: "apple-light",
    name: "Apple Paper Light",
    description: "Clean sunlit paper surfaces with refined ink contrast",
    values: {
      presetName: "Apple Paper Light",
      mode: "light",
      bgPage: "#f5f5f7",
      bgSurface: "#ffffff",
      bgElevated: "#fbfbfd",
      textPrimary: "#1d1d1f",
      textSecondary: "#6e6e73",
      accent: "#0071e3",
      accentSecondary: "#0f766e",
      borderOpacity: 0.1,
      cardRadius: 22,
      glassBlur: 20,
      backgroundMode: "cursor-grid",
      grainEnabled: false,
    },
  },
  {
    id: "warm-editorial",
    name: "Warm Graphite Amber",
    description: "Editorial charcoal with warm amber and parchment tones",
    values: {
      presetName: "Warm Graphite Amber",
      mode: "dark",
      bgPage: "#0c0a09",
      bgSurface: "#171412",
      bgElevated: "#211d1a",
      textPrimary: "#fafaf9",
      textSecondary: "#a8a29e",
      accent: "#f59e0b",
      accentSecondary: "#fb7185",
      borderOpacity: 0.11,
      cardRadius: 16,
      glassBlur: 18,
      backgroundMode: "graphite-glow",
      grainEnabled: true,
    },
  },
];

export const FONT_OPTIONS = [
  { label: "Geist (Default)", value: "Geist" },
  { label: "Inter", value: "Inter" },
  { label: "Plus Jakarta Sans", value: "Plus Jakarta Sans" },
  { label: "Space Grotesk", value: "Space Grotesk" },
  { label: "Instrument Serif", value: "Instrument Serif" },
  { label: "Playfair Display", value: "Playfair Display" },
  { label: "Poppins", value: "Poppins" },
];

export const MONO_FONT_OPTIONS = [
  { label: "Geist Mono (Default)", value: "Geist Mono" },
  { label: "JetBrains Mono", value: "JetBrains Mono" },
  { label: "IBM Plex Mono", value: "IBM Plex Mono" },
];

const loadedFonts = new Set<string>(["Geist", "Geist Mono"]);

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
  if (Number.isNaN(num)) return "16, 185, 129";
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
      ? `rgba(24, 24, 27, ${theme.borderOpacity})`
      : `rgba(255, 255, 255, ${theme.borderOpacity})`
  );
  root.style.setProperty(
    "--border-strong",
    theme.mode === "light"
      ? `rgba(24, 24, 27, ${Math.min(0.28, theme.borderOpacity * 2)})`
      : `rgba(255, 255, 255, ${Math.min(0.32, theme.borderOpacity * 2.2)})`
  );
  root.style.setProperty("--card-radius", `${theme.cardRadius}px`);
  root.style.setProperty("--glass-blur", `${theme.glassBlur}px`);
  root.style.setProperty(
    "--font-display",
    `"${theme.fontDisplay}", "Geist", system-ui, -apple-system, sans-serif`
  );
  root.style.setProperty(
    "--font-body",
    `"${theme.fontBody}", "Geist", system-ui, -apple-system, sans-serif`
  );
  root.style.setProperty(
    "--font-mono",
    `"${theme.fontMono}", "Geist Mono", ui-monospace, monospace`
  );
  root.style.fontSize = `${Math.round(16 * (theme.fontScale || 1))}px`;
}
