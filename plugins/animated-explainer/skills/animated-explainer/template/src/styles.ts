export type Style = {
  bg: string; fg: string; muted: string; accent: string; card: string;
  font: string; radius: number; accent2?: string;
};

export const STYLES: Record<string, Style> = {
  "dr-teal": {
    bg: "#F3FAF8", fg: "#0F2A28", muted: "#4B635F", accent: "#0F766E", accent2: "#C2410C", card: "#FFFFFF",
    font: "'Plus Jakarta Sans', -apple-system, Arial, sans-serif", radius: 24,
  },
  "clean-light": {
    bg: "#F4F4F2", fg: "#141413", muted: "#6B6B66", accent: "#D97757", card: "#FFFFFF",
    font: "-apple-system, 'Helvetica Neue', Inter, Arial, sans-serif", radius: 28,
  },
  "dark-keynote": {
    bg: "#0B0B10", fg: "#F5F5F7", muted: "#9A9AA8", accent: "#8B7CFF", card: "#1A1A24",
    font: "-apple-system, 'Helvetica Neue', Inter, Arial, sans-serif", radius: 24,
  },
  paper: {
    bg: "#F3ECDD", fg: "#3A2E22", muted: "#7A6A55", accent: "#5E7D4E", card: "#FBF7EE",
    font: "Georgia, 'Times New Roman', serif", radius: 8,
  },
  "bold-pop": {
    bg: "#FFE14D", fg: "#111111", muted: "#3D3D3D", accent: "#FF2E88", card: "#FFFFFF",
    font: "'Arial Black', 'Helvetica Neue', Arial, sans-serif", radius: 0,
  },
};

export const resolveStyle = (s: string | Style): Style =>
  typeof s === "string" ? STYLES[s] ?? STYLES["clean-light"] : { ...STYLES["clean-light"], ...s };
