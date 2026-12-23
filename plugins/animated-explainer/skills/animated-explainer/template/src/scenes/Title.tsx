import { rise, useEnter } from "../anim";
import type { SceneProps } from "../types";
import { Frame } from "./Frame";

export const Title: React.FC<SceneProps> = ({ scene, style }) => {
  const a = useEnter(0), b = useEnter(8);
  return (
    <Frame duration={scene.duration}>
      <div style={{ ...rise(a), fontSize: 104, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>
        {scene.title}
      </div>
      {scene.subtitle && (
        <div style={{ ...rise(b), fontSize: 60, fontWeight: 600, color: style.accent }}>{scene.subtitle}</div>
      )}
    </Frame>
  );
};
