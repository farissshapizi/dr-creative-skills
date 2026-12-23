import { rise, useEnter } from "../anim";
import type { SceneProps } from "../types";
import { Frame } from "./Frame";

// Same situation, two (or more) different answers side by side, then a punchline.
// scene: { heading, left: {label, text}, right: {label, text}, footer }
export const Compare: React.FC<SceneProps> = ({ scene, style }) => {
  const h = useEnter(0), l = useEnter(10), r = useEnter(22), f = useEnter(50);
  const side = (p: number, d: { label: string; text: string }, color: string) => (
    <div style={{
      ...rise(p, 80), flex: 1, background: style.card, borderRadius: style.radius, padding: "44px 48px",
      boxShadow: "0 24px 70px rgba(0,0,0,0.10)", borderTop: `14px solid ${color}`, textAlign: "left",
    }}>
      <div style={{ fontSize: 34, fontWeight: 700, color: style.muted, marginBottom: 14 }}>{d.label}</div>
      <div style={{ fontSize: 58, fontWeight: 800, color }}>{d.text}</div>
    </div>
  );
  return (
    <Frame duration={scene.duration}>
      <div style={{ ...rise(h), fontSize: 64, fontWeight: 800 }}>{scene.heading}</div>
      <div style={{ display: "flex", gap: 48, width: "100%", alignItems: "stretch" }}>
        {side(l, scene.left, style.accent)}
        <div style={{ alignSelf: "center", fontSize: 54, fontWeight: 800, color: style.muted, opacity: r }}>vs</div>
        {side(r, scene.right, style.accent2 ?? style.accent)}
      </div>
      {scene.footer && <div style={{ ...rise(f), fontSize: 52, fontWeight: 700 }}>{scene.footer}</div>}
    </Frame>
  );
};
