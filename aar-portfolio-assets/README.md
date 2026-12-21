# AAR Construction: Portfolio page assets + styles

From Figma **XD-AAR Construction Corp → "Alt Layout look 1 FINAL (Dec 16)"**
- Portfolio / Desktop 1440 (alt): node `324:2591`
- Portfolio / Mobile 390 (alt): node `324:2768`

## If you already added the Home and Professionals kits

New in this kit:
- `images/projects/`: 11 project card photos, as JPG and WebP
- `projects.json`: the card data (index, title, meta line, residential/commercial, image name)
- `styles/theme.css`: **replace** your current one. It has everything from before plus `.filter-pill`, `.project-card__photo`, `.project-card__index` and `.cta-call`.

The logos and icons are the same files as before.

## Project photos

All cropped to the card shape (24:19, shown at 384×304 desktop and 350×304 mobile, `object-fit: cover`). I checked each one against the Figma render.

| # | File | Card title · meta | Size |
|---|---|---|---|
| 01 | `01-bronx-multi-family-gut-renovation` | Bronx, New York · Multi Family Home · Full Gut Renovation | 1152×912 |
| 02 | `02-scarsdale-single-family-gut-renovation` | Scarsdale, New York · Single Family Home · Full Gut Renovation | 1152×912 |
| 03 | `03-tuckahoe-single-family-gut-renovation` | Tuckahoe, New York · Single Family Home · Full Gut Renovation | 853×675 |
| 04 | `04-white-plains-ground-up-build` | White Plains, New York · Ground-up Build | 853×675 |
| 05 | `05-tuckahoe-multi-family-gut-renovation` | Tuckahoe, New York · Multi Family Home · Full Gut Renovation | 1008×798 |
| 06 | `06-hyde-park-single-family-gut-renovation` | Hyde Park, New York · Single Family Home · Full Gut Renovation | 853×675 |
| 07 | `07-white-plains-interior-renovation` | White Plains, New York · Single Family Home · Interior Renovation | 853×675 |
| 08 | `08-white-plains-ground-up-modular` | White Plains, New York · Ground-up Modular Home | 853×675 |
| 09 | `09-riverdale-senior-center-rooftop` | Riverdale, New York · Senior Center · Rooftop Terrace | 853×676 |
| 10 | `10-riverdale-school-remodel` | Riverdale, New York · School · General Remodeling | 853×676 |
| 11 | `11-bronxville-office-renovation` | Bronxville, New York · Office Renovation | 1152×912 |

**Seven of these are crops from grid images in Figma** (03, 04, 06, 07, 08 from one sheet; 09 and 10 from two others). I cut them at full resolution, so they're about 850 px wide. That's 2.2× the desktop card size, so sharp enough, but swap in the Drive originals when you can.

## projects.json

Use it to render the grid and drive the filters. One thing I inferred: **09–11 are marked `commercial`** (senior center, school, office) and 01–08 `residential`. Figma shows the filter buttons but not the filtered results, so check this with AAR. The `slug` values are suggestions for project page URLs.

## Page behavior shown in Figma

- **Filters:** "All projects" (selected by default), "Residential", "Commercial". Square pills 8px apart. Selected is navy with white text, the others are outlined. Count on the right in mono: "11 PROJECTS". Your notes plan `/portfolio?type=residential` and `?type=commercial` for the "See residential/commercial projects" links on other pages. The count should change with the filter.
- **Grid:** 3 columns desktop (24px gap, 56px between rows). 1 column mobile (40px between cards).
- **Mobile shows 6 cards, then a "Load more projects" button** (secondary, full width) and a "Download the portfolio PDF ↓" link. Desktop shows all 11 and the PDF download card (`reference/pdf-download-component.png`).
- **CTA band:** navy, centered. Eyebrow "ESTIMATE REQUEST" · **Ready to Start Your Project?** · "Tell us more and someone from our team will get back to you shortly." · yellow button "Request an Estimate Today! →" · "OR CALL US TODAY: 917-412-2007".
- **Hero:** paper background (#faf8f3). Eyebrow "PORTFOLIO" with a small yellow square. Title **Our work across New York City, Yonkers and Westchester.** (80/84 desktop, 42/46 mobile). Aside on the right: "Residential and commercial projects, credited to the professionals we built them with."
- **Not designed:** card hover state, and what happens when a filter has no results. Reasonable defaults: slight image zoom (scale 1.03) on hover with the title underlined, and the whole card is one link to the project page.

## Tell Copilot
> Build the Portfolio page from Figma node 324:2591 (desktop) and 324:2768 (mobile), reusing Nav, Footer, Button and the PDF download card. Render the grid from projects.json with images from src/assets/images/projects. Make a ProjectCard component using .project-card__photo and .project-card__index. Add filter pills (.filter-pill with aria-pressed) that read and write ?type=residential|commercial in the URL and update the "N PROJECTS" count. On mobile show 6 cards, then "Load more projects" reveals the rest.
