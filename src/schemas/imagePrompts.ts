// Image prompt schema

export interface ImagePrompt {
  sceneId: string;
  prompt: string;
  negativePrompt: string;
  aspectRatio: "16:9" | "9:16" | "1:1" | "4:3";
  style: string;
  mustAvoid: string[];
}

export interface ImagePrompts {
  totalPrompts: number;
  prompts: ImagePrompt[];
}
