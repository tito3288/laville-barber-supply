export const theme = {
  colors: {
    primary: "#0a4a73",
    accent: "#bb4027",
    cream: "#e8e4d2",
    background: "#071827",
    surface: "#101f2d",
    foreground: "#f8fafc",
    secondary: "#b7c3cf",
    muted: "#8795a5",
    subtle: "#172b3b",
    border: "#2a3d4f",
  },
  fonts: {
    heading: "'Barlow Condensed', sans-serif",
    body: "'Inter', sans-serif",
  },
  radius: {
    sm: "1rem",
    md: "1.5rem",
    lg: "2rem",
  },
} as const;

export type Theme = typeof theme;
