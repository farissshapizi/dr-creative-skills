import { rise, useEnter } from "../anim";
import type { SceneProps } from "../types";
import { Frame } from "./Frame";

// Side-by-side lists, e.g. Stop / Start / Keep.
// scene: { heading, columns: [{ title, color?, items: [] }] }
export const Columns: React.FC<SceneProps> = ({ scene, style }) => {
  const h = useEnter(0);
  const cols: { title: string; color?: string; items: string[] }[] = scene.columns ?? [];
  return (
    <Frame duration={scene.duration}>
      {scene.heading && <div style={{ ...rise(h), fontSize: 64, fontWeight: 800 }}>{scene.heading}</div>}
      <div style={{ display: "flex", gap: 36, width: "100%" }}>
        {cols.map((c, ci) => <Col key={ci} ci={ci} c={c} style={style} />)}
      </div>
    </Frame>
  );
};

const Col: React.FC<{ ci: number; c: { title: string; color?: string; items: string[] }; style: SceneProps["style"] }> = ({ ci, c, style }) => {
  const base = 10 + ci * 18;
  const p = useEnter(base);
  const color = c.color ?? style.accent;
  return (
    <div style={{ ...rise(p, 60), flex: 1, background: style.card, borderRadius: style.radius, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.08)", textAlign: "left" }}>
      <div style={{ background: color, color: "#fff", fontSize: 44, fontWeight: 800, padding: "22px 36px" }}>{c.title}</div>
      <div style={{ padding: "18px 36px 28px" }}>
        {c.items.map((it, i) => <Item key={i} delay={base + 8 + i * 5} text={it} />)}
      </div>
    </div>
  );
};

const Item: React.FC<{ delay: number; text: string }> = ({ delay, text }) => {
  const p = useEnter(delay);
  return <div style={{ ...rise(p, 20), fontSize: 32, fontWeight: 600, lineHeight: 1.3, padding: "12px 0", borderBottom: "2px solid rgba(0,0,0,0.06)" }}>{text}</div>;
};
