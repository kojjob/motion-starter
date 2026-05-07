# motion-starter

> Production-grade Remotion video starter. Brand-themed, schema-validated,
> CI-tested. Recap, StatReveal, Comparison, TitleCard — out of the box.

![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)
![Node](https://img.shields.io/badge/node-%E2%89%A520-brightgreen)
![Tests](https://img.shields.io/badge/tests-54%20passing-success)
![Remotion](https://img.shields.io/badge/Remotion-4.x-2d2d4f)

A small, opinionated starter for shipping branded short videos at scale.
Edit two JSON files (`branding.json` + `data/<type>.sample.json`), run one
command, get an MP4 ready for YouTube, TikTok, Reels, Shorts, or LinkedIn.

Zod schemas guarantee your content matches the shape each composition
expects, *at module-load time* — no silent half-broken renders. A motion
library replaces ad-hoc spring/interpolate calls with named entrance
presets. Cross-scene fades polish the multi-scene compositions.

If you've never used Remotion before, start with
[**WALKTHROUGH.md**](./WALKTHROUGH.md) — it assumes zero prior experience.
This README assumes you've shipped React or TypeScript before.

---

## Quickstart

```bash
npx degit <your-fork>/motion-starter my-videos
cd my-videos
nvm use            # Node 22 from .nvmrc
npm install        # also wires up the husky pre-commit hook
npm start          # Remotion Studio at http://localhost:3000
```

Then edit:

1. **`branding.json`** — `name`, `tagline`, `ctaUrl`, colors, fonts.
2. **`data/<type>.sample.json`** — content for each composition.

The Studio hot-reloads on every save.

---

## Compositions

Each composition is registered twice (`-horizontal` 1920×1080 for
YouTube/LinkedIn, `-vertical` 1080×1920 for TikTok/Reels/Shorts):

| Composition  | Default duration            | Best for                                        |
| ------------ | --------------------------- | ----------------------------------------------- |
| `Recap`      | 3s + 5s × N items + 5s CTA¹ | Weekly digests, changelogs, leaderboards        |
| `StatReveal` | 12s                         | Milestone announcements, metric brags           |
| `Comparison` | 15s                         | Before/after, redesigns, A/B reveals            |
| `TitleCard`  | 8s                          | Quotes, podcast clips, framework slides         |

¹ Recap dynamically scales to its item count via `calculateMetadata` and
subtracts cross-fade frames. The default 3-item recap renders 21.40s.

---

## Render

```bash
npm run build:recap        # Recap, both aspect ratios
npm run build:stat         # StatReveal, both aspect ratios
npm run build:comparison   # Comparison, both aspect ratios
npm run build:title        # TitleCard, both aspect ratios
npm run build:all          # everything
```

Output lands in `out/`.

To render with custom props (no JSON file edit):

```bash
npx remotion render Recap-vertical out/custom.mp4 \
  --props='{"title":"Custom","items":[{"headline":"Hello"}]}'
```

Or piped from a script that hits your own API:

```bash
npx remotion render Recap-vertical out/weekly.mp4 \
  --props="$(curl -s https://api.acme.com/weekly-digest | jq -c .)"
```

---

## Architecture

### Three pillars

**1. `branding.json` — visual identity (one file).** Validated against
`BrandingSchema` at theme load. Every composition pulls colors, fonts,
name, and CTA from here.

**2. `src/schemas.ts` — content shape (one file).** Zod schemas define
the prop shape for every composition. `z.infer<>` produces the TypeScript
types. Each `<Composition>` in `Root.tsx` receives a `schema={...}` prop,
which gives:

- Runtime validation at module load (malformed JSON fails *loudly*)
- Type inference flowing to component props (no manual interface work)
- The **Remotion Studio GUI props editor** — non-engineers can edit
  composition data visually in the browser.

**3. `src/shared/motion.ts` — motion vocabulary.** Named entrance presets
(`fadeUp`, `scaleIn`, `bounce`, etc.) with named spring presets (`gentle`,
`bouncy`, `firm`, `soft`). Used as:

```tsx
const enter = useEnter({ preset: "fadeUp", delaySeconds: 0.4 });
return <div style={{ ...baseStyles, ...enter }}>Hello</div>;
```

The pure-function `enterStyle(progress, preset, distance)` is unit-tested
without needing a Remotion render context.

### File structure

```
motion-starter/
├── branding.json                 ← brand identity
├── data/
│   ├── recap.sample.json
│   ├── stat.sample.json
│   ├── comparison.sample.json
│   └── title.sample.json
├── src/
│   ├── index.ts                  ← entry: registerRoot
│   ├── Root.tsx                  ← 8 compositions registered
│   ├── schemas.ts                ← Zod schemas + inferred types
│   ├── theme.ts                  ← reads + validates branding.json
│   ├── shared/
│   │   ├── motion.ts             ← useEnter, SPRINGS, EnterPreset
│   │   ├── AnimatedNumber.tsx
│   │   ├── CtaCard.tsx
│   │   └── Headline.tsx
│   ├── Recap/                    ← TitleScene + ItemScene + CtaScene
│   ├── StatReveal/Composition.tsx
│   ├── Comparison/Composition.tsx
│   └── TitleCard/Composition.tsx
├── .github/workflows/ci.yml      ← lint+test matrix + smoke render
├── .husky/pre-commit             ← lint-staged + tsc + vitest
├── LICENSE                       ← MIT
├── CHANGELOG.md                  ← Keep a Changelog
├── CONTRIBUTING.md
├── README.md
└── WALKTHROUGH.md                ← beginner-friendly setup
```

---

## Development

```bash
npm test              # vitest run (54 tests)
npm run test:watch    # vitest watch mode
npm run lint          # tsc --noEmit
npm run format        # prettier --write .
npm run format:check  # prettier --check . (CI uses this)
```

### Pre-commit hook

`npm install` enables a Husky pre-commit hook that runs:

1. `lint-staged` — Prettier formats every staged ts/tsx/js/json/css/yml file
2. `tsc --noEmit` — type-check the whole project
3. `vitest run` — run the unit tests

Any failure aborts the commit. **Don't bypass with `--no-verify`** — fix
the underlying issue.

### CI

`.github/workflows/ci.yml` runs on every push to main + every PR:

- **`test`** job: format-check + lint + test, matrixed across Node 20 + 22
- **`smoke-render`** job (main only): full TitleCard render, both aspect
  ratios, uploaded as a 7-day artifact

---

## Adding a new composition

See [CONTRIBUTING.md](./CONTRIBUTING.md) for the full sequence. Short version:

1. Add a Zod schema + tests in `src/schemas.ts` and `src/schemas.test.ts`.
2. Create a sample at `data/<name>.sample.json`.
3. Build `src/<Name>/Composition.tsx` using `useEnter` for animations.
4. Register two `<Composition>` tags in `src/Root.tsx` (horizontal +
   vertical), passing your schema for runtime validation.
5. Add a `build:<name>` script in `package.json`.

---

## Custom fonts

Pull from Google Fonts via Remotion's helper:

```bash
npm install @remotion/google-fonts
```

```ts
// src/index.ts
import { loadFont } from "@remotion/google-fonts/Inter";
loadFont();
```

Then update `branding.json` → `fonts.heading` to your font name.

---

## License

[MIT](./LICENSE) — fork, ship, modify, sell. No warranty.

## Contributing

PRs welcome. See [CONTRIBUTING.md](./CONTRIBUTING.md) for setup, code style,
and PR conventions.
