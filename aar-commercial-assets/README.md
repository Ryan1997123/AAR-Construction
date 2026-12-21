# AAR Construction: Commercial page assets + styles

From Figma **XD-AAR Construction Corp → "Alt Layout look 1 FINAL (Dec 16)"**
- Commercial / Desktop 1440 (alt): node `324:3819`
- Commercial / Mobile 390 (alt): node `324:3983`

## New in this kit

- `images/com-*`: 13 photos for the project carousel and the owners/developers section
- `styles/theme.css`: **replace** your current one. It adds `.carousel-arrow`, `.text-body-sm` and `.text-intro`. Everything from the earlier pages is still in it.

## Project carousel (4 slides)

Only slide 1 is visible in Figma. Slides 2–4 are built but hidden, and each slide has its own photo layout:

| Slide | Photos (desktop) | Mobile | Caption |
|---|---|---|---|
| 1 | `com-01-white-plains-investment`: one photo, **shown whole** (`object-contain`) on a sand (#f3f0e8) box 1200×700, with the arrows on top | 350×280 box | **White Plains, New York** · SINGLE FAMILY HOME INVESTMENT PROPERTY |
| 2 | 3 across, 389×260 each: `com-02-riverdale-senior-a`, `-b`, `-c` | `a` full width 350×233, then `b` + `c` side by side 171×114 | **Riverdale, New York** · SENIOR SERVICE CENTER PATIO ROOF |
| 3 | 3 across, 389×480 each: `com-03-riverdale-school-a`, `-b`, `-c` | `a-mobile` 350×260, then `b-mobile` + `c-mobile` 171×140 | **Riverdale, New York** · ELEMENTARY SCHOOL GENERAL REMODELING |
| 4 | one wide photo 1200×400: `com-04-bronxville-office` | `com-04-bronxville-office-mobile` 350×233 | **Bronxville, New York** · OFFICE WORKSPACE |

- Counter on the right of the caption: "01 / 04" (mono 12/22).
- Arrows: `.carousel-arrow` buttons sitting on the photo, vertically centered, 24px in from each side (12px on mobile). They're only drawn on slide 1, but they should be on every slide.
- No numbered yellow boxes on this page (hidden in Figma). No "View project" links either (hidden).
- **The slides are different heights** (774 / 334 / 532 / 452 on desktop). Either let the height change between slides, or fix the photo area at 700px and center each layout inside it. The prompt uses a fixed 700px area so the page doesn't jump.

## Other images

| File | Where | Shown at |
|---|---|---|
| `com-owners-developers` | "How we work with owners and developers" photo (truck on site) | 480×638 desktop, 350×465 mobile |

## Things to confirm (found in Figma)

1. **The footer's "Request a bid" link is turned off on Commercial,** same as Residential. Your Nov 20 plan said bids are for professional and commercial work, so this is probably a mistake. The prompt keeps the bid link on. Tell Copilot to remove it if AAR says so.
2. **Both buttons say "Request an Estimate" / "Connect with our team".** The Nov 20 plan had "Request a bid" for everything except Residential. I followed the Figma wording, so check with AAR.
3. The "How we work" section has a hidden "Request an Estimate →" link. Left out.
4. Some Figma layer names are stale (slide 1's meta layer is named "Senior center · Roof terrace" but says "Single Family Home Investment Property"). Use the visible text, which is what's in this README.

## Page copy

- **Hero** (navy): label "COMMERCIAL" · **Building Purposeful Spaces for Ambitious Projects** · "Delivering Excellence at every scale." · yellow button "Connect with our team →"
- **Intro paragraph** (under the carousel): "At the center of our approach, we focus on delivering high-quality construction solutions to meet the specific needs and long-term objectives of each client. From investment properties to large institutional facilities, our capabilities extend a wide range of sectors. With a strong architectural background and over a decade of construction experience, we understand the complexities of commercial construction. We emphasize strategic planning, efficient resource allocation, clear communication, and rigorous quality control to meet established project timelines and client requirements. Our objective is to deliver functional, adaptable, and enduring commercial spaces that enhance property value, support business growth, and accommodate the evolving demands of the industries we serve." · link "See projects →"
- **What We Build** (navy, label "SERVICES"):
  - 01 Single Family Homes: Brand New Construction, Full Gut Renovations, Home Additions, Interior and Exterior Renovations, Fix and Flips
  - 02 Multi Family Homes: Brand New Construction, Building Renovations, Full Gut Unit Renovations, Common Area Improvements, C.O Upgrades
  - 03 Apartments and Condos: Full Gut Renovations, Kitchen and Bathroom Remodeling, Flooring, Interior Finishes, Fix and Flips
  - 04 Retail Spaces: Retail Build-Outs, Storefront Renovations, Tenant Improvements, Interior Alterations, Interior and Exterior Finishes
  - 05 Corporate and Office Spaces: Office Build-Outs, Workspace Reconfigurations, Reception Areas, Partition Installation, Suspended Ceilings, Interior Renovations
  - 06 Institutional Facilities: Facility Renovations, Educational Spaces, Community Centers, Accessibility Improvements, Interior and Exterior Restorations
- **How we work:** label "OWNERS AND DEVELOPERS" · **How we work with owners and developers** · "Working with us means partnering with a contractor who understands real estate investment first-hand. As developers ourselves, we recognize the unique financial restrictions and incentives behind every project. We prioritize cost efficiency, timely execution, and increasing property value without compromising construction quality."
- **CTA** (navy, centered): label "GET IN TOUCH" · **Planning a Commercial Project?** · "Tell us more and someone from our team will get back to you shortly." · yellow button "Request an Estimate →". No "call us" line on this one.

Section padding and sizes are in `styles/tokens.json`.
