# Copilot prompt: Armando's photo + Manhattan Chamber logo (Dec 29)

First: unzip this kit and copy its `src` folder over the repo's `src` folder (merge, don't replace). It adds six new image files and overwrites nothing. Then paste the block below into Copilot Chat (Agent mode).

```text
Make two small updates. Change only the four files named below. Don't change copy, spacing, animations or any other page, and don't edit anything in the aar-* or AAR-* asset folders at the repo root.

The images are already in the repo:
- src/assets/images/about-armando-rodriguez.jpg / .webp (800x1040)
- src/assets/images/about-armando-rodriguez-mobile.jpg / .webp (700x800)
- src/assets/logos/manhattan-chamber.png / .webp (464x157, transparent)
If any are missing, stop and tell me. Don't make placeholders.

1. src/pages/AboutPage.tsx: add the founder's photo
- Import the four about-armando-rodriguez files as armandoPhoto, armandoPhotoWebp, armandoPhotoMobile and armandoPhotoMobileWebp, the same way the Alberto and Armando Jr. photos are imported.
- In the founders array, on the FIRST entry only (name "Armando Rodriguez", label "Founder and CEO"), add:
    photo: armandoPhoto,
    photoWebp: armandoPhotoWebp,
    photoMobile: armandoPhotoMobile,
    photoMobileWebp: armandoPhotoMobileWebp,
  Keep centered: true, the alt text and the bio as they are.
- Do not touch "Armando Rodriguez Jr." He is a different person and keeps his about-armando-rodriguez-jr photos.
- PersonRow.tsx needs no changes. It shows the photo instead of "[Photo: Armando Rodriguez]" once photo is set.

2. Footer: add the Manhattan Chamber of Commerce as the fifth membership logo
- src/config/site.ts: add this as the LAST item in SITE.memberships:
    { name: "Manhattan Chamber of Commerce", logo: "manhattan-chamber", href: "https://www.manhattancc.org" },
- src/components/Footer.tsx: import manhattan-chamber.webp as manhattanChamberLogo and manhattan-chamber.png as manhattanChamberFallback, then add to membershipLogos:
    "manhattan-chamber": { src: manhattanChamberFallback, webp: manhattanChamberLogo },
  The existing map renders it. Don't change the JSX.
- src/index.css: directly after the .membership-logos a rule, add:
    .membership-logos a:last-child:nth-child(odd) { grid-column: 1 / -1; }
  This makes the fifth tile span both columns, matching Figma. The first four tiles stay as they are.

Check when done:
- npm run build passes.
- /about at 1440, 1024, 768 and 390: the first founder shows the man in the navy T-shirt, no "[Photo: ...]" text is left, and Alberto and Armando Jr. are unchanged.
- Footer at the same widths: AIA, SARA, Eastchester-Tuckahoe and EPA in a 2x2 grid, with Manhattan Chamber full width below. Logo not stretched, no sideways scroll, link opens in a new tab.
- List the files you changed. Don't commit or deploy.
```

After you've checked it: commit and push, then run `npm run deploy`. Pushing alone doesn't update the live site.
