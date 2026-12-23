import { useEnter } from "../anim";
import type { SceneProps } from "../types";
import { Frame } from "./Frame";

// Big kinetic caption, word by word. `highlight` words get the accent colour.
export const Caption: React.FC<SceneProps> = ({ scene, style }) => {
  const words: string[] = String(scene.text).split(" ");
  const hi = new Set<string>((scene.highlight ?? []).map((w: string) => w.toLowerCase()));
  return (
    <Frame duration={scene.duration}>
      <div style={{ fontSize: 96, fontWeight: 800, lineHeight: 1.15, letterSpacing: -1 }}>
        {words.map((w, i) => <Word key={i} w={w} i={i} color={hi.has(w.toLowerCase()) ? style.accent : style.fg} />)}
      </div>
    </Frame>
  );
};

const Word: React.FC<{ w: string; i: number; color: string }> = ({ w, i, color }) => {
  const p = useEnter(i * 5);
  return (
    <span style={{
      display: "inline-block", marginRight: "0.25em", color, opacity: p,
      filter: `blur(${(1 - p) * 12}px)`, transform: `translateY(${(1 - p) * 30}px)`,
    }}>{w}</span>
  );
};
