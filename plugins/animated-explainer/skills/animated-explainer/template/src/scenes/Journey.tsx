import { interpolate, useCurrentFrame } from "remotion";
import { rise, useEnter } from "../anim";
import type { SceneProps } from "../types";
import { Frame } from "./Frame";
import { Tooth } from "./Tooth";

// A process drawn as a path: nodes light up one by one while a tooth travels along the line.
// scene: { heading, steps: [{ title, sub }] }
export const Journey: React.FC<SceneProps> = ({ scene, style }) => {
  const frame = useCurrentFrame();
  const steps: { title: string; sub?: string }[] = scene.steps ?? [];
  const n = steps.length;
  const h = useEnter(0);
  const start = 20, per = Math.max(12, Math.floor((scene.duration - start - 50) / Math.max(1, n)));
  const progress = interpolate(frame, [start, start + per * (n - 1)], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const lineInset = 100 / (n * 2); // line runs from first node centre to last node centre (%)
  return (
    <Frame duration={scene.duration}>
      <div style={{ ...rise(h), fontSize: 64, fontWeight: 800 }}>{scene.heading}</div>
      <div style={{ position: "relative", width: "100%", marginTop: 30 }}>
        <div style={{ position: "absolute", top: 58, left: `${lineInset}%`, right: `${lineInset}%`, height: 10, borderRadius: 5, background: "rgba(0,0,0,0.08)" }} />
        <div style={{ position: "absolute", top: 58, left: `${lineInset}%`, width: `${(100 - 2 * lineInset) * progress}%`, height: 10, borderRadius: 5, background: style.accent }} />
        <div style={{ position: "absolute", top: -22, left: `calc(${lineInset + (100 - 2 * lineInset) * progress}% - 36px)`, opacity: h }}>
          <Tooth size={72} color={style.accent} />
        </div>
        <div style={{ display: "flex" }}>
          {steps.map((s, i) => {
            const on = frame >= start + i * per;
            const p = useEnter(start + i * per);
            return (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 22, paddingTop: 30 }}>
                <div style={{
                  width: 68, height: 68, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                  background: on ? style.accent : style.card, color: on ? "#fff" : style.muted,
                  border: `5px solid ${on ? style.accent : "rgba(0,0,0,0.12)"}`, fontSize: 30, fontWeight: 800,
                  transform: `scale(${0.8 + 0.2 * p + Math.sin(Math.min(1, p) * Math.PI) * 0.15})`,
                }}>{i + 1}</div>
                <div style={{ ...rise(p, 30), fontSize: 40, fontWeight: 800, color: style.fg }}>{s.title}</div>
                {s.sub && <div style={{ ...rise(p, 30), fontSize: 28, fontWeight: 600, color: style.muted, maxWidth: 300, lineHeight: 1.3 }}>{s.sub}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </Frame>
  );
};
