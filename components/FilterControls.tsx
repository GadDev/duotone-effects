"use client";

import RangeSlider from "@/components/IntensitySlider";
import type { BlendMode, FilterSettings } from "@/types";

interface FilterControlsProps {
  settings: FilterSettings;
  onChange: (settings: FilterSettings) => void;
}

const BLEND_MODES: { value: BlendMode; label: string }[] = [
  { value: "normal", label: "Normal" },
  { value: "multiply", label: "Multiply" },
  { value: "screen", label: "Screen" },
  { value: "overlay", label: "Overlay" },
  { value: "soft-light", label: "Soft Light" },
];

const pct = (v: number) => `${Math.round(v * 100)}%`;
const signed = (v: number) => {
  const n = Math.round(v * 100);
  return n > 0 ? `+${n}` : `${n}`;
};

export default function FilterControls({
  settings,
  onChange,
}: FilterControlsProps) {
  const update = (partial: Partial<FilterSettings>) =>
    onChange({ ...settings, ...partial });

  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
        Adjustments
      </h3>

      {/* Intensity */}
      <RangeSlider
        id="intensity"
        label="Intensity"
        value={settings.intensity}
        min={0}
        max={1}
        format={pct}
        onChange={(v) => update({ intensity: v })}
      />

      {/* Brightness */}
      <RangeSlider
        id="brightness"
        label="Brightness"
        value={settings.brightness}
        min={-1}
        max={1}
        format={signed}
        onChange={(v) => update({ brightness: v })}
      />

      {/* Contrast */}
      <RangeSlider
        id="contrast"
        label="Contrast"
        value={settings.contrast}
        min={-1}
        max={1}
        format={signed}
        onChange={(v) => update({ contrast: v })}
      />

      {/* Saturation */}
      <RangeSlider
        id="saturation"
        label="Saturation"
        value={settings.saturation}
        min={-1}
        max={1}
        format={signed}
        onChange={(v) => update({ saturation: v })}
      />

      {/* Film Grain */}
      <RangeSlider
        id="grain"
        label="Film Grain"
        value={settings.grain}
        min={0}
        max={1}
        format={pct}
        onChange={(v) => update({ grain: v })}
      />

      {/* Blend Mode + Reverse row */}
      <div className="flex flex-wrap items-center gap-4 pt-1">
        {/* Blend Mode */}
        <div className="flex items-center gap-3">
          <label
            htmlFor="blend-mode"
            className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
          >
            Blend
          </label>
          <select
            id="blend-mode"
            value={settings.blendMode}
            onChange={(e) => update({ blendMode: e.target.value as BlendMode })}
            className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-sm text-zinc-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
          >
            {BLEND_MODES.map((m) => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </select>
        </div>

        {/* Reverse toggle */}
        <label
          htmlFor="reversed"
          className="flex cursor-pointer items-center gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-300"
        >
          <input
            id="reversed"
            type="checkbox"
            checked={settings.reversed}
            onChange={(e) => update({ reversed: e.target.checked })}
            className="h-4 w-4 rounded border-zinc-300 accent-indigo-600 dark:border-zinc-600"
          />
          Reverse
        </label>

        {/* Reset button */}
        <button
          type="button"
          onClick={() =>
            onChange({
              intensity: 1,
              brightness: 0,
              contrast: 0,
              saturation: 0,
              blendMode: "normal",
              reversed: false,
              grain: 0,
            })
          }
          className="ml-auto text-sm text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
        >
          Reset all
        </button>
      </div>
    </div>
  );
}
