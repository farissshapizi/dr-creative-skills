import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useVideoConfig } from "remotion";
import { resolveStyle } from "./styles";
import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";
import { Compare } from "./scenes/Compare";
import { Journey } from "./scenes/Journey";
import { Columns } from "./scenes/Columns";
import { Timeline } from "./scenes/Timeline";

loadFont("normal", { weights: ["500", "700", "800"], subsets: ["latin"] });
import type { Storyboard, SceneProps } from "./types";
import { Title } from "./scenes/Title";
import { Caption } from "./scenes/Caption";
import { Checklist } from "./scenes/Checklist";
import { BigNumber } from "./scenes/BigNumber";
import { Cards } from "./scenes/Cards";
import { ImageScene } from "./scenes/ImageScene";

// Register new scene types here.
const SCENES: Record<string, React.FC<SceneProps>> = {
  title: Title,
  caption: Caption,
  checklist: Checklist,
  bignumber: BigNumber,
  cards: Cards,
  image: ImageScene,
  compare: Compare,
  journey: Journey,
  columns: Columns,
  timeline: Timeline,
};

export const Explainer: React.FC<{ storyboard: Storyboard }> = ({ storyboard }) => {
  const style = resolveStyle(storyboard.style);
  const { durationInFrames, fps } = useVideoConfig();
  let from = 0;
  return (
    <AbsoluteFill style={{ background: style.bg, color: style.fg, fontFamily: style.font }}>
      {storyboard.scenes.map((scene, i) => {
        const Comp = SCENES[scene.type];
        if (!Comp) throw new Error(`Unknown scene type "${scene.type}" (scene ${i})`);
        const start = from;
        from += scene.duration;
        return (
          <Sequence key={i} from={start} durationInFrames={scene.duration}>
            <Comp scene={scene} style={style} />
          </Sequence>
        );
      })}
      {storyboard.audio?.voiceover && <Audio src={staticFile(storyboard.audio.voiceover)} />}
      {storyboard.audio?.music && (
        <Audio
          src={staticFile(storyboard.audio.music)}
          loop
          volume={(f) =>
            interpolate(f, [0, fps, durationInFrames - fps, durationInFrames],
              [0, 1, 1, 0], { extrapolateRight: "clamp" }) *
            (storyboard.audio?.musicVolume ?? 0.15)
          }
        />
      )}
    </AbsoluteFill>
  );
};
