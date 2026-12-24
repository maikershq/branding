# Eight BOLD Houses

Monochrome emblems for the Eight Houses of the Maikers BOLD collection. Each file is a standalone
24 x 24 SVG using `currentColor`, so it inherits the text colour of the surrounding UI.

| House | Emblem | Leader | Motto |
| --- | --- | --- | --- |
| House of the Star | `house-star.svg` | Castellan Vey · #428 | Stand between the made and the unmaking. |
| House of the Last Hour | `house-last-hour.svg` | Mournwick · #706 | A world without an ending is only a draft. |
| House of the Spiral | `house-spiral.svg` | Sileas Quill · #779 | Creation looks effortless because it works hard. |
| House of the Signal | `house-signal.svg` | Null Abbot · #911 | Builds worlds as drafts of light, keeping every version. |
| House of the Engine | `house-engine.svg` | Tessal · #1642 | A world should run without the Maiker who made it. |
| House of the Mark | `house-mark.svg` | Hoarfrost Reeve · #1670 | Choose the centre first and build outward from the hit. |
| House of Chance | `house-chance.svg` | Kagero · #1721 | A world you fully planned is a world you only copied. |
| House of Reptiles | `house-reptiles.svg` | None (unpledgeable) | Fifteen scales standing apart from every House oath. |

## Usage

- Use the emblems at 16–24 px as interface icons; enlarge them only when the line weight still reads.
- Set the colour through CSS `color` or SVG `currentColor`. Do not bake fills into copies.
- Keep clear space equal to one quarter of the emblem's width on every side.
- The `<title>` gives each emblem its accessible name. Remove it and add `aria-hidden="true"` when the
  emblem is decorative beside a visible House name.

These emblems are shared by the Maikers website, app, and mobile clients. Keep the geometry, stroke
weights, and House metadata in sync when those clients change.
