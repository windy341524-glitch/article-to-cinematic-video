// Project-level schema

import type { ScaleConfig } from "../config/scales.js";

export interface ProjectConfig {
  title: string;
  slug: string;
  mode: "image-story-video" | "director-board";
  emotionScale: number;
  conflictScale: number;
  visualScale: number;
  narrativeMode: string;
  sceneCount: number;
  createdAt: string;
  status: "draft" | "generating" | "complete" | "error";
  inputPath: string;
  outputDir: string;
}

export function createProjectConfig(
  title: string,
  scales: ScaleConfig,
  mode: ProjectConfig["mode"] = "image-story-video",
): ProjectConfig {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9一-鿿]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);
  return {
    title,
    slug,
    mode,
    ...scales,
    sceneCount: 0,
    createdAt: new Date().toISOString(),
    status: "draft",
    inputPath: "",
    outputDir: "",
  };
}
