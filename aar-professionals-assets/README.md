# AAR Construction: Professionals page assets + styles

From Figma **XD-AAR Construction Corp → "Alt Layout look 1 FINAL (Dec 16)"**
- Professionals / Desktop 1440 (alt): node `324:2291`
- Professionals / Mobile 390 (alt): node `324:2456`
- Alt/PDF download component: node `421:1959` (its section is hidden on this page in Figma)

## If you already added the Home kit

Only these are new. Everything else (logos, social/nav icons) is the same as the Home kit.
- `images/pro-how-we-work.{jpg,webp}`
- `images/pro-higher-standard.{jpg,webp}`
- `images/pdf-portfolio-cover-placeholder.{png,webp}`
- `icons/file-download.svg`
- `styles/theme.css`: **replace** the Home version with this one. It has the same tokens plus the Professionals type sizes and the cover shadow.

## Asset map

| File | Used in (Figma) | Shown at |
|---|---|---|
| `images/pro-how-we-work.jpg/.webp` (822×630) | "Build with confidence" → A · How we work → Photo | 600×460 desktop, 350×260 mobile (object-fit: cover) |
| `images/pro-higher-standard.jpg/.webp` (734×562) | "Build with confidence" → B · Quality → Photo | same |
| `images/pdf-portfolio-cover-placeholder.png/.webp` (1264×928) | C · Portfolio → "PDF portfolio cover (placeholder)" | 600×464 desktop |
| `logos/aar-logo-color.png` | Nav | 104×44 / 85×36 |
| `logos/aar-logo-white.*` | Footer logo tile, and the logo on the PDF cover | 164×77 footer, 240×112 cover |
| `logos/aia-member.*`, `logos/sara.*` | Footer badges | 84×29 |
| `icons/file-download.svg` | PDF download card icon (yellow on navy tile) | 32×32 in a 72 tile (56 mobile) |
| `icons/arrow-up-right.svg` | Button and link arrows | 14×14 |
| `icons/chevron-down.svg`, `menu.svg`, social icons | Nav and footer | as in Home |

Icons use `currentColor`. For the yellow download icon, put it inside `text-yellow-500`.

## Notes on the photos

- Both section photos are **crops from contact-sheet images** (several photos laid out in a grid) in Figma. I cut out the framed area at full resolution, so they're only about 820 and 730 px wide. That's 1.2–1.4× the desktop display size, which is fine but not retina-sharp. When you have the original photos from Drive, swap them in at about 1200–1600 px wide.
- The **PDF cover is a placeholder**. You can use the PNG, or build it in code, which stays sharp and is easy to update. To build it: a navy (`bg-navy-900`) box at 600×464, the white logo centered at 240 px wide, the mono caption "SELECTED PROJECTS · PORTFOLIO 2026" in `text-navy-200`, and `shadow-cover`.

## Placeholders still in the design (content needed from AAR)

- **Firm logos strip:** 6 empty "[Firm logo]" slots (186×72 each, 16px gap).
- **Firm cards:** 1 real card. D.C. Ranieri Insurance Agency: "Very responsive and listens to your concerns. Work is excellent." Paul Ranieri · Google review, 5 stars. The other 2 cards are "[Firm name] / [Google review] / [Name]".
- **"Read what professionals say on Google"** link: needs AAR's Google reviews URL.
- **Portfolio PDF download** section is hidden in the Figma page. The component is ready if you want it (see `reference/pdf-download-component.png`).

## Page copy (desktop)

- Hero: eyebrow "PROFESSIONALS" · **A Shared Vision for Excellence** · "A trusted construction partner for architects, engineers, property managers, and real estate professionals. We intentionally build with technical expertise, thoughtful execution, and a collaborative approach in mind." · link "Download the PDF portfolio ↓"
- Section eyebrow "WHY PROFESSIONALS CHOOSE AAR" · **Build with confidence**
  - A · How we work: **How we Work With Professionals**, link "Request an Estimate →"
  - B · Quality: **A Higher Standard of Construction**, link "View the portfolio →"
  - C · Portfolio: **Explore the Spaces We've Built**, link "Download the PDF portfolio ↓"
- Testimonials: **Professionals Who Build With AAR**
- CTA (navy): eyebrow "GET IN TOUCH" · **Let's Work Together** · "Reach out to our team regarding your next project." · yellow button "Request an Estimate →"
- **Have a question before you send drawings?** · "Call or email AAR directly. Contact details are on the Contact page." · "Contact AAR →"

## New type sizes on this page

| Token | Desktop | Mobile | Used for |
|---|---|---|---|
| `text-display-xl` | 80/84, −3.5% | 42/46 | Hero title |
| `text-display` | 60/64 | 36/40 | "Let's Work Together" |
| `text-h2-md` | 30, 1.2 | 24 | "Have a question…" |
| `text-h3-sm` | 28, 1.2 | 24 | PDF download title |
| `text-card` | 20/26 | 18/24 | Firm card name |

Section padding and gaps for desktop and mobile are in `styles/tokens.json`.

## Tell Copilot
> Build the Professionals page from Figma node 324:2291 (desktop) and 324:2456 (mobile), reusing the Nav, Footer and Button components from Home. Use the images in src/assets/images (pro-how-we-work, pro-higher-standard) and the token classes in src/index.css (text-display-xl, text-card, shadow-cover, .eyebrow, .btn-primary). Keep the firm logo and testimonial placeholders as clearly marked TODOs.
