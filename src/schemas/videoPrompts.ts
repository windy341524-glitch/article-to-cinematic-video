// Video prompt schema

export interface VideoPrompt {
  sceneId: string;
  prompt: string;
  cameraMovement: string;
  motion: string;
  durationSeconds: number;
  transition: "hard cut" | "fade through black" | "match cut" | "dissolve";
}

export interface VideoPrompts {
  totalPrompts: number;
  prompts: VideoPrompt[];
}
