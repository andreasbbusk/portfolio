import type { ReactNode } from "react";
import type { StoryId } from "../stories";
import { AgentsScene } from "./agents";
import { AtlasScene } from "./atlas";
import { EngredoScene } from "./engredo";
import { FirstLookScene } from "./first-look";

export type SceneProps = {
  step: number;
  isActive: boolean;
  onStep: (step: number) => void;
};

export const SCENES: Record<StoryId, (props: SceneProps) => ReactNode> = {
  "engredo-hub": EngredoScene,
  agents: AgentsScene,
  "first-look": FirstLookScene,
  atlas: AtlasScene,
};
