import { interpolate, useCurrentFrame } from "remotion";
import { rise, useEnter } from "../anim";
import type { SceneProps } from "../types";
import { Frame } from "./Frame";

// Card with items that appear, then tick one by one.
export const Checklist: React.FC<SceneProps> = ({ scene, style }) => {
  const frame = useCurrentFrame();
  const items: string[] = scene.items ?? [];
  const card = useEnter(0);
  const tickGap = Math.max(6, Math.floor((scene.duration - 40) / Math.max(1, items.length)));
  return (
    <Frame duration={scene.duration}>
      <div style={{
        ...rise(card), background: style.card, borderRadius: style.radius, padding: 56,
        width: "100%", maxWidth: 1150, textAlign: "left", boxShadow: "0 30px 80px rgba(0,0,0,0.12)",
      }}>
        <div style={{ fontSize: 56, fontWeight: 800, marginBottom: 32, display: "flex", gap: 20, alignItems: "center" }}>
          <div style={{ width: 56, height: 56, borderRadius: 14, background: style.accent }} />
          {scene.heading}
        </div>
        {items.map((it, i) => {
          const p = useEnter(10 + i * 5);
          const done = interpolate(frame, [20 + i * tickGap, 26 + i * tickGap], [0, 1], {
            extrapolateLeft: "clamp", extrapolateRight: "clamp",
          });
          return (
            <div key={i} style={{ ...rise(p, 30), display: "flex", alignItems: "center", gap: 24, fontSize: 48, padding: "14px 0" }}>
              <div style={{
                width: 48, height: 48, borderRadius: 10, flexShrink: 0,
                border: `4px solid ${done > 0.5 ? style.accent : style.muted}`,
                background: done > 0.5 ? style.accent : "transparent",
                color: style.card, display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 34, fontWeight: 900, transform: `scale(${1 + Math.sin(done * Math.PI) * 0.25})`,
              }}>{done > 0.5 ? "✓" : ""}</div>
              <span style={{ color: done > 0.5 ? style.fg : style.muted }}>{it}</span>
            </div>
          );
        })}
      </div>
    </Frame>
  );
};
