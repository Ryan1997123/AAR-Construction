# Copilot prompts: Armando's Dec 23–24 comments

Paste one block at a time into Copilot Chat (Agent mode). Each block only changes what's listed. Before you start, copy `images/` and `data/` from this zip into the project.

---

## 1. Global (do this first)

```
Make these site-wide changes. Don't change anything else.

1. FOOTER YEAR
- In the shared Footer (desktop and mobile), change "© 2026 AAR Construction Corp." to "© 2027 AAR Construction Corp.". Better: render the year with new Date().getFullYear() so it stays current.

2. CALL TO ACTION MERGED WITH FOOTER (every instance, no exceptions)
Every call-to-action section right above the footer should read as part of the footer: "Ready to Start Your Project?", "Planning a Commercial Project?", "Let's talk about your project.", "Let's Work Together". That includes Home, Professionals, Portfolio, Residential, Residential projects, Commercial, Commercial projects, About, and all 11 project detail pages (their CTA is the horizontal version, with the heading on the left and the button on the right). If there's one shared CTA component, set this once there; otherwise apply it to each.
- Background bg-navy-900 (#000c41), same as the footer, with no border or line between them.
- Heading text-white. Subline and "Or call us today: 917-412-2007" text-navy-200 (#b4c5e8). Keep the yellow button.
- Less space: CTA padding desktop pt-[72px] pb-12 (48px), mobile pt-12 pb-8 (48/32px).
- Reduce the footer's top padding to 56px on desktop and 40px on mobile (was 88/56). Keep the rest of the footer as it is.
- If the CTA component has variant="light" (the beige version from the last update), remove that variant. Portfolio and Residential now use the navy version too.
```

---

## 2. Home

```
On the Home page hero (navy "Excellence in Every Build" block), make ONLY these changes:
- Make the H1 bigger: desktop text-[80px] leading-[84px] (was 60/64), mobile 45px/47px (was 36).
- Reduce the vertical padding: desktop pt-24 pb-[72px] (96/72, was 136/96), mobile pt-10 pb-8 (40/32, was 56/40).
Keep the eyebrow and everything else as it is.
```

---

## 3. Professionals

```
On the Professionals page, reduce the empty space between the firm-logo strip and the "Build with confidence" section: set that section's top padding to 48px on desktop (was 112) and 32px on mobile (was 64). Nothing else changes.
```

---

## 4. Residential

```
On the Residential page, make ONLY these changes:

1. SERVICES (navy "Our Services" block)
- Remove the thin 1px line above the "Our Services" heading.
- On each service item (Kitchens, Bathrooms, Flooring, Interiors, Exteriors, Landscaping), remove the thin grey top border and use a short yellow bar instead, like the "Our Process" steps: a 40x4 bg-yellow-500 bar as the first element, then the "01" number, title and text. Remove the old 20px top padding on the item.

2. CALL TO ACTION
- Switch the CTA back to navy and merge it into the footer, as described in the global prompt (same as every other page).
```

---

## 5. Portfolio

```
On the Portfolio page, switch the "Ready to Start Your Project?" CTA back to navy and merge it with the footer, as described in the global prompt: bg-navy-900, white heading, navy-200 subline and call line, padding desktop 72/48 and mobile 48/32, no line between it and the footer. Nothing else changes.
```

---

## 6. Commercial

```
On the Commercial page, make ONLY these changes:

1. HERO
- Remove the subline "Delivering Excellence at every scale." Keep the eyebrow, the H1 and the "Connect with our team" button.
- Tighten the hero: desktop pt-20 pb-[72px] (80/72), mobile pt-10 pb-10 (40/40).

2. PROJECT CAROUSEL
- Make the photo fill the whole slide edge to edge (object-cover, no beige letterbox background).
- Slide height: desktop 600px (was 700), mobile 260px (was 280).
- The arrow buttons sit on top of the photo: absolutely positioned, vertically centered, 24px in from the left and right edges. Keep the navy square style.

3. INTRO PARAGRAPH
- The paragraph under the carousel ("At the center of our approach…") spans the full container width (1200px). Remove its max-width.

4. WHAT WE BUILD (navy)
- On each build type (Single Family Homes, Multi Family Homes, Apartments and Condos, Retail Spaces, Corporate and Office Spaces, Institutional Facilities), remove the thin grey top border and use a 40x4 bg-yellow-500 bar as the first element (same as the Residential services and the process steps).

5. HOW WE WORK WITH OWNERS AND DEVELOPERS
- Remove the eyebrow (yellow dot + "Owners and developers").
- Crop the photo shorter: desktop 480x520 (was 480x638), mobile 350x360 (was 465), object-cover.
- Section padding: desktop py-24 (96, was 112), mobile py-14 (56, was 64).

6. CALL TO ACTION
- Less empty space, merged with the footer, as described in the global prompt.
```

---

## 7. Project detail pages (all 11)

```
Update the project detail pages. Use data/project-blurbs.json (copied into the project), which has the final "story" paragraphs for all 11 projects keyed by project slug.

1. STORY TEXT (all projects)
- Replace each project's "The project" paragraphs with the "story" array from data/project-blurbs.json, one <p> per item, in order. Use the text exactly as written. If the story text already lives in the projects data file, update it there and delete the old strings.

2. STATS (commercial projects): the unit goes in the value, and the label says what it is
- Riverdale Senior Services: "Center closed" → "0 days" · "Start to finish" → "14 days" · "Rooftop terrace coverage" → "7,000 sqft"
- White Plains modular (168 Dobbs Ferry): "Start to finish" → "<6 months" · "Home size" → "~2,200 sqft" · "Bedrooms" → "4" · "Bathrooms" → "3.5"
- Kinneret Day School: "School closed" → "0 days" · "Start to finish" → "5 weeks" · "Space remodeled" → "10,000 sqft"
- Bronxville office: "Start to finish" → "2 weeks" · "Office renovated" → "1,100 sqft" · "Office closed" → "0 days"
Keep the stat styling (mono label above, big navy value). Values are strings now, so make sure the type allows that.

3. SCARSDALE: swap asset 1 and asset 4
- The hero photo (asset 1, living room) and the full-width gallery photo (asset 4, kitchen) trade places: the kitchen is now the hero and the living room is the wide gallery photo.

4. KINNERET DAY SCHOOL (10-riverdale-kinneret-day-school): new photos
- Use images/projects/10-riverdale-kinneret-day-school/asset-1 … asset-7 (.webp with .jpg fallback) in the 7 photo slots in order: hero = asset-1 (stairwell), two-up = asset-2, asset-3, full-width = asset-4, three-up = asset-5, asset-6, asset-7.
- Gallery label: "Gallery · Stairwell, classrooms, office, playground, hallway, storage".
- The Riverdale Senior Services page's "Next project" thumbnail (Kinneret) uses asset-1 too.

5. RIVERDALE SENIOR SERVICES (09-riverdale-senior-services): two new photos
- Slot 3 (right photo in the two-up row) = images/projects/09-riverdale-senior-services/asset-3 (entrance awning).
- Slot 7 (last photo in the three-up row) = asset-7 (dining room).
- The other RSS photos stay as they are for now.
```

---

## 8. About

```
On the About page, make ONLY these changes:
- Remove the caption under the hero video ("[Video caption TBD · filmed by Armando]").
- Less space between the video and the "About" heading: founders section top padding desktop 64px (was 112), mobile 40px (was 64).
- The CTA ("Let's talk about your project.") merges into the footer as described in the global prompt.
The bios don't change: they already match the final text.
```

---

## 9. Contact

```
On the Contact page, make ONLY these changes:

1. FORM LABELS
- Put "optional" in parentheses everywhere: "COMPANY / FIRM (OPTIONAL)", "TIMELINE (OPTIONAL)", "DRAWINGS / PHOTOS (OPTIONAL)". Keep the muted style on the "(OPTIONAL)" part.
- Rename the "Drawings" field to "Drawings / Photos".
- Upload placeholder: "Attach PDF, DWG, JPG or PNG  +".
- Make the file input accept those types: accept=".pdf,.dwg,.jpg,.jpeg,.png,image/jpeg,image/png,application/pdf". On mobile this lets people pick from their photo library. Allow multiple files.

2. PHOTO
- Replace the "[Tall photo: AAR on site]" placeholder in the navy contact card with images/contact/contact-on-site (.webp + .jpg), object-cover, alt "AAR Construction crew working on a rooftop".

3. MOBILE ORDER
- On mobile only, show the "Send an inquiry" form first and the navy contact details card second (order-1 / order-2, or flex-col-reverse below lg). Desktop stays as it is: card on the left, form on the right.
```

---

## 10. Text fixes checked against the "Website Redesign Text" doc

```
Make these text fixes. Don't change anything else.

1. RESIDENTIAL PROJECTS PAGE (/portfolio/residential) CTA
- Remove the "Estimate request" eyebrow (yellow dot + label).
- Button label: "Request an Estimate" (remove "Today!").

2. COMMERCIAL PROJECTS PAGE (/portfolio/commercial) CTA
- Button label: "Request an Estimate" (was "Connect with our team"), linking to the contact/estimate form like the other CTAs.

3. PROJECT DETAIL FACT TABLE: add a "Year" row
Add a last row labeled "Year" (same mono label + value style as Location/Type/Size) on these project pages:
- White Plains ground-up (205 Warren Ave): 2025
- Tuckahoe multi family (25 Van Duzen): 2025
- Hyde Park (31 Terwilliger Rd): 2024
- White Plains interior (26 Old Rd): 2024
- Riverdale Senior Services: 2025
- White Plains modular (168 Dobbs Ferry Rd): 2022
- Kinneret Day School: 2026
- Bronxville office (141 Parkway Rd): 2026
Bronx, Scarsdale and Tuckahoe (29 Armourvilla) have no year yet. Make "year" an optional field in the projects data and only render the row when it's set.
```

---

## 11. Thank you

```
On the Thank-you page, in the "What happens next" section:
- Remove the 1px line above the "Next steps" eyebrow.
- Less space: section top padding desktop 64px (was 112), mobile 40px (was 64). Gap between the heading and the steps 40px on desktop (was 56) and 28px on mobile (was 32).
Nothing else changes.
```
