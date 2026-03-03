import type {
  BlendMode,
  DuotoneFilter,
  FilterSettings,
  GradientStop,
  RGBColor,
} from "@/types";

/**
 * Linearly interpolate between two RGB colors.
 */
function lerpColor(a: RGBColor, b: RGBColor, t: number): RGBColor {
  return [
    Math.round(a[0] + (b[0] - a[0]) * t),
    Math.round(a[1] + (b[1] - a[1]) * t),
    Math.round(a[2] + (b[2] - a[2]) * t),
  ];
}

/**
 * Sample a color from a multi-stop gradient map at a given position (0-1).
 * Replicates Photoshop's Gradient Map behaviour.
 */
function sampleGradient(stops: GradientStop[], t: number): RGBColor {
  const clamped = Math.max(0, Math.min(1, t));

  if (clamped <= stops[0].position) return stops[0].color;
  if (clamped >= stops[stops.length - 1].position)
    return stops[stops.length - 1].color;

  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i];
    const b = stops[i + 1];
    if (clamped >= a.position && clamped <= b.position) {
      const local =
        a.position === b.position
          ? 0
          : (clamped - a.position) / (b.position - a.position);
      return lerpColor(a.color, b.color, local);
    }
  }

  return stops[stops.length - 1].color;
}

/**
 * Build a 256-entry lookup table from a gradient map for fast pixel processing.
 */
function buildLUT(stops: GradientStop[], reversed: boolean): RGBColor[] {
  // If reversed, flip the stops so shadows become highlights and vice-versa
  const ordered = reversed
    ? [...stops].reverse().map((s) => ({ ...s, position: 1 - s.position }))
    : stops;

  const lut: RGBColor[] = new Array(256);
  for (let i = 0; i < 256; i++) {
    lut[i] = sampleGradient(ordered, i / 255);
  }
  return lut;
}

// ── Blend-mode helpers (Photoshop formulas, per-channel 0-255) ──────

function blendMultiply(a: number, b: number): number {
  return (a * b) / 255;
}

function blendScreen(a: number, b: number): number {
  return 255 - ((255 - a) * (255 - b)) / 255;
}

function blendOverlay(a: number, b: number): number {
  return a < 128 ? (2 * a * b) / 255 : 255 - (2 * (255 - a) * (255 - b)) / 255;
}

function blendSoftLight(a: number, b: number): number {
  return b < 128
    ? a - (1 - 2 * (b / 255)) * (a / 255) * (255 - a)
    : a + (2 * (b / 255) - 1) * (Math.sqrt(a / 255) * 255 - a);
}

function applyBlend(
  origR: number,
  origG: number,
  origB: number,
  mapR: number,
  mapG: number,
  mapB: number,
  mode: BlendMode,
): RGBColor {
  switch (mode) {
    case "multiply":
      return [
        blendMultiply(origR, mapR),
        blendMultiply(origG, mapG),
        blendMultiply(origB, mapB),
      ];
    case "screen":
      return [
        blendScreen(origR, mapR),
        blendScreen(origG, mapG),
        blendScreen(origB, mapB),
      ];
    case "overlay":
      return [
        blendOverlay(origR, mapR),
        blendOverlay(origG, mapG),
        blendOverlay(origB, mapB),
      ];
    case "soft-light":
      return [
        blendSoftLight(origR, mapR),
        blendSoftLight(origG, mapG),
        blendSoftLight(origB, mapB),
      ];
    default: // "normal"
      return [mapR, mapG, mapB];
  }
}

// ── Saturation helper (HSL-based) ───────────────────────────────────

function adjustSaturation(
  r: number,
  g: number,
  b: number,
  amount: number,
): RGBColor {
  const gray = 0.299 * r + 0.587 * g + 0.114 * b;
  const factor = 1 + amount; // amount ∈ [-1, 1] → factor ∈ [0, 2]
  return [
    clamp(Math.round(gray + factor * (r - gray))),
    clamp(Math.round(gray + factor * (g - gray))),
    clamp(Math.round(gray + factor * (b - gray))),
  ];
}

function clamp(v: number): number {
  return v < 0 ? 0 : v > 255 ? 255 : v;
}

// ── Seeded PRNG for deterministic film grain ────────────────────────

function mulberry32(seed: number) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Apply a Photoshop-style gradient-map duotone filter with full adjustments.
 *
 * Pipeline order:
 * 1. Brightness / Contrast on luminance
 * 2. Gradient-map lookup
 * 3. Blend mode compositing over original
 * 4. Intensity (opacity blend with original)
 * 5. Saturation adjustment
 * 6. Film grain
 */
export async function applyDuotoneFilter(
  imageSrc: string,
  filter: DuotoneFilter,
  settings: FilterSettings,
): Promise<string> {
  const img = await loadImage(imageSrc);

  const canvas = document.createElement("canvas");
  canvas.width = img.width;
  canvas.height = img.height;

  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not get canvas 2D context");

  ctx.drawImage(img, 0, 0);

  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const { data } = imageData;

  const {
    intensity,
    brightness,
    contrast,
    saturation,
    blendMode,
    reversed,
    grain,
  } = settings;

  // Pre-compute LUT
  const lut = buildLUT(filter.stops, reversed);

  // Contrast factor: maps [-1,1] → [0, ~3]
  const contrastFactor = (1 + contrast) / (1 - Math.min(contrast, 0.99));

  // Deterministic grain PRNG (seeded so same image gives same grain)
  const rng = grain > 0 ? mulberry32(42) : null;
  const grainStrength = grain * 80; // max ±80 levels of noise

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    // 1. Luminance with brightness + contrast
    let lum = 0.299 * r + 0.587 * g + 0.114 * b;
    lum = lum + brightness * 255; // brightness shift
    lum = contrastFactor * (lum - 128) + 128; // contrast around mid-gray
    const lumIndex = clamp(Math.round(lum));

    // 2. Gradient-map lookup
    const mapped = lut[lumIndex];

    // 3. Blend mode
    const blended = applyBlend(
      r,
      g,
      b,
      mapped[0],
      mapped[1],
      mapped[2],
      blendMode,
    );

    // 4. Intensity (opacity)
    let outR = Math.round(r + (blended[0] - r) * intensity);
    let outG = Math.round(g + (blended[1] - g) * intensity);
    let outB = Math.round(b + (blended[2] - b) * intensity);

    // 5. Saturation
    if (saturation !== 0) {
      const sat = adjustSaturation(outR, outG, outB, saturation);
      outR = sat[0];
      outG = sat[1];
      outB = sat[2];
    }

    // 6. Film grain
    if (rng) {
      const noise = (rng() - 0.5) * 2 * grainStrength;
      outR = clamp(Math.round(outR + noise));
      outG = clamp(Math.round(outG + noise));
      outB = clamp(Math.round(outB + noise));
    }

    data[i] = outR;
    data[i + 1] = outG;
    data[i + 2] = outB;
  }

  ctx.putImageData(imageData, 0, 0);
  return canvas.toDataURL("image/png");
}

/**
 * Load an image from a source URL into an HTMLImageElement.
 */
function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/**
 * Trigger a download of a data URL as a file.
 */
export function downloadImage(dataUrl: string, filename = "duotone.png") {
  const link = document.createElement("a");
  link.download = filename;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
