"use client";

import type { DuotoneFilter, GradientStop } from "@/types";

interface FilterGalleryProps {
  filters: DuotoneFilter[];
  activeFilterId: string | null;
  onSelect: (filter: DuotoneFilter) => void;
}

/** Build a CSS linear-gradient string from gradient stops */
function stopsToCSS(stops: GradientStop[]): string {
  const colorStops = stops
    .map(
      (s) =>
        `rgb(${s.color[0]}, ${s.color[1]}, ${s.color[2]}) ${Math.round(s.position * 100)}%`,
    )
    .join(", ");
  return `linear-gradient(135deg, ${colorStops})`;
}

export default function FilterGallery({
  filters,
  activeFilterId,
  onSelect,
}: FilterGalleryProps) {
  return (
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-3">
      {filters.map((filter) => (
        <button
          key={filter.id}
          type="button"
          onClick={() => onSelect(filter)}
          className={`group flex flex-col items-center gap-2 rounded-xl p-2 transition-all ${
            activeFilterId === filter.id
              ? "bg-indigo-100 ring-2 ring-indigo-500 dark:bg-indigo-950/40"
              : "hover:bg-zinc-100 dark:hover:bg-zinc-800"
          }`}
        >
          {/* Gradient swatch */}
          <div
            className="h-12 w-full rounded-lg shadow-sm transition-transform group-hover:scale-105"
            style={{ background: stopsToCSS(filter.stops) }}
          />
          <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
            {filter.name}
          </span>
        </button>
      ))}
    </div>
  );
}
