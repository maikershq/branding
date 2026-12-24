---
date: 2026-12-24
type: success
status: validated
evidence_links:
  - ../../README.md
  - ../../bold/README.md
  - ../../app/README.md
  - ../../characters/README.md
---

# Brand asset library completion

## Context

The public branding repository held the Open World identity kit, the earlier logo family, and the
Maikers Breaker collectible art. Character art existed only in the working tree. The BOLD collection
mark, its motion package, the Eight Houses emblems, and the Maikers app launch and store artwork were
available only from their product or collection pipelines.

That split had two costs: people starting from the branding repository could not find collection or app
art, and the repository homepage still presented an earlier logo as the primary mark.

## Outcome

- Added [`bold/`](../../bold/README.md) with the complete BOLD v2 SVG mark family, PNG/JPG exports,
  manifest, square and wide motion package, and eight `currentColor` House emblems.
- Added [`app/`](../../app/README.md) with the Android adaptive icon, splash export, store icon and
  banner, and the five-image BOLD promotion set with its own dimension manifest.
- Added the four role avatars under [`characters/`](../../characters/README.md) and documented their
  colourways and the Foreman avatar use.
- Rewrote the [repository asset map](../../README.md) around the canonical identity hierarchy:
  Open World for the parent brand, BOLD for the collection, and the earlier logos as compatibility-only.
- Added a dependency-free verifier that checks PNG signatures and filename dimensions, manifest paths
  and dimensions, SVG hygiene, House emblem completeness, and every local Markdown link.

## Decisions and limits

- The 1,984 individual BOLD collection renders and the 409-design community sticker and meme library
  were not copied. They are production and community asset libraries with their own generation and
  delivery pipelines; the branding repository keeps reusable brand marks and promotional sets.
- BOLD is not a replacement for the parent identity. Its lime palette is restricted to BOLD collection
  material, and the published disclosure remains `Made with AI, human-driven.`
- Trademark clearance for the BOLD edition is still outstanding, as recorded in its source rationale.
- Store screenshots were deliberately excluded because they must be recaptured per app release; stale
  screenshots had already caused mismatches elsewhere.

## Verification

- Byte-for-byte parity was checked against each source file with `cmp` when the sets were copied.
- `node scripts/verify-assets.mjs` validates dimensions, manifests, SVG safety, and local links.
- `node --test tests/assets.test.mjs` asserts the library contract and the eight-House set.
- The repository stays on standard GitHub limits (largest new file is 1.3 MB); no archive, APK, or
  long-form video render was added.

## Reusable pattern

Centralize a brand library around identity systems and reusable launch compositions. Keep per-token
renders and community pack libraries in their own pipelines, link them from the asset map, and make
every copy checkable by dimension, checksum, or manifest. Before publishing, resolve which mark is
canonical for each surface and state the precedence explicitly.
