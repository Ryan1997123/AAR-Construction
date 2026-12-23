# AAR Construction: commercial project detail pages, assets + data

The 4 commercial projects only: 168 Dobbs Ferry, Riverdale Senior Services, Kinneret Day School and 141 Parkway.
This is a subset of `aar-project-detail-assets`, which has all 11 projects. If you use that one, you don't need this one.

From Figma **XD-AAR Construction Corp**, section "5c · Project detail, Commercial (alt)", Dec 22. Photos follow Armando's ASSET 1-7 comments.

## What is in here

- `project-details-commercial.json`: copy, specs, stats, alt text, image sizes and previous/next links for the 4 projects
- `images/project-details/<folder>/`: 7 photos per project
- `reference/`: Figma screenshots of the Riverdale Senior Services page, desktop and mobile (scaled down, so use the layout specs below for exact sizes)
- `COPILOT-PROMPT.md`: the prompt to paste

## Pages

| # | Project | Slug | Figma desktop | Figma mobile |
|---|---|---|---|---|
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
| Title | 80/84 semibold, subtitle below in mono 18/24 uppercase, 18px gap | 42/46, subtitle 13/20 |
| Main photo | 64px above | 24px above |
| Stats (commercial only) | equal columns, 32px gap, 2px top border `line-strong`, 64px above | 2 columns, 16px gap, 32px between rows, 40px above |
| Stat | mono 12/16 label, then 64/64 semibold number | number 44/44 |
| Story + specs | 112px above and below. Story 664px wide, 20/30, 20px between paragraphs. Specs 440px wide, 96px gap | stacked, 64px above and below, 40px gap, story 18/27 |
| Spec rows | 14px padding top and bottom, 1px `line` between rows, `line-strong` at the top. Label mono 12/16, value 15/22 right-aligned | value 14/21 |
| Gallery | eyebrow caption, 24px, then photos with 16px gaps, 112px below | one column, 8px gaps, 64px below |
| Previous / next | two halves, 1px `line-strong` top and bottom, 32px padding, 160x104 thumbnail (photo 1), title 20/26 semibold | stacked rows, 96x64 thumbnail, title 18/24 |
| Bottom section | navy, white text, title 40/44 and text 18/27 on the left, yellow button and phone line on the right, padding 64 top / 56 bottom, then a 1px `navy-700` line the width of the content. It runs straight into the navy footer with no gap | stacked, title 32/36, full-width button, padding 48 top / 40 bottom |

## Good to know

1. **The bottom section is slim and navy, blended into the footer.** Don't use the taller centered `EstimateCta` here.
2. **Stats come from AAR's text document.** Three pages have 3 stats and 168 Dobbs Ferry has 4.
3. **168 Dobbs Ferry is `commercial` here**, as in Figma, but `residential` in `projects.json`. The prompt changes `projects.json` to match.
4. **Previous / next only moves between these 4 projects**, as in Figma.
