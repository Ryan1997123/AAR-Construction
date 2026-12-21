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
        navy: {
          900: "#000c41",
          700: "#1b3059",
          600: "#2a3d66",
          500: "#586c92",
          400: "#8698bd",
          200: "#b4c5e8",
        },
        yellow: { 500: "#ffcf00" },
        paper: "#faf8f3",
        sand: "#f3f0e8",
        line: { DEFAULT: "#e6e2d8", strong: "#7d796f" },
        "ink-muted": "#5c5850",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
      },
      maxWidth: { site: "1200px" },
      borderRadius: {
        DEFAULT: "0px",
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontSize: {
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
        "display-m": ["36px", { lineHeight: "40px", letterSpacing: "-0.025em" }],
        "h2-m": ["30px", { lineHeight: "35px", letterSpacing: "-0.02em" }],
        "h2-sm-m": ["26px", { lineHeight: "32px", letterSpacing: "-0.025em" }],
        "h3-m": ["22px", { lineHeight: "28px", letterSpacing: "-0.01em" }],
        "h4-m": ["18px", { lineHeight: "24px" }],
        "lead-m": ["19px", { lineHeight: "1.45" }],
        "body-lg-m": ["18px", { lineHeight: "27px", letterSpacing: "-0.005em" }],
        "body-m": ["16px", { lineHeight: "25px" }],
      },
    },
  },
  plugins: [],
};
