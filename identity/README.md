# Maikers identity

![Maikers: Here be builders.](png/maikers-link-card-1200x630.png)

How to use the Maikers name and mark on a page, in an app and on merch. Every file here is finished: take it
as it is.

## Files

| Folder or file | What it holds |
| --- | --- |
| `svg/` | The mark, the name, the lockups, app icons, the tab icon, the opening mark and the pattern. Flat shapes, no strokes, no live text |
| `png/` | The same as PNG, and seven social pictures |
| `tokens.json`, `tokens.css` | Colours, text pairs with their contrast ratios, type, sizes, spacing, corner and motion values. The CSS file declares them as `--mk-*` variables |

## The mark

One disc cut in two by a zigzag that draws an M. The lower half is the world; the upper half is a lid lifted
13 degrees on a hinge at the right. Two flat shapes.

| File | What it is |
| --- | --- |
| `maikers-logo.svg` | The mark in cream and gold on an ink square: profile picture, app icon |
| `maikers-mark-on-dark.svg`, `maikers-logo-mark.svg` | The mark alone: cream and gold for dark grounds, ink and gold for light grounds |
| `maikers-logo-mono-black.svg`, `maikers-logo-mono-white.svg` | The mark in one colour: stamp, embroidery, engraving, any ground where gold reads weakly |
| `maikers-lockup-horizontal-*.svg` | Mark and name side by side; the first choice wherever there is width |
| `maikers-lockup-stacked-*.svg` | Mark above the name; for square and tall spaces |
| `maikers-wordmark-*.svg` | The name alone |
| `maikers-icon-gold.svg`, `maikers-icon-cream.svg` | Alternative app icons |
| `maikers-icon-adaptive-foreground.svg` | Foreground layer of an Android adaptive icon; the background layer is flat ink |
| `favicon.svg` | Tab icon: the mark cropped close on an ink square |
| `maikers-mark-open.svg` | The mark with its lid opening once |
| `maikers-pattern-tile.svg`, `maikers-pattern.svg` | The pattern as one repeating tile, and a field of it |

Which lockup on which ground:

| Ground | Version |
| --- | --- |
| Ink, coal, a dark picture | `on-dark`: cream world, gold lid, cream name |
| Cream, white, a light flat colour | `on-light`: ink world, gold lid, ink name. Below about 48 px use `black` |
| Gold | `black` |
| Any other colour, or a picture | `white` or `black`, whichever reads; never the two-colour version |

**Clear space.** Keep an empty band of half the radius of the world on every side of the mark or lockup. The
lockup files carry that band inside their own edges. The wordmark files carry half a cap height.

**Smallest sizes.**

| Version | Screen | Print |
| --- | --- | --- |
| Tab icon (`favicon.svg`) | 16 px | not for print |
| Mark | 24 px | 6 mm |
| Stacked lockup | 72 px wide | 18 mm wide |
| Horizontal lockup | 120 px wide | 30 mm wide |

**Do not:**

- change the angle of the lid, the gap, or which shape is gold;
- add an outline, a shadow, a gradient or a glow;
- stretch, rotate or crop into the mark;
- set the name in a font: use the wordmark files;
- put the two-colour version on a picture or a mid-tone colour.

**Icons.** The mark at full size stays inside the safe circle of a maskable web icon. An Android adaptive icon
has a smaller safe zone, so `maikers-icon-adaptive-foreground.svg` carries the mark smaller.

## The name

Seven capitals, one weight of line: M and A end in sharp points like the two peaks of the mark, R and S are
built from circles like its disc. It is a drawing, not a font, and no other word is set in it. In running text
the name is written "Maikers".

## The line

**Here be builders.**

As a label it is set in capitals: HERE BE BUILDERS.

## Colour

Three colours carry the brand; they are the three colours of the mark.

| Variable | Value | Use |
| --- | --- | --- |
| `--mk-ink` | `#0A0A0C` | The ground. Most surfaces are ink |
| `--mk-gold` | `#E8B84A` | The one accent: the lid, a link, a number, a button |
| `--mk-cream` | `#F4EDE0` | Text on ink; a light ground when one is needed |
| `--mk-neutral-coal` | `#18181C` | Raised dark surfaces (cards, bars) |
| `--mk-neutral-slate` | `#34343C` | Lines and borders on ink; the pattern |
| `--mk-neutral-ash` | `#9C968B` | Muted text on ink |
| `--mk-neutral-white` | `#FFFFFF` | Paper white; the one-colour mark on a dark picture |
| `--mk-gold-deep` | `#A07022` | The shadow side of gold |
| `--mk-state-ok` | `#48B06E` | Done, confirmed |
| `--mk-state-warn` | `#F07828` | Needs attention |
| `--mk-state-stop` | `#D62839` | Failed, blocked |
| `--mk-state-note` | `#3A78D6` | Information |

Text pairs, by the WCAG 2 contrast formula. Every pair is 4.5 to 1 or better:

| Text | On | Ratio | Use |
| --- | --- | --- | --- |
| cream `#F4EDE0` | ink `#0A0A0C` | 16.99 | text and headings on ink |
| gold `#E8B84A` | ink `#0A0A0C` | 10.73 | accents, links and numbers on ink |
| neutral ash `#9C968B` | ink `#0A0A0C` | 6.73 | muted text on ink |
| cream `#F4EDE0` | neutral coal `#18181C` | 15.20 | text on raised dark surfaces |
| gold `#E8B84A` | neutral coal `#18181C` | 9.60 | accents on raised dark surfaces |
| neutral ash `#9C968B` | neutral coal `#18181C` | 6.03 | muted text on raised dark surfaces |
| ink `#0A0A0C` | cream `#F4EDE0` | 16.99 | text and headings on cream |
| ink `#0A0A0C` | gold `#E8B84A` | 10.73 | buttons and chips |
| ink `#0A0A0C` | state ok `#48B06E` | 7.26 | state: done, confirmed |
| ink `#0A0A0C` | state warn `#F07828` | 6.99 | state: needs attention |
| neutral white `#FFFFFF` | state stop `#D62839` | 4.97 | state: failed, blocked |
| ink `#0A0A0C` | state note `#3A78D6` | 4.56 | state: information |

Never as text, because the ratio is under 3 to 1: gold text on cream (1.58), cream text on gold (1.58), gold text on white (1.84), ash text on cream (2.52).

## Type

| Role | Face |
| --- | --- |
| The name | The wordmark files |
| Headings, labels, numbers | Space Mono, Bold and Regular |
| Long text | The system sans of each device |

Space Mono is by Colophon Foundry, under the SIL Open Font License 1.1. No font file is in this folder. Sizes
in px: 10, 13, 16, 20, 25, 31, 39, 49, 61. A label is capitals in Space Mono Bold, spaced by 12 percent of its size.

## Shape, space and motion

- **Corners** are sharp or fully round, like the mark. App icons are the exception, because the device rounds
  them.
- **Spacing** steps in px: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- **Motion**: the lid opens once, from closed to 13 degrees, in 600 ms, and stays open. It does
  not loop and it does not play when the device asks for reduced motion.
- **Pattern**: small worlds at four stages of opening, in slate on ink, one lid in eight in gold. The tile
  repeats without a seam.

## Social pictures

| File | Size | For |
| --- | --- | --- |
| `maikers-x-header-1500x500.png` | 1500 x 500 | Profile header on X. The lower left stays empty: the profile picture sits there |
| `maikers-link-card-1200x630.png` | 1200 x 630 | The picture shown when a link is shared |
| `maikers-post-square-1080.png` | 1080 x 1080 | Feed post, 1:1 |
| `maikers-post-portrait-1080x1350.png` | 1080 x 1350 | Feed post, 4:5 |
| `maikers-story-1080x1920.png` | 1080 x 1920 | Story, vertical cover. Keep words out of the top 270 px and the bottom 380 px, where apps draw their controls |
| `maikers-discord-banner-1920x1080.png` | 1920 x 1080 | Discord server banner. No lockup and no words, as Discord advises; the top strip stays plain for the server name |
| `maikers-avatar-800.png` | 800 x 800 | Profile picture anywhere |

## Art made with AI

Wherever art made with AI is shown, it carries the words "made with AI, human-driven".
