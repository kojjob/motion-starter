# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- **Zod schemas** for every composition's prop shape, with runtime
  validation at module load. Schemas live in `src/schemas.ts` and are the
  single source of truth for component prop types.
- **Branding validation** — `branding.json` is now parsed through
  `BrandingSchema` at theme load. Malformed branding fails loudly.
- **`<Composition schema={...}>`** wired up for all four composition types,
  unlocking the Remotion Studio GUI props editor.
- **Motion library** at `src/shared/motion.ts`:
  - `useEnter` hook with 7 entrance presets (`fadeUp`, `fadeDown`, `fadeIn`,
    `scaleIn`, `slideLeft`, `slideRight`, `bounce`)
  - 4 named spring presets (`gentle`, `bouncy`, `firm`, `soft`)
  - Pure-function `enterStyle` for unit-testable motion math
- **Cross-scene transitions** in the Recap composition via
  `@remotion/transitions` (12-frame spring-eased fade between consecutive
  scenes).
- **Vitest** test suite — 54 unit tests covering Zod schemas (31) and the
  motion library (23).
- **GitHub Actions CI** — test matrix on Node 20 + Node 22, smoke render
  on main with artifact upload.
- **Husky pre-commit hook** running `lint-staged` (prettier on staged files)
  + `tsc --noEmit` + `vitest run`.
- **Prettier** with `.prettierrc` + `.prettierignore`.
- **`.editorconfig`** for cross-editor consistency.
- **`.nvmrc`** pinning Node 22.
- **`engines.node >= 20`** declaration in `package.json`.
- **`format` / `format:check`** npm scripts.

### Changed

- **Recap composition** uses `TransitionSeries` instead of `Series`,
  shortening total length by ~2s for the default 3-item recap (cross-fades
  overlap scene boundaries).
- **Scene components** replace inline `spring` + `interpolate` + transform
  string composition with `useEnter` calls. ~88 fewer lines of code while
  preserving visual output.

### Removed

- `src/types.ts` — manually-maintained TypeScript types replaced by
  `z.infer<>`-derived types in `src/schemas.ts`. The `& Record<string, unknown>`
  workaround is gone; Zod schemas flow types via the schema prop.

## [0.1.0] - 2026-05-07

### Added

- Initial template: 4 composition types (Recap, StatReveal, Comparison,
  TitleCard) registered at landscape (1920×1080) and vertical (1080×1920),
  branded via `branding.json`, content via `data/*.sample.json`.
