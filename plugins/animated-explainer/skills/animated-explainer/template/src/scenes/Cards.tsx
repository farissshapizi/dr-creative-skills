import { rise, useEnter } from "../anim";
import type { SceneProps } from "../types";
import { Frame } from "./Frame";

// Heading + stack of cards that rise in one after another.
export const Cards: React.FC<SceneProps> = ({ scene, style }) => {
  const h = useEnter(0);
  const cards: { title: string; body?: string }[] = scene.cards ?? [];
  return (
    <Frame duration={scene.duration}>
      {scene.heading && <div style={{ ...rise(h), fontSize: 80, fontWeight: 800 }}>{scene.heading}</div>}
      <div style={{ display: "flex", flexDirection: "column", gap: 28, width: "100%" }}>
        {cards.map((c, i) => <Card key={i} i={i} c={c} style={style} />)}
      </div>
    </Frame>
  );
};

const Card: React.FC<{ i: number; c: { title: string; body?: string }; style: SceneProps["style"] }> = ({ i, c, style }) => {
  const p = useEnter(8 + i * 6);
  return (
    <div style={{
      ...rise(p, 80), background: style.card, borderRadius: style.radius, padding: "40px 48px",
      textAlign: "left", borderLeft: `12px solid ${style.accent}`, boxShadow: "0 20px 60px rgba(0,0,0,0.10)",
    }}>
      <div style={{ fontSize: 52, fontWeight: 800 }}>{c.title}</div>
      {c.body && <div style={{ fontSize: 40, color: style.muted, marginTop: 10 }}>{c.body}</div>}
    </div>
  );
};
