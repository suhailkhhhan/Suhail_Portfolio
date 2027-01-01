import type { ReactNode } from "react";
import { motion } from "motion/react";

export function SectionGroup({
  title,
  description,
  action,
  children,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2.5">
      <div className="flex items-end justify-between gap-4 px-1">
        <div>
          <h3
            className="text-xs font-semibold tracking-tight"
            style={{ color: "var(--text-primary)" }}
          >
            {title}
          </h3>
          {description && (
            <p
              className="mt-0.5 text-[11px]"
              style={{ color: "var(--text-secondary)" }}
            >
              {description}
            </p>
          )}
        </div>
        {action}
      </div>
      <div
        className="divide-y overflow-hidden rounded-xl border"
        style={{
          borderColor: "var(--border-subtle)",
          backgroundColor: "var(--bg-page)",
        }}
      >
        {children}
      </div>
    </div>
  );
}

export function SettingRow({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div
      className="flex flex-col justify-between gap-3 px-4 py-3 sm:flex-row sm:items-center"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="min-w-0">
        <div
          className="text-xs font-medium"
          style={{ color: "var(--text-primary)" }}
        >
          {label}
        </div>
        {hint && (
          <div
            className="mt-0.5 text-[11px]"
            style={{ color: "var(--text-secondary)" }}
          >
            {hint}
          </div>
        )}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

export function ToggleSwitch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className="relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors"
      style={{
        backgroundColor: checked ? "var(--accent)" : "var(--bg-elevated)",
        border: "1px solid var(--border-strong)",
      }}
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 520, damping: 34 }}
        className="h-3.5 w-3.5 rounded-full bg-white shadow-sm"
        style={{ marginLeft: checked ? "auto" : 0 }}
      />
    </button>
  );
}

export function SegmentedControl<T extends string>({
  value,
  options,
  onChange,
  layoutKey,
}: {
  value: T;
  options: { value: T; label: string }[];
  onChange: (next: T) => void;
  layoutKey: string;
}) {
  return (
    <div
      className="inline-flex rounded-lg border p-0.5"
      style={{
        borderColor: "var(--border-subtle)",
        backgroundColor: "var(--bg-surface)",
      }}
    >
      {options.map((opt) => {
        const active = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className="relative rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors"
            style={{
              color: active ? "var(--text-primary)" : "var(--text-secondary)",
            }}
          >
            {active && (
              <motion.span
                layoutId={`seg-${layoutKey}`}
                transition={{ type: "spring", stiffness: 440, damping: 34 }}
                className="absolute inset-0 -z-0 rounded-md border"
                style={{
                  backgroundColor: "var(--bg-elevated)",
                  borderColor: "var(--border-strong)",
                }}
              />
            )}
            <span className="relative z-10">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export function SliderRow({
  label,
  value,
  min,
  max,
  step = 1,
  unit = "",
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (val: number) => void;
}) {
  return (
    <div
      className="space-y-2 px-4 py-3"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium" style={{ color: "var(--text-primary)" }}>
          {label}
        </span>
        <span
          className="rounded-md border px-1.5 py-0.5 font-mono text-[10px] tabular-nums"
          style={{
            borderColor: "var(--border-subtle)",
            backgroundColor: "var(--bg-surface)",
            color: "var(--text-secondary)",
          }}
        >
          {value}
          {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1.5 w-full cursor-pointer accent-[var(--accent)]"
      />
    </div>
  );
}

export function StudioInput({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="block space-y-1.5">
      <span
        className="block text-[11px] font-medium"
        style={{ color: "var(--text-secondary)" }}
      >
        {label}
      </span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border px-3 py-2 text-xs transition-colors focus:border-[var(--accent)] focus:outline-none"
        style={{
          borderColor: "var(--border-subtle)",
          backgroundColor: "var(--bg-surface)",
          color: "var(--text-primary)",
        }}
      />
    </label>
  );
}

export function StudioTextarea({
  label,
  value,
  rows = 3,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  rows?: number;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="block space-y-1.5">
      <span
        className="block text-[11px] font-medium"
        style={{ color: "var(--text-secondary)" }}
      >
        {label}
      </span>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border px-3 py-2 text-xs leading-relaxed transition-colors focus:border-[var(--accent)] focus:outline-none"
        style={{
          borderColor: "var(--border-subtle)",
          backgroundColor: "var(--bg-surface)",
          color: "var(--text-primary)",
        }}
      />
    </label>
  );
}
