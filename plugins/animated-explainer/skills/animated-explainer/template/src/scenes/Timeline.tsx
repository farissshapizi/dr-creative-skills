import { rise, useEnter } from "../anim";
import type { SceneProps } from "../types";
import { Frame } from "./Frame";

// Dated phases left to right. Optional `tag` marks the whole timeline (e.g. "Cadangan").
// scene: { heading, tag?, phases: [{ date, title, body }] }
export const Timeline: React.FC<SceneProps> = ({ scene, style }) => {
  const h = useEnter(0);
  const phases: { date: string; title: string; body?: string }[] = scene.phases ?? [];
  return (
    <Frame duration={scene.duration}>
      <div style={{ ...rise(h), display: "flex", gap: 24, alignItems: "center" }}>
        <div style={{ fontSize: 64, fontWeight: 800 }}>{scene.heading}</div>
        {scene.tag && <div style={{ fontSize: 28, fontWeight: 700, padding: "8px 20px", borderRadius: 999, background: style.accent2 ?? style.accent, color: "#fff" }}>{scene.tag}</div>}
      </div>
      <div style={{ display: "flex", gap: 32, width: "100%" }}>
        {phases.map((ph, i) => <Phase key={i} i={i} ph={ph} style={style} />)}
      </div>
    </Frame>
  );
};

const Phase: React.FC<{ i: number; ph: { date: string; title: string; body?: string }; style: SceneProps["style"] }> = ({ i, ph, style }) => {
  const p = useEnter(12 + i * 14);
  return (
    <div style={{ ...rise(p, 60), flex: 1, textAlign: "left", background: style.card, borderRadius: style.radius, padding: "36px 40px", boxShadow: "0 20px 60px rgba(0,0,0,0.08)" }}>
      <div style={{ fontSize: 28, fontWeight: 800, color: style.accent, letterSpacing: 1 }}>FASA {i + 1}</div>
      <div style={{ fontSize: 46, fontWeight: 800, margin: "8px 0 14px" }}>{ph.date}</div>
      <div style={{ fontSize: 32, fontWeight: 700 }}>{ph.title}</div>
      {ph.body && <div style={{ fontSize: 28, color: style.muted, marginTop: 10, lineHeight: 1.35 }}>{ph.body}</div>}
    </div>
  );
};
