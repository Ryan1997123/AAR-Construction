/**
 * AAR Construction: Tailwind CSS v3 config (only if your project is on v3).
 * On Tailwind v4, use theme.css instead.
 * Mobile-first: unprefixed sizes are Figma Mobile 390, `md:` sizes are Desktop 1440.
 *   e.g. <h1 className="text-display-m md:text-display font-semibold">
 */
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Archivo"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
      },
      colors: {
        navy: { 900: "#000c41", 700: "#1b3059", 600: "#2a3d66", 500: "#586c92", 400: "#8698bd", 200: "#b4c5e8" },
        yellow: { 500: "#ffcf00" },
        paper: "#faf8f3",
        sand: "#f3f0e8",
        line: { DEFAULT: "#e6e2d8", strong: "#7d796f" },
        "ink-muted": "#5c5850",
      },
      maxWidth: { site: "1200px" },
      borderRadius: { DEFAULT: "0px" },
      boxShadow: { cover: "0 12px 32px rgb(0 13 64 / 0.18)" },
      fontSize: {
        // desktop
        display: ["60px", { lineHeight: "64px", letterSpacing: "-0.03em" }],
        h2: ["44px", { lineHeight: "50px", letterSpacing: "-0.025em" }],
        "h2-sm": ["32px", { lineHeight: "40px", letterSpacing: "-0.025em" }],
        h3: ["26px", { lineHeight: "32px", letterSpacing: "-0.015em" }],
        h4: ["20px", { lineHeight: "26px" }],
        lead: ["24px", { lineHeight: "1.45" }],
        "body-lg": ["20px", { lineHeight: "30px", letterSpacing: "-0.005em" }],
        body: ["17px", { lineHeight: "27px" }],
        ui: ["16px", { lineHeight: "22px" }],
        nav: ["15px", { lineHeight: "20px" }],
        eyebrow: ["12px", { lineHeight: "16px", letterSpacing: "0.08em" }],
        "display-xl": ["80px", { lineHeight: "84px", letterSpacing: "-0.035em" }],
        "h2-md": ["30px", { lineHeight: "1.2", letterSpacing: "-0.025em" }],
        "h3-sm": ["28px", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        card: ["20px", { lineHeight: "26px", letterSpacing: "-0.01em" }],
        // mobile
        "display-m": ["36px", { lineHeight: "40px", letterSpacing: "-0.025em" }],
        "h2-m": ["30px", { lineHeight: "35px", letterSpacing: "-0.02em" }],
        "h2-sm-m": ["26px", { lineHeight: "32px", letterSpacing: "-0.025em" }],
        "h3-m": ["22px", { lineHeight: "28px", letterSpacing: "-0.01em" }],
        "h4-m": ["18px", { lineHeight: "24px" }],
        "lead-m": ["19px", { lineHeight: "1.45" }],
        "body-lg-m": ["18px", { lineHeight: "27px", letterSpacing: "-0.005em" }],
        "body-m": ["16px", { lineHeight: "25px" }],
        "display-xl-m": ["42px", { lineHeight: "46px", letterSpacing: "-0.03em" }],
        "h2-md-m": ["24px", { lineHeight: "1.2", letterSpacing: "-0.025em" }],
        "h3-sm-m": ["24px", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        "card-m": ["18px", { lineHeight: "24px", letterSpacing: "-0.005em" }],
      },
    },
  },
  plugins: [],
};
