Add the AAR favicon set.

1. Copy everything in this zip's public/ folder into the project's public/ folder (root of public/, not a subfolder):
   favicon.ico, favicon-16x16.png, favicon-32x32.png, apple-touch-icon.png,
   android-chrome-192x192.png, android-chrome-512x512.png, site.webmanifest
2. In index.html <head>, remove any existing favicon <link> (including the default /vite.svg) and add:
   <link rel="icon" href="/favicon.ico" sizes="48x48">
   <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
   <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
   <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
   <link rel="manifest" href="/site.webmanifest">
   <meta name="theme-color" content="#000A40">
3. Delete public/vite.svg if nothing else uses it.
4. Change nothing else.
