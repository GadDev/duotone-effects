# Contributing to Duotone Filters

Thanks for considering a contribution! This guide covers how to get set up, what
kinds of contributions are useful, and what to check before opening a PR.

## Getting set up

```bash
git clone https://github.com/GadDev/duotone-effects.git
cd duotone-effects
npm install
npm run dev
```

Requires Node.js 18.18+.

## Ways to contribute

- **New duotone presets** — add an entry to `lib/filters.ts` following the existing
  preset shape (name, color pair). Presets should look good across a range of photo
  types (portraits, landscapes, high-contrast, low-contrast), not just one test image.
- **UI/UX improvements** — components live in `components/` (`FilterGallery`,
  `ImageDropzone`, `ImageEditor`, `IntensitySlider`).
- **Performance** — the duotone processing itself lives in `lib/canvas.ts`; if you're
  optimizing it, please note before/after performance on a large image (e.g. a 4000px
  photo) in your PR description.
- **Bug fixes** — see [Reporting a bug](#reporting-a-bug) below for what to include if
  you're filing one first.
- **Accessibility** — keyboard navigation, screen reader labeling, and color-contrast
  fixes are welcome, especially for the dropzone and slider controls.

## Before you open a PR

1. Create a feature branch off `main`: `git checkout -b feat/your-feature-name`
2. Make your changes.
3. Run the checks locally:
   ```bash
   npm run lint
   npm run build
   ```
   Both must pass before a PR will be merged.
4. Test manually in the browser — upload a few different images (portrait, landscape,
   very light, very dark) and confirm the filter, intensity slider, and download all
   behave correctly.
5. Commit with a clear, descriptive message.
6. Push and open a Pull Request against `main`.

## Pull request guidelines

- Keep PRs focused — one feature or fix per PR is easier to review than a bundle of
  unrelated changes.
- Include a short description of *what* changed and *why*.
- If your change is visual (a new preset, a UI tweak), include a before/after
  screenshot or short screen recording in the PR description.
- Link any related issue with `Fixes #123` or `Relates to #123`.

## Reporting a bug

Open an issue with:
- What you expected to happen
- What actually happened
- Steps to reproduce (ideally including the image type/size that triggered it)
- Browser and OS

## Code style

This project uses [Biome](https://biomejs.dev/) for linting and formatting instead of
ESLint/Prettier. Run `npm run format` before committing to auto-fix style issues, and
`npm run lint` to catch anything that needs a manual fix.

## Code of Conduct

Be respectful and constructive in issues, PRs, and discussions. Harassment or
disrespectful conduct of any kind won't be tolerated.
