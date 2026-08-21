# Duotone Filters

Upload an image and apply stunning duotone filters in real time. Choose from a gallery of presets, adjust intensity, and download the result — all in the browser.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green)](https://github.com/GadDev/duotone-effects/blob/main/LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](#contributing)
[![Last Commit](https://img.shields.io/github/last-commit/GadDev/duotone-effects)](https://github.com/GadDev/duotone-effects/commits/main)
[![Repo Size](https://img.shields.io/github/repo-size/GadDev/duotone-effects)](https://github.com/GadDev/duotone-effects)

## Features

- **Drag & drop image upload** — or click to browse
- **12 pre-designed duotone filters** — Midnight Gold, Cyberpunk, Ocean Breeze, and more
- **Real-time preview** — see filter changes instantly on the canvas
- **Intensity slider** — blend between the original and the filtered image
- **One-click download** — save the result as a PNG
- **Responsive design** — works on desktop and mobile
- **Dark mode support** — respects system preference

## Requirements

- [Node.js](https://nodejs.org/) **18.18** or later
- npm (ships with Node.js)

## Quick Start

```bash
# 1. Clone the repo
git clone https://github.com/GadDev/duotone-effects.git
cd duotone-effects

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open <http://localhost:3000> to start applying filters.

## Available Scripts

| Command          | Description                          |
| ---------------- | ------------------------------------ |
| `npm run dev`    | Start the development server         |
| `npm run build`  | Create an optimised production build |
| `npm run start`  | Serve the production build           |
| `npm run lint`   | Run Biome checks (lint + format)     |
| `npm run format` | Auto-format code with Biome          |

## Project Structure

```
├── app/                 # Next.js App Router (routes, layout, styles)
├── components/          # Reusable React components
│   ├── FilterGallery    # Grid of filter preset swatches
│   ├── ImageDropzone    # Drag-and-drop upload area
│   ├── ImageEditor      # Main editor orchestrator
│   └── IntensitySlider  # Filter strength control
├── lib/                 # Utility functions
│   ├── canvas.ts        # Canvas-based duotone processing & download
│   └── filters.ts       # Pre-designed filter presets
├── types/               # TypeScript type definitions
├── public/              # Static assets
├── biome.json           # Biome linter/formatter config
├── tailwind.config.ts   # Tailwind CSS config
└── tsconfig.json        # TypeScript config
```

## Tech Stack

- **[Next.js 16](https://nextjs.org/)** — React framework with App Router & Turbopack
- **[TypeScript](https://www.typescriptlang.org/)** — Type-safe JavaScript
- **[Tailwind CSS 4](https://tailwindcss.com/)** — Utility-first CSS framework
- **[Biome](https://biomejs.dev/)** — Fast linter & formatter (replaces ESLint + Prettier)

## Contributing

Contributions are welcome! To get started:

1. Fork the repository
2. Create a feature branch (`git checkout -b feat/amazing-filter`)
3. Commit your changes (`git commit -m "Add amazing filter"`)
4. Push to the branch (`git push origin feat/amazing-filter`)
5. Open a Pull Request

Please make sure `npm run lint` and `npm run build` pass before submitting.

## License

This project is licensed under the [MIT License](https://github.com/GadDev/duotone-effects/blob/main/LICENSE).
