# AAR Construction: project detail pages, assets + data

From Figma **XD-AAR Construction Corp**, sections "4c · Project detail, Residential (alt)" and "5c · Project detail, Commercial (alt)", Dec 22.
Photos follow Armando's ASSET 1-7 comments on every page.

## Why this kit exists

`ProjectCard` already links to `/portfolio/<slug>`, but there is no route for it, so every card lands on the home page. This kit has everything needed for those 11 pages.

## What is in here

- `project-details.json`: copy, specs, stats, alt text, image sizes and previous/next links for all 11 projects
- `images/project-details/<folder>/`: 7 photos per project
- `reference/`: Figma screenshots, desktop 1440 and mobile 390, one residential and one commercial (scaled down slightly, so use the layout specs below for exact sizes)
- `COPILOT-PROMPT.md`: the prompt to paste

No new icons, logos, fonts or color tokens are needed.

## Pages

| # | Project | Slug | Figma desktop | Figma mobile |
|---|---|---|---|---|
| 01 | Bronx, New York (2709 Tenbroeck) | `bronx-multi-family-gut-renovation` | `437:2324` | `437:2486` |
| 02 | Scarsdale, New York (6 Cotswold) | `scarsdale-single-family-gut-renovation` | `437:2615` | `437:2777` |
| 03 | Tuckahoe, New York (29 Armourvilla) | `tuckahoe-single-family-gut-renovation` | `324:3547` | `324:3699` |
| 04 | White Plains, New York (205 Warren Ave) | `white-plains-ground-up-build` | `438:2582` | `438:2744` |
| 05 | Tuckahoe, New York (25 Van Duzen Pl) | `tuckahoe-multi-family-gut-renovation` | `438:2873` | `438:3035` |
| 06 | Hyde Park, New York (31 Terwilliger Rd) | `hyde-park-single-family-gut-renovation` | `438:3164` | `438:3326` |
| 07 | White Plains, New York (26 Old Rd) | `white-plains-interior-renovation` | `438:3455` | `438:3617` |
| 08 | White Plains, New York (168 Dobbs Ferry Rd) | `white-plains-ground-up-modular` | `433:1925` | `433:2101` |
| 09 | Riverdale, New York (Riverdale Senior Services) | `riverdale-senior-center-rooftop-terrace` | `324:4342` | `324:4508` |
| 10 | Riverdale, New York (Kinneret Day School) | `riverdale-school-general-remodeling` | `433:2245` | `433:2421` |
| 11 | Bronxville, New York (141 Parkway Rd) | `bronxville-office-renovation` | `433:2565` | `433:2741` |

## Photos

Folder names match `image` in `src/data/projects.json`. The number is Armando's asset number, and it decides the slot:

| Photo | Slot | Desktop | Mobile |
|---|---|---|---|
| 1 | Main photo under the title | 1200x675 | 350x260 |
| 2, 3 | Gallery row 1, left and right | 592x520 each | 350x260 each |
| 4 | Gallery, full width | 1200x620 | 350x220 |
| 5, 6, 7 | Gallery row 3, left to right | 389x380 each | 350x260 each |

Each photo has three files: `N-lg.webp`, `N-sm.webp` and `N-lg.jpg` (fallback). They are uncropped. Use `object-fit: cover; object-position: center`, which is how Figma crops them. In the JSON, `width`/`height` are the size of `N-lg.webp`, and `smallWidth` is the width of `N-sm.webp`.

## Layout specs

| Part | Desktop | Mobile |
|---|---|---|
| Page gutters | 1200px content, 120px sides | 20px sides |
| Title band | background `paper`, 1px bottom border `line-strong`, padding 96 top / 88 bottom | padding 48 top and bottom |
| Residential title | 80/84 semibold, subtitle below in mono 18/24 uppercase, 18px gap | 42/46, subtitle 13/20 |
| Commercial title | 60/64 semibold on the left, subtitle on the right (420px, 20/30 regular, `ink-muted`) | 36/40, subtitle 16/25 below |
| Main photo | 64px above | 24px above |
| Stats (commercial only) | equal columns, 32px gap, 2px top border `line-strong`, 64px above | 2 columns, 16px gap, 32px between rows, 40px above |
| Stat | mono 12/16 label, then 64/64 semibold number | number 44/44 |
| Story + specs | 112px above and below. Story 664px wide, 20/30, 20px between paragraphs. Specs 440px wide, 96px gap | stacked, 64px above and below, 40px gap, story 18/27 |
| Spec rows | 14px padding top and bottom, 1px `line` between rows, `line-strong` at the top. Label mono 12/16, value 15/22 right-aligned | value 14/21 |
| Gallery | eyebrow caption, 24px, then photos with 16px gaps, 112px below | one column, 8px gaps, 64px below |
| Previous / next | two halves, 1px `line-strong` top and bottom, 32px padding, 160x104 thumbnail (photo 1), title 20/26 semibold | stacked rows, 96x64 thumbnail, title 18/24 |
| Bottom section | white, title 40/44 and text 18/27 on the left, yellow button and phone line on the right, padding 64 top / 56 bottom | stacked, title 32/36, full-width button |

## Where this kit differs from the Figma file

1. **Bottom section is white on all 11 pages.** Armando asked for this on all portfolio pages. The commercial Figma pages still show the old navy version, so ignore the navy in the commercial screenshots.
2. **Commercial stats come from AAR's text document**, because Figma still has "[ ]" placeholders. Items with no source were left out: "Doors surveyed", "Workstations" and the unnamed fourth stats. That is why three pages have 3 stats, not 4.
3. **168 Dobbs Ferry shows 3.5 baths** (text document). Figma says "3.5-4".
4. **Completion year is missing** for Bronx, Scarsdale and 29 Armourvilla. The row is left out until AAR sends it. To add one, put `{ "label": "Completed", "value": "2024" }` in that project's `specs`.
5. **168 Dobbs Ferry is `commercial` here**, as in Figma, but `residential` in `projects.json`. The prompt changes `projects.json` to match.
