import { Composition } from "remotion";
import { Explainer } from "./Explainer";
import storyboard from "./storyboard.json";
import type { Storyboard } from "./types";

const sb = storyboard as Storyboard;

export const Root = () => (
  <Composition
    id="Explainer"
    component={Explainer}
    durationInFrames={Math.max(1, sb.scenes.reduce((t, s) => t + s.duration, 0))}
    fps={sb.fps}
    width={sb.width}
    height={sb.height}
    defaultProps={{ storyboard: sb }}
  />
);
