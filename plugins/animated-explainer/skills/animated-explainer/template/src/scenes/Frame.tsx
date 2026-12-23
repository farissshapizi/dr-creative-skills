import { AbsoluteFill, useVideoConfig } from "remotion";
import { useExit } from "../anim";

// Shared scene wrapper: safe-area padding, centered column, fade-out at the end.
export const Frame: React.FC<{ duration: number; children: React.ReactNode }> = ({ duration, children }) => {
  const exit = useExit(duration);
  const { width, height } = useVideoConfig();
  const pad = width > height ? "90px 160px" : "160px 80px 300px";
  return (
    <AbsoluteFill style={{
      padding: pad, display: "flex", flexDirection: "column",
      justifyContent: "center", alignItems: "center", gap: 48, opacity: exit, textAlign: "center",
    }}>
      {children}
    </AbsoluteFill>
  );
};
