// Storyboard schema

export interface StoryboardScene {
  sceneId: string;
  title: string;
  dramaticPurpose: string;
  visualDescription: string;
  coreLine: string;
  emotion: "cold" | "tense" | "reflective" | "oppressive" | "released" | "urgent" | "ironic" | "explosive";
  durationSeconds: number;
}

export interface Storyboard {
  totalScenes: number;
  scenes: StoryboardScene[];
}
