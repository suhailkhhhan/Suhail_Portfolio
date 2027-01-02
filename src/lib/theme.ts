import type { ThemeSettings } from "@/types/portfolio";

export interface ThemePreset {
  id: string;
  name: string;
  description: string;
  values: Partial<ThemeSettings>;
}

export const SURGICAL_ACCENTS = [
  { name: "Ultramarine", value: "#2B36FF" },
  { name: "Cobalt Blue", value: "#2563EB" },
  { name: "Ink Charcoal", value: "#141416" },
  { name: "Signal Teal", value: "#0D9488" },
  { name: "Vermilion", value: "#D9371C" },
];

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: "quiet-paper",
    name: "Quiet Paper",
    description:
      "Warm paper ground (#E7E5E0), paper-white tiles (#F8F7F4), ink (#141416), and ultramarine accent (#2B36FF)",
    values: {
      presetName: "Quiet Paper",
      mode: "light",
      bgPage: "#E7E5E0",
      bgSurface: "#F8F7F4",
      bgElevated: "#EFECE6",
      textPrimary: "#141416",
      textSecondary: "#6E6B63",
      accent: "#2B36FF",
      accentSecondary: "#1E28D6",
      borderOpacity: 0.08,
      cardRadius: 20,
      fontDisplay: "Geist",
      fontBody: "Geist",
      fontMono: "Geist Mono",
      backgroundMode: "solid",
    },
  },
  {
    id: "editorial-utilitarian",
    name: "Editorial Utilitarian",
    description:
      "Calm #FAFAFA light canvas, #0F172A slate ink & #2563EB cobalt accent",
    values: {
      presetName: "Editorial Utilitarian",
      mode: "light",
      bgPage: "#FAFAFA",
      bgSurface: "#FFFFFF",
      bgElevated: "#F1F5F9",
      textPrimary: "#0F172A",
      textSecondary: "#475569",
      accent: "#2563EB",
      accentSecondary: "#1D4ED8",
      borderOpacity: 0.14,
      cardRadius: 12,
      backgroundMode: "hairline-grid",
    },
  },
  {
    id: "graphite-studio",
    name: "Graphite Studio",
    description: "Graphite dark surfaces (#141415 / #19191B) with crisp hairline borders",
    values: {
      presetName: "Graphite Studio",
      mode: "dark",
      bgPage: "#141415",
      bgSurface: "#19191B",
      bgElevated: "#232325",
      textPrimary: "#EDEDED",
      textSecondary: "#A1A1A6",
      accent: "#4C6EF5",
      accentSecondary: "#748FFC",
      borderOpacity: 0.1,
      cardRadius: 16,
      backgroundMode: "solid",
    },
  },
  {
    id: "obsidian-slate",
    name: "Obsidian Slate",
    description: "Quiet dark slate surface with crisp cobalt accent",
    values: {
      presetName: "Obsidian Slate",
      mode: "dark",
      bgPage: "#090D16",
      bgSurface: "#111827",
      bgElevated: "#1E293B",
      textPrimary: "#F8FAFC",
      textSecondary: "#94A3B8",
      accent: "#3B82F6",
      accentSecondary: "#60A5FA",
      borderOpacity: 0.14,
      cardRadius: 14,
      backgroundMode: "hairline-grid",
    },
  },
];

export const FONT_OPTIONS = [
  { label: "Geist", value: "Geist" },
  { label: "Inter", value: "Inter" },
  { label: "Space Grotesk", value: "Space Grotesk" },
  { label: "IBM Plex Sans", value: "IBM Plex Sans" },
];

export const MONO_FONT_OPTIONS = [
  { label: "Geist Mono", value: "Geist Mono" },
  { label: "JetBrains Mono", value: "JetBrains Mono" },
  { label: "IBM Plex Mono", value: "IBM Plex Mono" },
];

const loadedFonts = new Set<string>(["Geist", "Geist Mono", "Inter"]);

export function ensureGoogleFont(family: string) {
  if (!family || loadedFonts.has(family) || typeof document === "undefined")
    return;
  loadedFonts.add(family);
  const encoded = encodeURIComponent(family).replace(/%20/g, "+");
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = `https://fonts.googleapis.com/css2?family=${encoded}:wght@300;400;500;600&display=swap`;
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
  if (Number.isNaN(num)) return "43, 54, 255";
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
}

export function getContrastInk(hex: string): string {
  const [r, g, b] = hexToRgbString(hex)
    .split(",")
    .map((n) => Number(n.trim()) / 255);
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance > 0.54 ? "#141416" : "#FFFFFF";
}

export function applyThemeToDocument(theme: ThemeSettings) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;

  ensureGoogleFont(theme.fontDisplay);
  ensureGoogleFont(theme.fontBody);
  ensureGoogleFont(theme.fontMono);

  root.dataset.themeMode = theme.mode;
  root.style.setProperty("--bg-canvas", theme.bgPage);
  root.style.setProperty("--bg-page", theme.bgPage);
  root.style.setProperty("--bg-surface", theme.bgSurface);
  root.style.setProperty("--bg-elevated", theme.bgElevated);
  root.style.setProperty("--ink-primary", theme.textPrimary);
  root.style.setProperty("--text-primary", theme.textPrimary);
  root.style.setProperty("--ink-secondary", theme.textSecondary);
  root.style.setProperty("--text-secondary", theme.textSecondary);
  root.style.setProperty("--accent-primary", theme.accent);
  root.style.setProperty("--accent", theme.accent);
  root.style.setProperty(
    "--accent-hover",
    theme.accentSecondary || "#1E28D6"
  );
  root.style.setProperty("--accent-ink", getContrastInk(theme.accent));
  root.style.setProperty("--accent-rgb", hexToRgbString(theme.accent));
  root.style.setProperty("--accent-secondary", theme.accentSecondary);

  const subtleBorder =
    theme.mode === "light"
      ? `rgba(20, 20, 22, ${theme.borderOpacity || 0.08})`
      : `rgba(255, 255, 255, ${theme.borderOpacity || 0.08})`;
  const strongBorder =
    theme.mode === "light"
      ? `rgba(20, 20, 22, ${Math.min(0.2, (theme.borderOpacity || 0.08) * 1.8)})`
      : `rgba(255, 255, 255, ${Math.min(0.24, (theme.borderOpacity || 0.08) * 2)})`;

  root.style.setProperty("--border-hairline", subtleBorder);
  root.style.setProperty("--border-subtle", subtleBorder);
  root.style.setProperty("--border-strong", strongBorder);
  root.style.setProperty("--card-radius", `${theme.cardRadius}px`);
  root.style.setProperty(
    "--font-display",
    `"${theme.fontDisplay}", "Geist", "Inter", sans-serif`
  );
  root.style.setProperty(
    "--font-body",
    `"${theme.fontBody}", "Geist", "Inter", system-ui, sans-serif`
  );
  root.style.setProperty(
    "--font-mono",
    `"${theme.fontMono}", "Geist Mono", ui-monospace, monospace`
  );
  root.style.fontSize = `${Math.round(16 * (theme.fontScale || 1))}px`;
}
