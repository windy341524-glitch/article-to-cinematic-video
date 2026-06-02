// Scale configuration — shared across all agents

export type EmotionScale = 1 | 2 | 3 | 4 | 5;
export type ConflictScale = 1 | 2 | 3 | 4 | 5;
export type VisualScale = 1 | 2 | 3 | 4 | 5;

export type NarrativeMode =
  | "brutal-cinematic"
  | "psychological-drama"
  | "editorial-symbolic"
  | "documentary-realism"
  | "dark-growth";

export interface ScaleConfig {
  emotionScale: EmotionScale;
  conflictScale: ConflictScale;
  visualScale: VisualScale;
  narrativeMode: NarrativeMode;
}

export const DEFAULT_SCALES: ScaleConfig = {
  emotionScale: 5,
  conflictScale: 4,
  visualScale: 5,
  narrativeMode: "brutal-cinematic",
};

export const NARRATIVE_MODE_DESCRIPTIONS: Record<NarrativeMode, string> = {
  "brutal-cinematic":
    "黑色电影感、压迫、冷静、强判断。暗调、低饱和、高对比、克制构图。",
  "psychological-drama":
    "心理短剧、内心审判、现实主义。近景、面部细节、阴影、封闭空间。",
  "editorial-symbolic":
    "杂志感、象征主义、克制高级。留白、道具隐喻、极简布景。",
  "documentary-realism":
    "纪录片感、真实场景、低饱和。自然光、手持微晃、环境音。",
  "dark-growth":
    "黑暗成长、复利、行动、清晨微光。从暗到亮渐变、时间流逝、手部特写。",
};

export const FORBIDDEN_IMAGE_STYLES = [
  "PPT", "UI screenshot", "poster typography", "cartoon", "anime",
  "cheap neon", "overdesigned infographic", "dashboard", "text-heavy poster",
  "game CG", "exaggerated performance", "MV-style flashy editing",
] as const;

export const FORBIDDEN_VIDEO_MOTIONS = [
  "fast chaotic movement", "multi-character complex plot",
  "comedy performance", "exaggerated expressions",
  "complex fight scenes", "MV-style flashy effects",
] as const;
