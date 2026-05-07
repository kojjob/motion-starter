# Remotion Starter

A project-agnostic Remotion template for short branded videos. Drop in
`branding.json`, point at your data, and ship YouTube + TikTok-ready MP4s.

## What's included

Four composition types, each rendered at 1920×1080 (YouTube/landscape) and
1080×1920 (TikTok/Reels/Shorts):

| Composition | Default duration | Best for |
|---|---|---|
| `Recap` | 3s + 5s × N items + 5s CTA | Weekly digests, changelogs, leaderboards |
| `StatReveal` | 12s | Milestone announcements, metric brags |
| `Comparison` | 15s | Before/after, redesigns, A/B reveals |
| `TitleCard` | 8s | Quotes, podcast clips, framework slides |

All four read from `branding.json` for colors, fonts, name, and CTA.

## Fork & customize

```bash
cp -r ~/templates/remotion-starter ~/projects/my-thing
cd ~/projects/my-thing
npm install
```

Then edit:

1. **`branding.json`** — `name`, `tagline`, `ctaUrl`, colors, fonts.
2. **`data/*.sample.json`** — the props each composition renders with.

```bash
npm start
```

Opens Remotion Studio at `localhost:3000`. Edit the JSON files; the studio
hot-reloads. Toggle between `Recap-horizontal` and `Recap-vertical` etc. in
the composition picker.

## Render

```bash
npm run build:recap        # Recap, both aspect ratios
npm run build:stat         # StatReveal, both aspect ratios
npm run build:comparison   # Comparison, both aspect ratios
npm run build:title        # TitleCard, both aspect ratios
npm run build:all          # everything
```

Output lands in `out/`.

To render with custom data without editing the sample files:

```bash
npx remotion render Recap-vertical out/custom.mp4 \
  --props='{"title":"Custom","subtitle":"Demo","items":[...]}'
```

Or pipe from a file:

```bash
npx remotion render Recap-vertical out/custom.mp4 \
  --props=$(cat my-data.json | jq -c .)
```

## File map

```
remotion-starter/
├── branding.json              ← brand identity (edit me first)
├── data/
│   ├── recap.sample.json      ← Recap props
│   ├── stat.sample.json       ← StatReveal props
│   ├── comparison.sample.json ← Comparison props
│   └── title.sample.json      ← TitleCard props
├── package.json
├── remotion.config.ts
├── tsconfig.json
└── src/
    ├── index.ts               ← entry: registerRoot
    ├── Root.tsx               ← composition registry (8 compositions)
    ├── theme.ts               ← reads branding.json
    ├── types.ts               ← prop shapes for each composition
    ├── shared/                ← reusable building blocks
    │   ├── AnimatedNumber.tsx
    │   ├── CtaCard.tsx
    │   └── Headline.tsx
    ├── Recap/
    │   ├── Composition.tsx    ← title + N items + cta
    │   ├── TitleScene.tsx
    │   ├── ItemScene.tsx
    │   └── CtaScene.tsx
    ├── StatReveal/Composition.tsx
    ├── Comparison/Composition.tsx
    └── TitleCard/Composition.tsx
```

## Adding a new composition type

1. Create `src/MyType/Composition.tsx`. Take props as a plain interface.
2. Add the prop shape to `src/types.ts`.
3. Add a sample to `data/mytype.sample.json`.
4. Register in `src/Root.tsx` (copy one of the existing blocks).
5. Add a script in `package.json` if you want a one-liner build.

## Adding a custom font

Pull from Google Fonts via Remotion's helper:

```bash
npm install @remotion/google-fonts
```

```tsx
// src/index.ts (or anywhere imported once at startup)
import { loadFont } from "@remotion/google-fonts/Inter";
loadFont();
```

Then update `branding.json` `fonts.heading` to `"\"Inter\", sans-serif"`.

## Tips

- **Spring animations** — most scenes use `spring({frame, fps, config: {damping, stiffness}})`. Bouncy: `12/100`. Firm: `20/120`.
- **Sequential scenes** — `<Series>` with `<Series.Sequence durationInFrames={n}>` chains scenes back-to-back without computing offsets.
- **Dynamic durations** — the Recap composition uses `calculateMetadata` to size itself based on item count. See `src/Root.tsx`.
- **Two aspect ratios, one component** — every composition is registered twice with different widths/heights. The component uses flexbox so it reflows.

## License

Yours. Strip this README and rebrand freely.
