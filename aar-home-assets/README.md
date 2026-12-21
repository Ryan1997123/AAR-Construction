# AAR Construction: Home page assets + styles

From Figma **XD-AAR Construction Corp → "Alt Layout look 1 FINAL (Dec 16)"**
- Home / Desktop 1440 (alt): node `324:19`
- Home / Mobile 390 (alt): node `324:249`
- Mobile menu (open): node `324:413`

## Where things go in the Vite project

```
src/assets/images/   ← images/*
src/assets/logos/    ← logos/*
src/assets/maps/     ← maps/*
src/assets/icons/    ← icons/*   (or turn them into React components)
src/index.css        ← paste styles/theme.css (Tailwind v4)
```
`images/originals/` holds the full-size camera files (4096px wide, 5–7 MB). Keep them out of the repo. They're only there in case you need to re-crop.
`reference/` has screenshots of the Figma frames, for you or Copilot to compare against. Don't ship these.

## Asset map

| File | Used in (Figma layer) | Shown at |
|---|---|---|
| `logos/aar-logo-color.png` | Nav logo, desktop + mobile + mobile menu | 104×44 desktop, 85×36 mobile |
| `logos/aar-logo-white.png/.webp` | Footer "Logo tile" | 164×77 desktop, 145×68 mobile |
| `logos/aia-member.png/.webp` | Footer "Logo / AIA" | 84×29 |
| `logos/sara.png/.webp` | Footer "Logo / SARA" | 84×29 |
| `images/home-featured-tuckahoe-kitchen-{700,1200,2400}.{jpg,webp}` | Featured project: "Photo · Landing asset 1 (Tuckahoe kitchen)" | 1200×704 desktop, 350×205 mobile (object-fit: cover) |
| `images/home-intro-white-plains-{700,1200}.{jpg,webp}` | Intro: "Photo · Landing asset 2 (White Plains)" | 576×324 desktop, 350×197 mobile (cover) |
| `maps/map-new-york-city.{png,webp,svg}` | Areas of Service carousel, slide 1 | 548×520 desktop, 295×280 mobile |
| `maps/map-westchester.{png,webp,svg}` | Carousel slide 2 | same |
| `maps/map-yonkers.{png,webp,svg}` + `map-yonkers-tract-lines.svg` | Carousel slide 3 (on mobile, the lines SVG sits on top of the fill SVG) | same |
| `icons/arrow-up-right.svg` | Arrow next to button labels and text links | 14×14 |
| `icons/chevron-down.svg` | Nav dropdown (Professionals) | 12×12 |
| `icons/menu.svg` | Mobile nav "Menu" button | 24×24 |
| `icons/instagram.svg`, `facebook.svg`, `linkedin.svg`, `google.svg` | Footer social links | 17–18px |

Icons use `fill="currentColor"` / `stroke="currentColor"`, so they take the text color of whatever they're in (white in the footer, navy in the nav).

Maps: the desktop design uses the PNGs and the mobile design uses the SVGs. Using the WebP for both is fine. The NYC and Westchester SVGs are large (850 KB / 380 KB), so use them only if you need crisp zoom.

The **Areas carousel** has 3 slides. The Westchester and Yonkers slides are hidden in the Figma Home frame. Their copy comes from the "Alt/Area map slide" component:
1. **New York City**: "Defined by its iconic skyline, historic brownstones, and diverse architectural styles, New York City is the global center of architecture and construction."
2. **Westchester**: "Known for its historic estates, Tudor-style homes, and suburban communities, Westchester County serves as the closest getaway for the everyday New Yorker."
3. **Yonkers**: "Where urban landscape and suburban life meet. Waterfront redevelopment and mixed-use construction continue to reshape Yonkers' industrial heritage and diverse r…" (cut off in Figma; get the full sentence from the component).
Counter text: `01 / 03 · NYC · Westchester · Yonkers`.

## Styles

- `styles/theme.css`: Tailwind v4 `@theme` tokens (colors, fonts, type scale that switches mobile → desktop at 768px), shadcn/ui variable mapping, and `.container-site`, `.eyebrow`, `.btn-*` helpers.
- `styles/tailwind.config.js`: the same tokens for Tailwind v3.
- `styles/tokens.json`: everything in plain values, including section padding and gaps for desktop and mobile. Give this to Copilot as reference.

Key facts:
- **Navy in the final design is `#000c41`**. The early build plan said `#1A2A4F`, but the Figma file and its variables use `#000c41`.
- Yellow `#ffcf00` is for key actions only (primary button, small accents, "Contact" eyebrow in the footer).
- Fonts: **Archivo** (400/500/600) for everything, **IBM Plex Mono** Medium for small uppercase labels. Both are free on Google Fonts (`npm i @fontsource/archivo @fontsource/ibm-plex-mono`).
- Square corners everywhere, no shadows.
- Content width 1200px. Side padding is 120px at 1440 and 20px on mobile.

## Tell Copilot
> Use the assets in src/assets and the tokens in src/index.css (see tokens.json for spacing). Build the Home page from Figma node 324:19 (desktop) and 324:249 (mobile). Use the token classes (bg-navy-900, text-yellow-500, text-display, .eyebrow, .btn-primary) instead of hard-coded hex values.
