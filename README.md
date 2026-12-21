# AAR Construction

A responsive React landing page built with Vite. Website copy, services, stats,
project details, and contact information are managed in [`src/data/site.json`](./src/data/site.json).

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

Edit `src/data/site.json` to update the content. The page component is in
`src/App.jsx`, with responsive styling in `src/styles.css`.