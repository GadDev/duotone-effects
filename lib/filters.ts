import type { DuotoneFilter } from "@/types";

/**
 * Photoshop-style duotone filter presets using gradient maps.
 * Inspired by Vexus Digital Duotones (https://vexus.digital/products/duotones).
 *
 * Each filter defines gradient stops from shadows (0) → highlights (1),
 * with optional midtone stops for richer tonal transitions.
 */
export const FILTER_PRESETS: DuotoneFilter[] = [
  {
    id: "rich-red",
    name: "Rich Red",
    stops: [
      { position: 0, color: [37, 24, 79] },
      { position: 1, color: [225, 80, 80] },
    ],
  },
  {
    id: "inch-worm",
    name: "Inch Worm",
    stops: [
      { position: 0, color: [37, 24, 99] },
      { position: 1, color: [99, 198, 107] },
    ],
  },
  {
    id: "strawberry",
    name: "Strawberry",
    stops: [
      { position: 0, color: [1, 33, 90] },
      { position: 1, color: [255, 74, 125] },
    ],
  },
  {
    id: "plum",
    name: "Plum",
    stops: [
      { position: 0, color: [35, 34, 110] },
      { position: 1, color: [170, 60, 109] },
    ],
  },
  {
    id: "royal-purple",
    name: "Royal Purple",
    stops: [
      { position: 0, color: [36, 38, 89] },
      { position: 1, color: [148, 96, 179] },
    ],
  },
  {
    id: "blue-bell",
    name: "Blue Bell",
    stops: [
      { position: 0, color: [36, 38, 89] },
      { position: 1, color: [174, 231, 231] },
    ],
  },
  {
    id: "shamrock",
    name: "Shamrock",
    stops: [
      { position: 0, color: [35, 32, 109] },
      { position: 1, color: [2, 170, 109] },
    ],
  },
  {
    id: "pink-flamingo",
    name: "Pink Flamingo",
    stops: [
      { position: 0, color: [26, 11, 140] },
      { position: 1, color: [250, 80, 203] },
    ],
  },
  {
    id: "orchid",
    name: "Orchid",
    stops: [
      { position: 0, color: [200, 23, 111] },
      { position: 1, color: [136, 249, 253] },
    ],
  },
  {
    id: "wisteria",
    name: "Wisteria",
    stops: [
      { position: 0, color: [0, 96, 168] },
      { position: 1, color: [237, 200, 219] },
    ],
  },
  {
    id: "scarlet",
    name: "Scarlet",
    stops: [
      { position: 0, color: [63, 0, 154] },
      { position: 1, color: [253, 85, 43] },
    ],
  },
  {
    id: "bubblegum",
    name: "Bubblegum",
    stops: [
      { position: 0, color: [12, 28, 121] },
      { position: 1, color: [255, 65, 195] },
    ],
  },
  {
    id: "emerald",
    name: "Emerald",
    stops: [
      { position: 0, color: [64, 57, 51] },
      { position: 1, color: [47, 201, 162] },
    ],
  },
  {
    id: "orange-pop",
    name: "Orange Pop",
    stops: [
      { position: 0, color: [255, 76, 71] },
      { position: 0.29, color: [47, 201, 162] },
      { position: 1, color: [47, 201, 162] },
    ],
  },
  {
    id: "cherry",
    name: "Cherry",
    stops: [
      { position: 0, color: [255, 76, 71] },
      { position: 1, color: [191, 191, 191] },
    ],
  },
  {
    id: "lilac",
    name: "Lilac",
    stops: [
      { position: 0, color: [14, 16, 99] },
      { position: 0.68, color: [227, 4, 254] },
      { position: 1, color: [255, 24, 23] },
    ],
  },
  {
    id: "inch-worm-2",
    name: "Inch Worm 2",
    stops: [
      { position: 0, color: [99, 9, 185] },
      { position: 1, color: [245, 85, 48] },
    ],
  },
  {
    id: "carrot",
    name: "Carrot",
    stops: [
      { position: 0, color: [67, 53, 45] },
      { position: 1, color: [247, 11, 173] },
    ],
  },
  {
    id: "rose",
    name: "Rose",
    stops: [
      { position: 0, color: [35, 46, 62] },
      { position: 1, color: [233, 97, 57] },
    ],
  },
  {
    id: "lime",
    name: "Lime",
    stops: [
      { position: 0, color: [15, 137, 88] },
      { position: 1, color: [243, 219, 51] },
    ],
  },
  {
    id: "artic",
    name: "Artic",
    stops: [
      { position: 0, color: [83, 11, 137] },
      { position: 1, color: [35, 195, 225] },
    ],
  },
  {
    id: "coffee",
    name: "Coffee",
    stops: [
      { position: 0, color: [103, 75, 57] },
      { position: 1, color: [156, 165, 165] },
    ],
  },
  {
    id: "candy",
    name: "Candy",
    stops: [
      { position: 0, color: [241, 104, 41] },
      { position: 1, color: [245, 191, 207] },
    ],
  },
  {
    id: "pineapple",
    name: "Pineapple",
    stops: [
      { position: 0, color: [53, 49, 44] },
      { position: 1, color: [255, 239, 0] },
    ],
  },
  {
    id: "sky",
    name: "Sky",
    stops: [
      { position: 0, color: [16, 48, 137] },
      { position: 1, color: [185, 231, 245] },
    ],
  },
  {
    id: "teal",
    name: "Teal",
    stops: [
      { position: 0, color: [97, 47, 160] },
      { position: 1, color: [62, 223, 169] },
    ],
  },
  {
    id: "sunburst",
    name: "Sunburst",
    stops: [
      { position: 0, color: [243, 119, 119] },
      { position: 1, color: [161, 241, 241] },
    ],
  },
  {
    id: "ocean",
    name: "Ocean",
    stops: [
      { position: 0, color: [1, 39, 159] },
      { position: 1, color: [0, 225, 168] },
    ],
  },
  {
    id: "pop",
    name: "Pop",
    stops: [
      { position: 0, color: [241, 49, 181] },
      { position: 1, color: [255, 255, 71] },
    ],
  },
  {
    id: "ruby",
    name: "Ruby",
    stops: [
      { position: 0, color: [15, 1, 95] },
      { position: 0.995, color: [255, 73, 36] },
    ],
  },
];
