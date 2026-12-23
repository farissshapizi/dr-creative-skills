import { rise, useEnter } from "../anim";
import type { SceneProps } from "../types";
import { Frame } from "./Frame";

// Number counts up from 0 to `value`.
export const BigNumber: React.FC<SceneProps> = ({ scene, style }) => {
  const p = useEnter(0), l = useEnter(12);
  const value = Number(scene.value) || 0;
  const shown = Number.isInteger(value) ? Math.round(value * p) : (value * p).toFixed(1);
  return (
    <Frame duration={scene.duration}>
      <div style={{ fontSize: 320, fontWeight: 900, color: style.accent, lineHeight: 1, letterSpacing: -8 }}>
        {scene.prefix ?? ""}{shown}{scene.suffix ?? ""}
      </div>
      {scene.label && <div style={{ ...rise(l), fontSize: 60, fontWeight: 600 }}>{scene.label}</div>}
    </Frame>
  );
};
