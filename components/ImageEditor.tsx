"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import FilterControls from "@/components/FilterControls";
import FilterGallery from "@/components/FilterGallery";
import ImageDropzone from "@/components/ImageDropzone";
import { applyDuotoneFilter, downloadImage } from "@/lib/canvas";
import { FILTER_PRESETS } from "@/lib/filters";
import type { DuotoneFilter, FilterSettings } from "@/types";
import { DEFAULT_SETTINGS } from "@/types";

export default function ImageEditor() {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [filteredImage, setFilteredImage] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<DuotoneFilter | null>(null);
  const [settings, setSettings] = useState<FilterSettings>({
    ...DEFAULT_SETTINGS,
  });
  const [processing, setProcessing] = useState(false);

  /** Debounce timer ref for slider adjustments */
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const processImage = useCallback(
    async (
      image: string,
      filter: DuotoneFilter,
      filterSettings: FilterSettings,
    ) => {
      setProcessing(true);
      try {
        const result = await applyDuotoneFilter(image, filter, filterSettings);
        setFilteredImage(result);
      } catch (err) {
        console.error("Failed to apply filter:", err);
      } finally {
        setProcessing(false);
      }
    },
    [],
  );

  // Re-apply filter when image, filter, or settings change
  useEffect(() => {
    if (!originalImage || !activeFilter) {
      setFilteredImage(null);
      return;
    }

    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      processImage(originalImage, activeFilter, settings);
    }, 80);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [originalImage, activeFilter, settings, processImage]);

  const handleImageSelect = useCallback((dataUrl: string) => {
    setOriginalImage(dataUrl);
    setFilteredImage(null);
    setActiveFilter(null);
    setSettings({ ...DEFAULT_SETTINGS });
  }, []);

  const handleFilterSelect = useCallback((filter: DuotoneFilter) => {
    setActiveFilter(filter);
  }, []);

  const handleDownload = useCallback(() => {
    if (filteredImage) {
      downloadImage(filteredImage, "duotone-filtered.png");
    }
  }, [filteredImage]);

  const handleReset = useCallback(() => {
    setOriginalImage(null);
    setFilteredImage(null);
    setActiveFilter(null);
    setSettings({ ...DEFAULT_SETTINGS });
  }, []);

  return (
    <>
      {/* Upload area — centered on the page */}
      {!originalImage && (
        <div className="mx-auto w-full max-w-2xl px-6 py-16">
          <ImageDropzone onImageSelect={handleImageSelect} />
        </div>
      )}

      {/* Editor area — sidebar layout */}
      {originalImage && (
        <div className="flex h-[calc(100vh-53px)] flex-col lg:flex-row">
          {/* Main area: image preview */}
          <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-zinc-100 p-4 dark:bg-zinc-900">
            {processing && (
              <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/60 dark:bg-black/60">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent" />
              </div>
            )}
            {/* biome-ignore lint/performance/noImgElement: canvas-generated data URL, next/image not needed */}
            <img
              src={filteredImage ?? originalImage}
              alt="Preview"
              className="max-h-full max-w-full object-contain"
            />
          </div>

          {/* Sidebar: filters + adjustments */}
          <aside className="flex w-full flex-col border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950 lg:w-80 lg:border-l lg:border-t-0 xl:w-96">
            <div className="flex-1 overflow-y-auto p-5">
              <div className="flex flex-col gap-5">
                {/* Filter gallery */}
                <div>
                  <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Filters
                  </h2>
                  <FilterGallery
                    filters={FILTER_PRESETS}
                    activeFilterId={activeFilter?.id ?? null}
                    onSelect={handleFilterSelect}
                  />
                </div>

                {/* Adjustments */}
                {activeFilter && (
                  <FilterControls settings={settings} onChange={setSettings} />
                )}
              </div>
            </div>

            {/* Action buttons — pinned to bottom */}
            <div className="flex gap-3 border-t border-zinc-200 p-4 dark:border-zinc-800">
              <button
                type="button"
                onClick={handleDownload}
                disabled={!filteredImage}
                className="flex-1 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Download
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="rounded-lg border border-zinc-300 px-4 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                New Image
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
