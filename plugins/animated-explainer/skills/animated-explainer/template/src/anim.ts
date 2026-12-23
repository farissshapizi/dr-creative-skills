import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

// Spring from 0 to 1 starting at `delay` frames.
export const useEnter = (delay = 0) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping: 200 } });
};

// Fade everything out over the last `len` frames of the scene.
export const useExit = (duration: number, len = 8) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [duration - len, duration], [1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
};

// Standard "rise in" transform for an element.
export const rise = (p: number, dist = 60) => ({
  opacity: p,
  transform: `translateY(${(1 - p) * dist}px)`,
});
