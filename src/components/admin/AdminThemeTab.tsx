import { useState } from "react";
import { Loader2, Upload } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { uploadAssetToGitHub } from "@/lib/githubCms";
import {
  FONT_OPTIONS,
  MONO_FONT_OPTIONS,
  THEME_PRESETS,
} from "@/lib/theme";
import type { BackgroundMode, ThemeSettings } from "@/types/portfolio";

export function AdminThemeTab() {
  const { config, updateConfig, githubToken, authMode } = usePortfolio();
  const { theme } = config;
  const [uploadingBg, setUploadingBg] = useState(false);
  const [uploadMsg, setUploadMsg] = useState<string | null>(null);

  const setThemeField = <K extends keyof ThemeSettings>(
    key: K,
    value: ThemeSettings[K]
  ) => {
    updateConfig((prev) => ({
      ...prev,
      theme: { ...prev.theme, [key]: value },
    }));
  };

  const setAnimField = <K extends keyof ThemeSettings["animations"]>(
    key: K,
    value: ThemeSettings["animations"][K]
  ) => {
    updateConfig((prev) => ({
      ...prev,
      theme: {
        ...prev.theme,
        animations: { ...prev.theme.animations, [key]: value },
      },
    }));
  };

  const handleBgImageUpload = async (file: File | undefined) => {
    if (!file) return;
    setUploadMsg(null);
    if (authMode === "github" && githubToken) {
      setUploadingBg(true);
      try {
        const url = await uploadAssetToGitHub(file, "uploads", githubToken);
        setThemeField("backgroundImageUrl", url);
        setThemeField("backgroundMode", "image");
        setUploadMsg(`Uploaded ${url} to GitHub repo.`);
      } catch (err) {
        setUploadMsg(err instanceof Error ? err.message : "Upload failed.");
      } finally {
        setUploadingBg(false);
      }
    } else {
      const reader = new FileReader();
      reader.onload = () => {
        setThemeField("backgroundImageUrl", String(reader.result || ""));
        setThemeField("backgroundMode", "image");
        setUploadMsg("Loaded locally for preview (use GitHub login to host file).");
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      {/* Presets */}
      <section className="space-y-2.5">
        <h3 className="mono-label text-[11px]">Theme Presets</h3>
        <div className="grid grid-cols-2 gap-2">
          {THEME_PRESETS.map((preset) => {
            const active = theme.presetName === preset.name;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() =>
                  updateConfig((prev) => ({
                    ...prev,
                    theme: { ...prev.theme, ...preset.values },
                  }))
                }
                className="rounded-xl border p-3 text-left transition-all"
                style={{
                  borderColor: active
                    ? "var(--accent)"
                    : "var(--border-subtle)",
                  backgroundColor: active
                    ? "color-mix(in srgb, var(--accent) 10%, var(--bg-page))"
                    : "var(--bg-page)",
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold">{preset.name}</span>
                  <span
                    className="h-3 w-3 rounded-full border border-white/20"
                    style={{
                      backgroundColor: preset.values.accent || "#10b981",
                    }}
                  />
                </div>
                <p
                  className="mt-1 text-[11px] leading-snug"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {preset.description}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Colors */}
      <section className="space-y-3 border-t pt-5" style={{ borderColor: "var(--border-subtle)" }}>
        <div className="flex items-center justify-between">
          <h3 className="mono-label text-[11px]">Color Palette</h3>
          <div className="inline-flex rounded-lg border p-0.5" style={{ borderColor: "var(--border-subtle)" }}>
            {(["dark", "light"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setThemeField("mode", m)}
                className="rounded-md px-2.5 py-1 text-[11px] font-medium capitalize"
                style={{
                  backgroundColor:
                    theme.mode === m ? "var(--accent)" : "transparent",
                  color: theme.mode === m ? "#06100c" : "var(--text-secondary)",
                }}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {(
            [
              ["bgPage", "Page BG"],
              ["bgSurface", "Card Surface"],
              ["bgElevated", "Elevated Panel"],
              ["textPrimary", "Primary Text"],
              ["textSecondary", "Muted Text"],
              ["accent", "Primary Accent"],
              ["accentSecondary", "Secondary Accent"],
            ] as const
          ).map(([key, label]) => (
            <label
              key={key}
              className="flex items-center justify-between rounded-xl border px-3 py-2 text-xs"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-page)",
              }}
            >
              <span>{label}</span>
              <span className="flex items-center gap-2">
                <span className="font-mono text-[10px] opacity-70">
                  {theme[key]}
                </span>
                <input
                  type="color"
                  value={theme[key]}
                  onChange={(e) => setThemeField(key, e.target.value)}
                  className="h-6 w-6 cursor-pointer rounded border-0 bg-transparent p-0"
                />
              </span>
            </label>
          ))}
        </div>
      </section>

      {/* Background Engine */}
      <section className="space-y-3 border-t pt-5" style={{ borderColor: "var(--border-subtle)" }}>
        <h3 className="mono-label text-[11px]">Background Style & Image</h3>
        <div className="grid grid-cols-3 gap-2">
          {(
            [
              ["cursor-grid", "Cursor Grid"],
              ["graphite-glow", "Studio Glow"],
              ["gradient", "Gradient"],
              ["image", "Custom Image"],
              ["solid", "Solid Color"],
            ] as [BackgroundMode, string][]
          ).map(([mode, label]) => (
            <button
              key={mode}
              type="button"
              onClick={() => setThemeField("backgroundMode", mode)}
              className="rounded-xl border px-2.5 py-2 text-xs font-medium"
              style={{
                borderColor:
                  theme.backgroundMode === mode
                    ? "var(--accent)"
                    : "var(--border-subtle)",
                backgroundColor:
                  theme.backgroundMode === mode
                    ? "color-mix(in srgb, var(--accent) 12%, var(--bg-page))"
                    : "var(--bg-page)",
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {theme.backgroundMode === "cursor-grid" && (
          <label className="block space-y-1 text-xs">
            <div className="flex justify-between">
              <span>Grid Cell Size</span>
              <span className="font-mono">{theme.gridCellSize}px</span>
            </div>
            <input
              type="range"
              min={28}
              max={96}
              value={theme.gridCellSize}
              onChange={(e) =>
                setThemeField("gridCellSize", Number(e.target.value))
              }
              className="w-full accent-[var(--accent)]"
            />
          </label>
        )}

        {theme.backgroundMode === "gradient" && (
          <label className="block space-y-1 text-xs">
            <span>CSS Gradient Value</span>
            <textarea
              rows={2}
              value={theme.backgroundGradient}
              onChange={(e) =>
                setThemeField("backgroundGradient", e.target.value)
              }
              className="w-full rounded-xl border px-3 py-2 font-mono text-[11px]"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-page)",
              }}
            />
          </label>
        )}

        {theme.backgroundMode === "image" && (
          <div className="space-y-3 rounded-xl border p-3" style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}>
            <label className="block space-y-1 text-xs">
              <span>Background Image URL</span>
              <input
                type="text"
                value={theme.backgroundImageUrl}
                onChange={(e) =>
                  setThemeField("backgroundImageUrl", e.target.value)
                }
                placeholder="https://... or upload below"
                className="w-full rounded-lg border px-3 py-2 text-xs"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-surface)",
                }}
              />
            </label>

            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium" style={{ borderColor: "var(--border-strong)" }}>
              {uploadingBg ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Upload className="h-3.5 w-3.5" />
              )}
              <span>{uploadingBg ? "Uploading..." : "Upload Background Image"}</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleBgImageUpload(e.target.files?.[0])}
              />
            </label>
            {uploadMsg && (
              <p className="text-[11px]" style={{ color: "var(--accent)" }}>
                {uploadMsg}
              </p>
            )}

            <label className="block space-y-1 text-xs">
              <div className="flex justify-between">
                <span>Image Opacity</span>
                <span className="font-mono">
                  {Math.round(theme.backgroundImageOpacity * 100)}%
                </span>
              </div>
              <input
                type="range"
                min={0.05}
                max={0.9}
                step={0.05}
                value={theme.backgroundImageOpacity}
                onChange={(e) =>
                  setThemeField("backgroundImageOpacity", Number(e.target.value))
                }
                className="w-full accent-[var(--accent)]"
              />
            </label>

            <label className="block space-y-1 text-xs">
              <div className="flex justify-between">
                <span>Image Blur</span>
                <span className="font-mono">{theme.backgroundImageBlur}px</span>
              </div>
              <input
                type="range"
                min={0}
                max={24}
                value={theme.backgroundImageBlur}
                onChange={(e) =>
                  setThemeField("backgroundImageBlur", Number(e.target.value))
                }
                className="w-full accent-[var(--accent)]"
              />
            </label>
          </div>
        )}

        <label className="flex items-center justify-between rounded-xl border px-3 py-2 text-xs" style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}>
          <span>Subtle Film Grain Overlay</span>
          <input
            type="checkbox"
            checked={theme.grainEnabled}
            onChange={(e) => setThemeField("grainEnabled", e.target.checked)}
            className="h-4 w-4 accent-[var(--accent)]"
          />
        </label>
      </section>

      {/* Typography & Geometry */}
      <section className="space-y-3 border-t pt-5" style={{ borderColor: "var(--border-subtle)" }}>
        <h3 className="mono-label text-[11px]">Typography & Surface Shape</h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="block space-y-1 text-xs">
            <span>Display Font</span>
            <select
              value={theme.fontDisplay}
              onChange={(e) => setThemeField("fontDisplay", e.target.value)}
              className="w-full rounded-xl border px-3 py-2 text-xs"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-page)",
              }}
            >
              {FONT_OPTIONS.map((f) => (
                <option key={f.value} value={f.value}>
                  {f.label}
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-1 text-xs">
            <span>Body Font</span>
            <select
              value={theme.fontBody}
              onChange={(e) => setThemeField("fontBody", e.target.value)}
              className="w-full rounded-xl border px-3 py-2 text-xs"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-page)",
              }}
            >
              {FONT_OPTIONS.map((f) => (
                <option key={f.value} value={f.value}>
                  {f.label}
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-1 text-xs sm:col-span-2">
            <span>Monospace Font</span>
            <select
              value={theme.fontMono}
              onChange={(e) => setThemeField("fontMono", e.target.value)}
              className="w-full rounded-xl border px-3 py-2 text-xs"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-page)",
              }}
            >
              {MONO_FONT_OPTIONS.map((f) => (
                <option key={f.value} value={f.value}>
                  {f.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="block space-y-1 text-xs">
          <div className="flex justify-between">
            <span>Card Corner Radius</span>
            <span className="font-mono">{theme.cardRadius}px</span>
          </div>
          <input
            type="range"
            min={4}
            max={32}
            value={theme.cardRadius}
            onChange={(e) => setThemeField("cardRadius", Number(e.target.value))}
            className="w-full accent-[var(--accent)]"
          />
        </label>

        <label className="block space-y-1 text-xs">
          <div className="flex justify-between">
            <span>Glass Blur Intensity</span>
            <span className="font-mono">{theme.glassBlur}px</span>
          </div>
          <input
            type="range"
            min={0}
            max={32}
            value={theme.glassBlur}
            onChange={(e) => setThemeField("glassBlur", Number(e.target.value))}
            className="w-full accent-[var(--accent)]"
          />
        </label>

        <label className="block space-y-1 text-xs">
          <div className="flex justify-between">
            <span>Global Font Scale</span>
            <span className="font-mono">{Math.round(theme.fontScale * 100)}%</span>
          </div>
          <input
            type="range"
            min={0.9}
            max={1.15}
            step={0.02}
            value={theme.fontScale}
            onChange={(e) => setThemeField("fontScale", Number(e.target.value))}
            className="w-full accent-[var(--accent)]"
          />
        </label>
      </section>

      {/* Motion & React Bits Controls */}
      <section className="space-y-3 border-t pt-5" style={{ borderColor: "var(--border-subtle)" }}>
        <h3 className="mono-label text-[11px]">Animations & Motion UI</h3>
        <div className="space-y-2">
          {(
            [
              ["blurText", "BlurText Hero Title Reveal"],
              ["spotlightCards", "SpotlightCard Pointer Glow"],
              ["magnetButtons", "Magnetic Spring Primary Buttons"],
              ["countUpMetrics", "Animated KPI CountUp Numbers"],
              ["skillMarquee", "LogoLoop Tech Stack Marquee"],
            ] as const
          ).map(([key, label]) => (
            <label
              key={key}
              className="flex items-center justify-between rounded-xl border px-3 py-2 text-xs"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-page)",
              }}
            >
              <span>{label}</span>
              <input
                type="checkbox"
                checked={theme.animations[key]}
                onChange={(e) => setAnimField(key, e.target.checked)}
                className="h-4 w-4 accent-[var(--accent)]"
              />
            </label>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2 pt-1">
          {(["snappy", "balanced", "calm"] as const).map((spd) => (
            <button
              key={spd}
              type="button"
              onClick={() => setAnimField("springSpeed", spd)}
              className="rounded-xl border py-2 text-xs font-medium capitalize"
              style={{
                borderColor:
                  theme.animations.springSpeed === spd
                    ? "var(--accent)"
                    : "var(--border-subtle)",
                backgroundColor:
                  theme.animations.springSpeed === spd
                    ? "color-mix(in srgb, var(--accent) 12%, var(--bg-page))"
                    : "var(--bg-page)",
              }}
            >
              {spd}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
