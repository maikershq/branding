# Agent Instructions

Scope: entire repository.

## Purpose

Official Maikers brand asset repository: the parent identity, BOLD collection identity, app launch and
store art, collectible imagery, and character art.

## Read First

- `README.md` for brand asset categories and usage rules.
- `logo/` for legacy logo variants.
- `bold/` for the BOLD mark suite, motion, and Eight Houses emblems.
- `app/` for platform launch exports and store artwork.
- `characters/` and `collectibles/` for visual assets.
- `identity/README.md` for the identity assets (mark, wordmark, lockups, icons, social pictures, tokens).

## Commands

- `node scripts/verify-assets.mjs` verifies asset dimensions, SVG hygiene, and manifest links.
- `node --test tests/assets.test.mjs` runs the asset-library contract tests.

## Rules

- Treat image assets as source assets; do not recompress, rename, or regenerate unless requested.
- Preserve transparent/background variants and filenames used by other repos.
- Check consumers before changing `logo/logo-nobg-text-white.png`, `logo/logo.png`, or animated GIFs.
- Do not edit files under `identity/` by hand: they are written by a publishing script outside this repository.
- Keep BOLD (`bold/`) separate from the parent Open World identity (`identity/`); do not use BOLD lime for
  company or product surfaces.
- Keep app assets and House emblems byte-identical to their source exports when syncing them.
- Do not commit, push, or stage changes unless explicitly asked; if staging, use explicit paths.
