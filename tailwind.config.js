import defaultTheme from "tailwindcss/defaultTheme";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  // `dark:` utilities follow the site's chosen theme (<html data-theme>), never
  // the operating system's colour scheme (see src/lib/themePreference.js).
  darkMode: ["selector", '[data-theme="dark"]'],
  theme: {
    extend: {
      // One self-hosted family for the whole site (see src/styles/typography.css).
      // "Geist Fallback" is local Arial scaled to Geist's metrics (see typography.css),
      // so the font swap reflows text very little.
      fontFamily: {
        sans: ["Geist", "Geist Fallback", ...defaultTheme.fontFamily.sans],
      },
      colors: {
        ink: "#0A0A0A",
        surface: "#111114",
        primary: "#0D47A1",
        primaryAccent: "#1976D2",
        textMain: "#F9FAFB",
        textSub: "#CBD5E1",
        success: "#22C55E",
      },
      boxShadow: {
        card: "0 6px 24px -6px rgba(0,0,0,.35)",
        soft: "0 3px 12px -2px rgba(0,0,0,.25)",
      },
      borderRadius: { xl2: "1rem" },
    },
  },
  plugins: [],
};
