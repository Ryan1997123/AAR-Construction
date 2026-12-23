# Copilot prompt: project detail pages

Paste this into Copilot Chat in Agent mode, with the repo open and this folder at the repo root.

---

Build the 11 project detail pages at /portfolio/:slug. ProjectCard already links there, but no route exists, so every card currently falls through to the home page.

Everything you need is in aar-project-detail-assets/. Read its README.md first: it has the layout specs, photo slots and the places where the data intentionally differs from Figma. Match the screenshots in aar-project-detail-assets/reference/, except the navy bottom section in the commercial ones, which is outdated.

1. Copy files
- aar-project-detail-assets/project-details.json to src/data/project-details.json
- aar-project-detail-assets/images/project-details/ to src/assets/images/project-details/
- In src/data/projects.json, change "type" to "commercial" for white-plains-ground-up-modular. Change nothing else there.

2. Create src/pages/ProjectDetailPage.tsx
Find the project by slug in project-details.json. If the slug doesn't exist, redirect to /portfolio. One template serves both categories, in this order:
- Title band: eyebrow "Portfolio / Residential" or "Portfolio / Commercial", h1 title, subtitle. Residential puts the subtitle under the title in uppercase mono. Commercial puts it on the right in regular text.
- Main photo: image 1
- Stats: only when "stats" exists. Some projects have 3 and some have 4, so make the columns share the width evenly.
- Story paragraphs on the left, specs list on the right (use dl/dt/dd)
- Gallery: galleryCaption, then images 2 and 3 side by side, 4 full width, 5, 6 and 7 in a row. One column on mobile, same order.
- Previous / next links using previousSlug and nextSlug, with each project's image 1 as the thumbnail
- Bottom section: white background. Left: heading and "Tell us more and someone from our team will get back to you shortly." Right: yellow "Request an Estimate →" button linking to /contact#estimate, then "Or call us today:" with the phone number from src/config/site.ts. The heading is "Ready to Start Your Project?" for residential and "Planning a Commercial Project?" for commercial. No eyebrow and no yellow dot.

3. Images
- Load them with import.meta.glob the same way ProjectCard.tsx does (eager, query "?url").
- Use <picture> with a WebP srcset of N-sm.webp (smallWidth) and N-lg.webp (width), correct sizes for each slot, and N-lg.jpg as the fallback.
- Use the alt text from the JSON, and alt="" on the previous/next thumbnails. Set width and height. Load image 1 eagerly with fetchPriority="high" and lazy-load the rest.
- Every photo uses object-fit: cover, centered. Don't reorder photos: the numbers are the client's choice.

4. Wire it up in src/App.tsx
- Add the /portfolio/:slug route inside SiteLayout.
- Set the page title and meta description for each project. Two projects share the title "Tuckahoe, New York" and three share "White Plains, New York", so include the subtitle, for example "Tuckahoe, New York: Single Family Home Full Gut Renovation | AAR Construction".
- Scroll to the top when moving from one project to another, without breaking the existing hash scrolling.

5. Fix two existing links
- ResidentialPage.tsx: "View project" goes to /portfolio/bronxville, which doesn't exist. Point it to /portfolio/tuckahoe-single-family-gut-renovation.
- HomePage.tsx: the featured project's "View project" goes to #contact. Point it to the same Tuckahoe page and use a router Link.

Rules
- Reuse SiteHeader, Footer, the existing button, eyebrow and container classes, and the color tokens in src/index.css. Add new styles to src/index.css with a project-detail- prefix, following the breakpoints already used there.
- Don't add dependencies, change other pages, or edit the client's copy.
- Don't show empty or placeholder values. If a field is missing, leave the row out.
- Keep keyboard focus styles and respect prefers-reduced-motion.

When you're done, run npm run build and fix any errors. Then check all 11 URLs at 1440, 768 and 390 px wide, and check that a made-up slug redirects to /portfolio.
