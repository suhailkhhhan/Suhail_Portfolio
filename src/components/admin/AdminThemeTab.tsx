import { useState } from "react";
import { Loader2, Upload } from "lucide-react";
import {
  SectionGroup,
  SegmentedControl,
  SettingRow,
  SliderRow,
  StudioInput,
  StudioTextarea,
  ToggleSwitch,
} from "@/components/admin/StudioControls";
import { usePortfolio } from "@/context/PortfolioContext";
import { uploadAssetToGitHub } from "@/lib/githubCms";
import {
  FONT_OPTIONS,
  MONO_FONT_OPTIONS,
  SURGICAL_ACCENTS,
  THEME_PRESETS,
} from "@/lib/theme";
import type { BackgroundMode, ThemeSettings } from "@/types/portfolio";

export function AdminThemeTab() {
  const { config, updateConfig, githubToken, authMode } = usePortfolio();
  const { theme } = config;
  const [uploadingBg, setUploadingBg] = useState(false);
  const [uploadMsg, setUploadMsg] = useState<string | null>(null);

  const setTheme = <K extends keyof ThemeSettings>(
    key: K,
    value: ThemeSettings[K]
  ) => {
    updateConfig((prev) => ({
      ...prev,
      theme: { ...prev.theme, [key]: value },
    }));
  };

  const setAnim = <K extends keyof ThemeSettings["animations"]>(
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
        setTheme("backgroundImageUrl", url);
        setTheme("backgroundMode", "image");
        setUploadMsg(`Hosted at ${url}`);
      } catch (err) {
        setUploadMsg(err instanceof Error ? err.message : "Upload failed.");
      } finally {
        setUploadingBg(false);
      }
    } else {
      const reader = new FileReader();
      reader.onload = () => {
        setTheme("backgroundImageUrl", String(reader.result || ""));
        setTheme("backgroundMode", "image");
        setUploadMsg("Loaded locally for live preview.");
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      <SectionGroup
        title="Studio Theme Presets"
        description="Switch polarity, backdrop engine, and accent contrast immediately."
      >
        <div className="grid grid-cols-1 gap-2 p-3 sm:grid-cols-2">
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
                className="flex items-start justify-between gap-3 rounded-lg border p-3 text-left transition-colors"
                style={{
                  borderColor: active ? "var(--accent)" : "var(--border-subtle)",
                  backgroundColor: active
                    ? "color-mix(in srgb, var(--accent) 8%, var(--bg-surface))"
                    : "var(--bg-surface)",
                }}
              >
                <div>
                  <div className="text-xs font-semibold">{preset.name}</div>
                  <div
                    className="mt-0.5 text-[11px] leading-snug"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {preset.description}
                  </div>
                </div>
                <span
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 rounded-sm border border-white/20"
                  style={{ backgroundColor: preset.values.accent }}
                />
              </button>
            );
          })}
        </div>
      </SectionGroup>

      <SectionGroup title="Palette & Surface Tokens">
        <SettingRow label="Surface Polarity">
          <SegmentedControl
            value={theme.mode}
            options={[
              { value: "dark", label: "Dark" },
              { value: "light", label: "Light" },
            ]}
            onChange={(m) => setTheme("mode", m)}
          />
        </SettingRow>

        <SettingRow
          label="Primary Accent"
          hint="Drives kinetic beams, glare sweeps, CTAs, and active indicators"
        >
          <div className="flex flex-wrap items-center gap-2">
            {SURGICAL_ACCENTS.map((sw) => {
              const selected =
                theme.accent.toLowerCase() === sw.value.toLowerCase();
              return (
                <button
                  key={sw.value}
                  type="button"
                  title={sw.name}
                  aria-label={sw.name}
                  onClick={() => setTheme("accent", sw.value)}
                  className="h-5 w-5 rounded-sm transition-transform hover:scale-110"
                  style={{
                    backgroundColor: sw.value,
                    boxShadow: selected
                      ? `0 0 0 2px var(--bg-page), 0 0 0 4px ${sw.value}`
                      : "none",
                  }}
                />
              );
            })}
            <label
              title="Custom hex accent"
              className="flex h-6 cursor-pointer items-center gap-1.5 rounded-md border px-2 font-mono text-[10px]"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-surface)",
              }}
            >
              <span>{theme.accent}</span>
              <input
                type="color"
                value={theme.accent}
                onChange={(e) => setTheme("accent", e.target.value)}
                className="h-3.5 w-3.5 cursor-pointer border-0 bg-transparent p-0"
              />
            </label>
          </div>
        </SettingRow>

        <SettingRow label="Surface & Text Colors">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                ["bgPage", "Page"],
                ["bgSurface", "Card"],
                ["bgElevated", "Elevated"],
                ["textPrimary", "Primary"],
                ["textSecondary", "Muted"],
                ["accentSecondary", "Secondary"],
              ] as const
            ).map(([k, label]) => (
              <label
                key={k}
                className="flex cursor-pointer items-center gap-1.5 rounded-md border px-2 py-1 text-[11px]"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-surface)",
                }}
              >
                <span style={{ color: "var(--text-secondary)" }}>{label}</span>
                <input
                  type="color"
                  value={theme[k]}
                  onChange={(e) => setTheme(k, e.target.value)}
                  className="h-4 w-4 cursor-pointer rounded border-0 bg-transparent p-0"
                />
              </label>
            ))}
          </div>
        </SettingRow>

        <SliderRow
          label="Hairline Border Opacity"
          value={Math.round(theme.borderOpacity * 100)}
          min={4}
          max={40}
          step={2}
          unit="%"
          onChange={(v) => setTheme("borderOpacity", v / 100)}
        />
      </SectionGroup>

      <SectionGroup title="Background Engine (GPU-Composited)">
        <SettingRow label="Background Mode">
          <SegmentedControl<BackgroundMode>
            value={theme.backgroundMode}
            options={[
              { value: "kinetic-beams", label: "Kinetic" },
              { value: "hairline-grid", label: "Grid" },
              { value: "radial-horizon", label: "Horizon" },
              { value: "gradient", label: "Gradient" },
              { value: "image", label: "Image" },
              { value: "solid", label: "Solid" },
            ]}
            onChange={(m) => setTheme("backgroundMode", m)}
          />
        </SettingRow>

        {(theme.backgroundMode === "kinetic-beams" ||
          theme.backgroundMode === "hairline-grid") && (
          <SliderRow
            label="Architectural Grid Size"
            value={theme.gridCellSize}
            min={24}
            max={96}
            step={4}
            unit="px"
            onChange={(v) => setTheme("gridCellSize", v)}
          />
        )}

        {theme.backgroundMode === "gradient" && (
          <div className="p-4">
            <StudioTextarea
              label="CSS Gradient Definition"
              rows={2}
              value={theme.backgroundGradient}
              onChange={(v) => setTheme("backgroundGradient", v)}
            />
          </div>
        )}

        {theme.backgroundMode === "image" && (
          <div className="space-y-3 p-4">
            <div className="flex items-end gap-2">
              <div className="flex-1">
                <StudioInput
                  label="Background Image URL"
                  value={theme.backgroundImageUrl}
                  onChange={(v) => setTheme("backgroundImageUrl", v)}
                  placeholder="https://... or upload"
                />
              </div>
              <label
                className="inline-flex h-[34px] cursor-pointer items-center gap-1.5 rounded-lg border px-3 text-xs font-medium"
                style={{
                  borderColor: "var(--border-strong)",
                  backgroundColor: "var(--bg-surface)",
                }}
              >
                {uploadingBg ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Upload className="h-3.5 w-3.5" />
                )}
                <span>Upload</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleBgImageUpload(e.target.files?.[0])}
                />
              </label>
            </div>
            {uploadMsg && (
              <p className="text-[11px]" style={{ color: "var(--accent)" }}>
                {uploadMsg}
              </p>
            )}
            <SliderRow
              label="Image Opacity"
              value={Math.round(theme.backgroundImageOpacity * 100)}
              min={5}
              max={90}
              step={5}
              unit="%"
              onChange={(v) => setTheme("backgroundImageOpacity", v / 100)}
            />
            <SliderRow
              label="Image Blur"
              value={theme.backgroundImageBlur}
              min={0}
              max={24}
              unit="px"
              onChange={(v) => setTheme("backgroundImageBlur", v)}
            />
          </div>
        )}
      </SectionGroup>

      <SectionGroup title="Typography & Geometry">
        <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-3">
          {(
            [
              ["fontDisplay", "Display Font", FONT_OPTIONS],
              ["fontBody", "Body Font", FONT_OPTIONS],
              ["fontMono", "Mono Font", MONO_FONT_OPTIONS],
            ] as const
          ).map(([key, label, opts]) => (
            <label key={key} className="space-y-1.5 text-xs">
              <span
                className="block text-[11px] font-medium"
                style={{ color: "var(--text-secondary)" }}
              >
                {label}
              </span>
              <select
                value={theme[key]}
                onChange={(e) => setTheme(key, e.target.value)}
                className="w-full rounded-lg border px-2.5 py-2 text-xs focus:border-[var(--accent)] focus:outline-none"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-surface)",
                  color: "var(--text-primary)",
                }}
              >
                {opts.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>

        <SliderRow
          label="Type Scale Multiplier"
          value={Math.round(theme.fontScale * 100)}
          min={85}
          max={120}
          step={5}
          unit="%"
          onChange={(v) => setTheme("fontScale", v / 100)}
        />

        <SliderRow
          label="Card Corner Radius"
          value={theme.cardRadius}
          min={0}
          max={24}
          step={2}
          unit="px"
          onChange={(v) => setTheme("cardRadius", v)}
        />
      </SectionGroup>

      <SectionGroup
        title="React Bits Motion Controls (60fps GPU)"
        description="Toggle individual React Bits & GSAP effects globally."
      >
        <SettingRow
          label="Kinetic Light Beams"
          hint="GPU-composited ambient diagonal stage beams"
        >
          <ToggleSwitch
            label="Kinetic Light Beams"
            checked={theme.animations.kineticBeams}
            onChange={(v) => setAnim("kineticBeams", v)}
          />
        </SettingRow>
        <SettingRow
          label="GlareHover Cards"
          hint="Lightweight diagonal specular sweep on card hover"
        >
          <ToggleSwitch
            label="GlareHover Cards"
            checked={theme.animations.glareCards}
            onChange={(v) => setAnim("glareCards", v)}
          />
        </SettingRow>
        <SettingRow
          label="GSAP Scroll Reveals"
          hint="AnimatedContent viewport choreography across sections"
        >
          <ToggleSwitch
            label="GSAP Scroll Reveals"
            checked={theme.animations.scrollReveals}
            onChange={(v) => setAnim("scrollReveals", v)}
          />
        </SettingRow>
        <SettingRow
          label="ScrollVelocity Kinetic Bands"
          hint="Scroll-speed reactive ticker banner"
        >
          <ToggleSwitch
            label="ScrollVelocity Kinetic Bands"
            checked={theme.animations.scrollVelocity}
            onChange={(v) => setAnim("scrollVelocity", v)}
          />
        </SettingRow>
        <SettingRow
          label="BlurText + ShinyText Hero"
          hint="Kinetic display headline reveal & metallic glint"
        >
          <ToggleSwitch
            label="BlurText + ShinyText Hero"
            checked={theme.animations.blurText}
            onChange={(v) => setAnim("blurText", v)}
          />
        </SettingRow>
        <SettingRow
          label="ShinyText Surface Glint"
          hint="High-contrast specular highlight on Hero accent phrase"
        >
          <ToggleSwitch
            label="ShinyText Surface Glint"
            checked={theme.animations.shinyText}
            onChange={(v) => setAnim("shinyText", v)}
          />
        </SettingRow>
        <SettingRow
          label="DecryptedText Eyebrow"
          hint="Monospace character scramble on section/hero command line"
        >
          <ToggleSwitch
            label="DecryptedText Eyebrow"
            checked={theme.animations.decryptedText}
            onChange={(v) => setAnim("decryptedText", v)}
          />
        </SettingRow>
        <SettingRow
          label="Magnet Primary CTA"
          hint="Tactile magnetic pull on primary hero action button"
        >
          <ToggleSwitch
            label="Magnet Primary CTA"
            checked={theme.animations.magnetButtons}
            onChange={(v) => setAnim("magnetButtons", v)}
          />
        </SettingRow>
      </SectionGroup>
    </div>
  );
}
