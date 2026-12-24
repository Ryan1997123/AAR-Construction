# AAR Construction

A responsive React + TypeScript website built with Vite, Tailwind CSS, and
shadcn/ui-style components. The Figma reference, tokens, fonts, and optimized
images/icons are in `aar-home-assets/`; production copies live in `src/assets/`.
Home page copy and contact details are managed in [`src/data/site.json`](./src/data/site.json).
The Professionals page is available at `/professionals`; its content is in
[`src/data/professionals.json`](./src/data/professionals.json), with Figma source
assets in `aar-professionals-assets/`.
The Portfolio page is available at `/portfolio`; its project data is in
[`src/data/projects.json`](./src/data/projects.json), with Figma source assets in
`aar-portfolio-assets/`.
The Residential page is available at `/residential`; its copy and source image
references are in `aar-residential-assets/README.md`, with production images in
`src/assets/images/`.
The Commercial page is available at `/commercial`; its copy and design tokens
are in `aar-commercial-assets/README.md`, with production images in
`src/assets/images/`.
The About page is available at `/about`; its copy and design references are in
`aar-about-assets/README.md`, with production images and icons in `src/assets/`.

## Run locally

```bash
npm install
npm run dev
```

Vite prints the local URL when the development server starts. To create and
preview a production build:

```bash
npm run build
npm run preview
```

The shared motion components use the tokens in `src/lib/motion.ts`. Lenis
provides desktop smooth scrolling; touch devices and users who prefer reduced
motion retain native scrolling and see the final content without animation.

Edit `src/data/site.json` to update the content. The page component is in
`src/pages/HomePage.tsx`; reusable header, footer, and button components live in
`src/components/`. The Tailwind brand colors are defined in
`tailwind.config.js`, and the Figma-matched responsive styling is in `src/index.css`.
The Professionals page keeps firm-logo and testimonial placeholders marked as
TODOs. Its PDF portfolio links currently open an email request because no PDF
was included in the asset bundle. The Portfolio page's PDF download links point
to `/portfolio.pdf` as a placeholder; add the PDF at `public/portfolio.pdf` when
it is available.