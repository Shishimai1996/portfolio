import { createTheme } from "@mui/material/styles";

// Keep in sync with --pf-accent-strong / --pf-bg in globals.css.
// MUI needs literal colors here to compute hover/contrast shades.
const ACCENT = "#8c1c3a"; // deep burgundy (= --pf-accent-strong), used for filled buttons
const BACKGROUND = "#0c1322"; // navy

// Shared type scale so EN/JA switch and all sections render at consistent sizes.
const typeScale = {
  h1: { fontSize: "3.5rem", fontWeight: 800, lineHeight: 1.2 },
  h2: { fontSize: "2.5rem", fontWeight: 700, lineHeight: 1.2 },
  h3: { fontSize: "2rem", fontWeight: 700, lineHeight: 1.3 },
  h4: { fontSize: "1.5rem", fontWeight: 600, lineHeight: 1.3 },
  h5: { fontSize: "1.25rem", fontWeight: 600, lineHeight: 1.3 },
  body1: { fontSize: "1rem", fontWeight: 400, lineHeight: 1.6 },
  body2: { fontSize: "0.875rem", fontWeight: 400, lineHeight: 1.6 },
};

// Fonts are loaded with next/font in layout.tsx and exposed as CSS variables.
// Inter first so Latin glyphs stay consistent; Noto Sans JP covers Japanese.
const fontFamily =
  "var(--font-inter), var(--font-noto-jp), system-ui, -apple-system, sans-serif";

const base = {
  palette: {
    mode: "dark" as const,
    primary: { main: ACCENT },
    secondary: { main: ACCENT },
    background: { default: BACKGROUND, paper: BACKGROUND },
    text: {
      primary: "rgba(255, 255, 255, 0.94)",
      secondary: "rgba(255, 255, 255, 0.76)",
    },
    divider: "rgba(255, 255, 255, 0.09)",
  },
  typography: {
    fontFamily,
    ...typeScale,
  },
};

export const themeEn = createTheme(base);

export const themeJa = createTheme({
  ...base,
  typography: {
    ...base.typography,
    // Japanese reads better with slightly looser line height.
    body1: { ...typeScale.body1, lineHeight: 1.8 },
    body2: { ...typeScale.body2, lineHeight: 1.8 },
  },
});
