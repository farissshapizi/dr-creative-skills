import type { Style } from "./styles";

export type Scene = { type: string; duration: number; [key: string]: any };

export type Storyboard = {
  width: number; height: number; fps: number;
  style: string | Style;
  audio?: { voiceover?: string; music?: string; musicVolume?: number };
  scenes: Scene[];
};

export type SceneProps = { scene: Scene; style: Style };
