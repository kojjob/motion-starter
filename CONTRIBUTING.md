# Contributing

Thanks for considering a contribution. This is a small, focused starter — a
few principles keep it that way.

## Setup

```bash
git clone <repo>
cd motion-starter
nvm use            # picks Node from .nvmrc (currently 22)
npm install        # also wires up the husky pre-commit hook
npm test           # 54 tests should pass
npm start          # opens Remotion Studio at localhost:3000
```

## Pre-commit hook

`npm install` enables a hook that runs before every commit:

1. `lint-staged` formats staged files via Prettier
2. `tsc --noEmit` type-checks the whole project
3. `vitest run` runs the unit tests

If any step fails, the commit aborts. You can see what's about to run in
`.husky/pre-commit`. Don't bypass it with `--no-verify` — fix the underlying
issue. (If something legitimately needs to skip, raise an issue first.)

## Writing tests

We do not require tests on every change, but **schema changes and motion
library additions must come with tests**. Both have a fully-tested baseline
in `src/schemas.test.ts` and `src/shared/motion.test.ts` — follow those
patterns.

For Remotion components themselves (the React tree that becomes pixels),
unit tests have low value. Visual review in `npm start` plus the CI
smoke-render job is the testing layer.

## Adding a new composition type

1. Define a Zod schema in `src/schemas.ts` and export both the schema and
   the inferred type.
2. Add validation tests for the schema in `src/schemas.test.ts`.
3. Add a sample data file at `data/<name>.sample.json`.
4. Create `src/<Name>/Composition.tsx`. Take props as the Zod-derived type.
   Use `useEnter` from `src/shared/motion` for entrance animations.
5. Register two compositions in `src/Root.tsx` (horizontal + vertical), each
   passing `schema={...}` for runtime validation and the Studio GUI editor.
6. Add a `build:<name>` script in `package.json`.

## Code style

- Prettier handles formatting. Don't fight it. `npm run format` if you must.
- Prefer named entrance presets (`fadeUp`, `scaleIn`, etc.) over hand-rolled
  `spring` + `interpolate` calls. If you genuinely need a new motion shape,
  add it to `src/shared/motion.ts` with a test.
- Keep `branding.json` shape strict. If you add a field, update
  `BrandingSchema` and the corresponding test.
- Keep individual scene files under ~150 lines. Split into sub-components
  if they grow.

## Pull requests

- One logical change per PR.
- Conventional commit format: `feat:`, `fix:`, `refactor:`, `chore:`,
  `docs:`, `ci:`, `test:`. Optional scope in parens.
- CI must be green before merge.
- Update `CHANGELOG.md` under `[Unreleased]` if your change is user-facing.

## Releasing

We follow [Semantic Versioning](https://semver.org/). Maintainers cut
releases by:

1. Moving `[Unreleased]` entries in `CHANGELOG.md` under a new dated version
2. Bumping `package.json` version
3. Tagging: `git tag -a vX.Y.Z -m "..."` then `git push --tags`

## Reporting bugs

Open an issue with:

- Steps to reproduce (a minimal `data/*.json` is ideal)
- What you expected vs what happened
- `node --version`, `npm --version`, OS
- Output of `npm test` and `npm run lint` if either fails

## License

By contributing you agree your contributions are licensed under the MIT
License (see LICENSE).
