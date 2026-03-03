"use client";

interface RangeSliderProps {
  id: string;
  label: string;
  /** Current value (in real units, e.g. 0–1 or -1–1) */
  value: number;
  /** Min value in real units */
  min: number;
  /** Max value in real units */
  max: number;
  /** Step size in real units */
  step?: number;
  /** Format the display value (defaults to percentage) */
  format?: (value: number) => string;
  onChange: (value: number) => void;
}

const defaultFormat = (v: number) => `${Math.round(v * 100)}%`;

export default function RangeSlider({
  id,
  label,
  value,
  min,
  max,
  step = 0.01,
  format = defaultFormat,
  onChange,
}: RangeSliderProps) {
  return (
    <div className="flex items-center gap-4">
      <label
        htmlFor={id}
        className="min-w-24 text-sm font-medium text-zinc-700 dark:text-zinc-300"
      >
        {label}
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-zinc-200 accent-indigo-600 dark:bg-zinc-700"
      />
      <span className="min-w-14 text-right text-sm tabular-nums text-zinc-500">
        {format(value)}
      </span>
    </div>
  );
}
