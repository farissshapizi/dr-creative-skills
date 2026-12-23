import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { rise, useEnter } from "../anim";
import type { SceneProps } from "../types";
import { Frame } from "./Frame";

// Image from public/ with a slow Ken Burns zoom and optional caption.
export const ImageScene: React.FC<SceneProps> = ({ scene, style }) => {
  const frame = useCurrentFrame();
  const p = useEnter(0), c = useEnter(10);
  const zoom = interpolate(frame, [0, scene.duration], [1, 1.08]);
  return (
    <Frame duration={scene.duration}>
      <div style={{ ...rise(p), borderRadius: style.radius, overflow: "hidden", width: "100%", boxShadow: "0 30px 80px rgba(0,0,0,0.15)" }}>
        <Img src={staticFile(scene.src)} style={{ width: "100%", display: "block", transform: `scale(${zoom})` }} />
      </div>
      {scene.caption && <div style={{ ...rise(c), fontSize: 56, fontWeight: 700 }}>{scene.caption}</div>}
    </Frame>
  );
};
