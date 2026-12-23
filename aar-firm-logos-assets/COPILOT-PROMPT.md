Three changes to the Professionals page, using the Motion+ library from motion.dev:
A. Add a "Firms We've Built With" section under the hero: an infinite logo scroller that moves by itself.
B. Move the "Professionals Who Build With AAR" section down so it sits directly above "Let's Work Together".
C. Turn its six Google review cards into a one-line carousel that people scroll themselves. It must not move by itself.

This replaces any earlier review slider. If src/components/ReviewCarousel.tsx or .review-carousel CSS already exists, delete the old version completely. Don't change any other page or carousel.

1. Logos
The eight files are in src/assets/firms/. If they're missing, stop and tell me. Don't redraw, recolor or replace them.

2. Motion+
If "motion-plus" is already in package.json and node_modules, skip this step. Otherwise my token is in the MOTION_TOKEN environment variable. This repo is public, so never print the token or write it to a file.
- .npmrc in the project root, exactly as written:
  @motionplus:registry=https://api.motion.dev/npm/
  //api.motion.dev/npm/:_authToken=${MOTION_TOKEN}
- package.json dependencies: "motion-plus": "npm:@motionplus/core@^2.12.0"
- Run npm install. If the token is missing or you get a 401, stop and tell me.

3. Create src/data/firms.ts:

```ts
import arcnoma from "@/assets/firms/arcnoma.webp";
import compass from "@/assets/firms/carine-cate-compass.webp";
import ranieri from "@/assets/firms/dc-ranieri.webp";
import kinneret from "@/assets/firms/kinneret-day-school.webp";
import linkNy from "@/assets/firms/link-ny-realty.webp";
import oams from "@/assets/firms/oams.webp";
import riverdale from "@/assets/firms/riverdale-senior-services.webp";
import titus from "@/assets/firms/titus-school.webp";

export const firms = [
  { name: "Arcnoma x Architecture Nomad PLLC", logo: arcnoma },
  { name: "D.C. Ranieri Insurance Agency", logo: ranieri },
  { name: "The Carine & Cate Team at Compass", logo: compass },
  { name: "Riverdale Senior Services", logo: riverdale },
  { name: "OAMS Architectural Design, P.L.L.C.", logo: oams },
  { name: "Kinneret Day School", logo: kinneret },
  { name: "Link NY Realty", logo: linkNy },
  { name: "The Titus School", logo: titus },
];
```

4. Create src/components/FirmLogos.tsx:

```tsx
import { useState } from "react";
import { Ticker } from "motion-plus/react";
import { firms } from "@/data/firms";

const SPEED = 40;

const logos = firms.map((firm) => (
  <div className="firm-logo" key={firm.name}>
    <img src={firm.logo} alt={firm.name} draggable={false} />
  </div>
));

export function FirmLogos() {
  const [paused, setPaused] = useState(false);
  const [reducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  return (
    <section className="firms" id="firms" aria-labelledby="firms-title">
      <div className="site-container">
        <div className="firms-heading">
          <h2 className="eyebrow" id="firms-title"><span className="eyebrow-mark" />Firms We&rsquo;ve Built With</h2>
          {!reducedMotion && (
            <button type="button" aria-label={paused ? "Play logo scroller" : "Pause logo scroller"} onClick={() => setPaused(!paused)}>
              <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
                {paused ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M4 3h3v10H4zM9 3h3v10H9z" />}
              </svg>
            </button>
          )}
        </div>
        {reducedMotion
          ? <div className="firms-static">{logos}</div>
          : <Ticker className="firms-ticker" items={logos} gap={0} velocity={paused ? 0 : SPEED} hoverFactor={0} />}
      </div>
    </section>
  );
}
```

5. Create src/components/ReviewCarousel.tsx:

```tsx
import { Children, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Carousel, useCarousel } from "motion-plus/react";

function Controls() {
  const { currentPage, totalPages, nextPage, prevPage } = useCarousel();

  return (
    <div className="review-carousel__controls">
      <p className="eyebrow review-carousel__counter" aria-live="polite">
        {String(currentPage + 1).padStart(2, "0")} / {String(totalPages).padStart(2, "0")}
      </p>
      <div className="review-carousel__buttons">
        <button type="button" aria-label="Previous reviews" onClick={() => prevPage()}><span aria-hidden="true">←</span></button>
        <button type="button" aria-label="Next reviews" onClick={() => nextPage()}><span aria-hidden="true">→</span></button>
      </div>
    </div>
  );
}

export function ReviewCarousel({ children }: { children: ReactNode }) {
  const [controlsSlot, setControlsSlot] = useState<HTMLDivElement | null>(null);
  const [reducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const items = Children.toArray(children).map((card, index) => (
    <div className="review-carousel__item" key={index}>{card}</div>
  ));

  return (
    <div className="review-carousel">
      <Carousel
        aria-label="Google reviews from professionals"
        items={items}
        gap={24}
        overflow
        transition={reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 200, damping: 40 }}
      >
        {controlsSlot && createPortal(<Controls />, controlsSlot)}
      </Carousel>
      <div ref={setControlsSlot} />
    </div>
  );
}
```

6. In src/pages/ProfessionalsPage.tsx:
- Import FirmLogos and ReviewCarousel from "@/components/...".
- Put <FirmLogos /> right after the professionals-hero section.
- Move the whole professional-testimonials section to directly before the professionals-cta section.
- Remove id="firms" from the professional-testimonials section, because the new section uses it.
- In that section, replace the <ul className="testimonial-grid"> or existing carousel wrapper with <ReviewCarousel>. Remove the <li> around each card and put key={testimonial.firm} on GoogleReviewCard. Keep all other props, including the live photo.
- Keep the heading and the "Read what professionals say on Google" link.

7. Remove any older .review-carousel CSS, then add this at the end of src/index.css:

```css
/* Professionals: firm logo scroller */
.firms { padding: 56px 0 64px; background: hsl(var(--background)); }
.firms-heading { display: flex; min-height: 44px; align-items: center; justify-content: space-between; margin-bottom: 12px; }
.firms-heading h2 { margin: 0; color: var(--ink-muted); }
.firms-heading button { display: grid; width: 44px; height: 44px; margin-right: -14px; place-items: center; border: 0; padding: 0; color: var(--navy-900); background: transparent; cursor: pointer; }
.firms-heading button:focus-visible { outline: 2px solid var(--navy-900); outline-offset: -4px; }
.firms-ticker { border: 1px solid var(--line); }
.firms-static { display: flex; flex-wrap: wrap; border: 1px solid var(--line); }
.firm-logo { display: grid; width: 220px; height: 120px; place-items: center; border-right: 1px solid var(--line); padding: 16px 24px; background: #fff; }
.firm-logo img { display: block; width: auto; max-width: 100%; height: auto; max-height: 88px; }

/* Professionals: Google reviews on one line */
.professional-testimonials { overflow-x: clip; }
.review-carousel { margin-top: 56px; }
.review-carousel ul { align-items: stretch !important; }
.review-carousel .ticker-item { display: grid; height: auto !important; }
.review-carousel__item { width: min(384px, calc(100vw - 88px)); }
.review-carousel__controls { display: flex; align-items: center; justify-content: space-between; margin-top: 24px; }
.review-carousel__counter { margin: 0; color: var(--navy-900); font-size: 12px; line-height: 16px; }
.review-carousel__buttons { display: flex; gap: 8px; }
.review-carousel__buttons button { display: grid; width: 48px; height: 48px; place-items: center; border: 0; padding: 0; color: #fff; background: var(--navy-900); cursor: pointer; font-size: 20px; line-height: 1; }
.review-carousel__buttons button:hover { background: var(--navy-700); }
.review-carousel__buttons button:focus-visible { outline: 2px solid var(--navy-900); outline-offset: 3px; }

@media (max-width: 767px) {
  .firms { padding: 40px 0; }
  .firm-logo { width: 176px; height: 100px; padding: 14px 18px; }
  .firm-logo img { max-height: 72px; }
  .firms-static .firm-logo { width: 50%; }
  .review-carousel { margin-top: 32px; }
  .review-carousel .google-review-card { padding: 24px; }
}
```

8. Run npm run build, then check /professionals at 1440px, 768px and 390px:
- Section order: hero, Firms We've Built With, Build with confidence, Professionals Who Build With AAR, Let's Work Together.
- Logos scroll left without gaps or jumps, stop on hover, and the pause/play button works.
- Reviews sit on one line at equal heights, move only by swipe, trackpad or arrows, and loop.
- No sideways page scrolling.
- With reduced motion on, the logos are a still grid with no pause button.
- Search the changed files, including package-lock.json, to confirm my token isn't in them.
