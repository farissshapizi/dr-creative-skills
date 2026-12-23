// Simple tooth glyph, drawn in SVG so it scales cleanly.
export const Tooth: React.FC<{ size?: number; color: string; fill?: string }> = ({ size = 64, color, fill = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 64 64">
    <path
      d="M32 10c-5-4-14-6-19-1-6 6-4 17 0 25 3 6 3 20 8 20 5 0 5-13 11-13s6 13 11 13c5 0 5-14 8-20 4-8 6-19 0-25-5-5-14-3-19 1z"
      fill={fill} stroke={color} strokeWidth={4} strokeLinejoin="round"
    />
  </svg>
);
