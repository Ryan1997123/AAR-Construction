# AAR Construction: Residential page assets + styles

From Figma **XD-AAR Construction Corp → "Alt Layout look 1 FINAL (Dec 16)"**
- Residential / Desktop 1440 (alt): node `324:2897`
- Residential / Mobile 390 (alt): node `324:3097`

## New in this kit

- `images/res-*`: 6 photos plus a floor plan (JPG/PNG + WebP)
- `styles/theme.css`: **replace** your current one. It adds `.section-label`, `.section-head`, `.service-item`, `.process-step` and `.photo-tag`. The first two fit almost every page, so you can use them on the pages you've already built.

Logos and icons are the same files as before.

## Images

| File | Where | Shown at |
|---|---|---|
| `res-project-01-living-room-1600` / `-800` | Our homes → project 01 photo | 784×523 desktop, 350×233 mobile |
| `res-project-02-before` | Project 02, "Before" | 376×501 desktop, 162×216 mobile |
| `res-project-02-floor-plan.png` | Project 02, floor plan (white box, 1px #e6e2d8 border) | 414×501 desktop, 179×216 mobile |
| `res-project-02-after` | Project 02, "After" (finished bath) | 376×501 desktop, 350×467 mobile |
| `res-coops-condos` / `-mobile` | Co-ops and condos photo | 600×460 desktop, 350×260 mobile |
| `res-process-tuckahoe` / `-mobile` | Our Process photo (white tag "TUCKAHOE, NEW YORK") | 600×690 desktop, 350×300 mobile |

The co-ops and process photos are framed differently on mobile, so each has its own `-mobile` crop. Use `<picture>` with a `(max-width: 767px)` source.

**Low resolution:**
- `res-process-tuckahoe` is only 694×798. The source in Figma is 1200 px wide and the crop takes about half of it, so it's a bit soft at 600×690.
- The floor plan is 582×704.

Swap in the originals from Drive if you have them.

## Things to fix or confirm (found in Figma)

1. **The Services heading in Figma is a typo:** it literally says "x`". The section is named "What we do", so the prompt uses **"What We Do"**. Confirm the wording.
2. **Project 01 caption may not match the photo.** The card says "Bronxville, New York · Single Family Full Gut Renovation", but the Figma layer is named "Residential asset 1 (Tuckahoe living room)". Check which project this photo is from.
3. Project 01 has a "View project →" link. Project 02's is hidden in Figma.
4. A hidden "Full-width photo" band exists in Figma. Leave it out.
5. The footer's "Request a bid" link is turned off on this page (residential visitors get estimates, not bids).

## Page copy

- **Hero** (paper background, 1px bottom border): label "RESIDENTIAL" · **Exceptional Homes Built for Everyday Living** · "Tailored residential construction driven by precision and lasting quality." · yellow button "Request an Estimate →"
- **Our homes**
  - 01 · **Bronxville, New York** · SINGLE FAMILY FULL GUT RENOVATION · "View project →". Story box: "At AAR Construction, we believe a home is more than just a place to live. It's where families grow, memories are made, and life's most meaningful moments take place. Every home has its own story, and we take pride in helping homeowners create spaces that reflect their personalities, lifestyles, and aspirations. As a family-owned company, we value building genuine relationships with our clients through detailed communication, transparency, and mutual trust."
  - Heading: **Craftsmanship: Every Step of the Way**
  - 02 · **Hyde Park, New York** · SINGLE FAMILY FULL GUT RENOVATION (Before / Floor plan / After)
  - Button (outline): "See all residential projects →"
- **What We Do** (navy, label "SERVICES"):
  - 01 Kitchens: Complete Remodeling, Cabinets and Countertops, Backsplash Installs, Kitchen Islands and Appliances
  - 02 Bathrooms: Complete Remodeling, Walk-in Showers and Bathtubs, Wall and Floor Tiling, Vanities and Bathroom Fixtures
  - 03 Flooring: Hardwood Installation and Finishing, Engineered Flooring, Vinyl Flooring, Tile Installation, Subfloor Repairs
  - 04 Interiors: Paint and Plaster, Skim Coat, Doors, Interior Framing, Drywall, Trim and Molding, Custom Millwork, Staircase Renovations
  - 05 Exteriors: Decks, Siding, Roofing, Windows and Doors, Exterior Painting, Stucco, Porches, Gutters
  - 06 Landscaping: Driveways, Paving, Masonry Repairs, Patios, Walkways, Retaining Walls, Fencing, Outdoor Kitchens, Concrete Work
- **Co-ops and condos:** label "CO-OPS AND CONDOS" · **Co-ops and condos, handled** · "Board approvals, alteration agreements and building rules are part of the plan from day one." · "Talk to us about your vision →"
- **Our Process** (label "PROCESS"):
  - Step 01 **Request an Estimate**: Tell us about your project, vision, and what your dream result looks like.
  - Step 02 **Consultation and Site Walkthrough**: Meet with one of our team members to discuss existing conditions, determine scope of work, and timeline requirements.
  - Step 03 **Construction and Project Execution**: As your vision comes to life you will receive transparent communication and relay any necessary change orders.
  - Step 04 **Final Walkthrough**: Enjoy your newly completed space and ensure every detail meets your expectations.
- **CTA:** same as Portfolio ("Ready to Start Your Project?" · "Request an Estimate Today! →").

Section padding and sizes are in `styles/tokens.json`.
