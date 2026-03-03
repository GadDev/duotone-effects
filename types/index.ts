/** RGB color represented as a tuple [r, g, b] with values 0-255 */
export type RGBColor = [number, number, number];

/** A color stop in a gradient map (Photoshop-style) */
export interface GradientStop {
  /** Position in the gradient, 0 = shadows, 1 = highlights */
  position: number;
  /** Color at this stop */
  color: RGBColor;
}

/** A duotone filter preset using a gradient map */
export interface DuotoneFilter {
  /** Unique identifier */
  id: string;
  /** Display name */
  name: string;
  /**
   * Gradient map stops — at minimum 2 (shadow + highlight).
   * Supports midtone stops for richer Photoshop-style effects.
   * Stops must be sorted by position ascending.
   */
  stops: GradientStop[];
}

/** Supported blend modes for compositing duotone over original */
export type BlendMode =
  | "normal"
  | "multiply"
  | "screen"
  | "overlay"
  | "soft-light";

/** All adjustable parameters for the duotone processing pipeline */
export interface FilterSettings {
  /** Filter intensity / opacity (0–1) */
  intensity: number;
  /** Brightness adjustment (-1 to 1, 0 = no change) */
  brightness: number;
  /** Contrast adjustment (-1 to 1, 0 = no change) */
  contrast: number;
  /** Saturation boost/cut (-1 to 1, 0 = no change) */
  saturation: number;
  /** Blend mode for compositing */
  blendMode: BlendMode;
  /** Whether to reverse the gradient (swap shadows ↔ highlights) */
  reversed: boolean;
  /** Film grain amount (0 = off, 1 = max) */
  grain: number;
}

/** Default filter settings */
export const DEFAULT_SETTINGS: FilterSettings = {
  intensity: 1,
  brightness: 0,
  contrast: 0,
  saturation: 0,
  blendMode: "normal",
  reversed: false,
  grain: 0,
};
