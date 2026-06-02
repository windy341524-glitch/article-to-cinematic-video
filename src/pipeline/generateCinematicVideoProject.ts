// Main pipeline
import { resolve, join } from "node:path";
import { readText, writeJson, ensureDir } from "../utils/fs.js";
import { createProjectConfig } from "../schemas/project.js";
import { DEFAULT_SCALES } from "../config/scales.js";
import { VISUAL_MODES } from "../config/visualModes.js";
import { DEFAULT_VOICEBOX_CONFIG } from "../config/voicebox.js";
import { buildMcpPlan } from "../mcp/voiceboxClient.js";
import type { Storyboard } from "../schemas/storyboard.js";
import type { ImagePrompts } from "../schemas/imagePrompts.js";
import type { VideoPrompts } from "../schemas/videoPrompts.js";
import type { VoiceboxSegments } from "../schemas/voicebox.js";
import type { EditTimeline } from "../schemas/timeline.js";

export interface StageExecutor { callLLM(sys: string, usr: string): Promise<string> }
export interface PipelineInput { article: string; title: string; emotionScale?: number; conflictScale?: number; visualScale?: number; narrativeMode?: string }
export interface PipelineOutput { project: ReturnType<typeof createProjectConfig>; storyboard: Storyboard; imagePrompts: ImagePrompts; videoPrompts: VideoPrompts; voiceboxSegments: VoiceboxSegments; mcpPlan: ReturnType<typeof buildMcpPlan>; editTimeline: EditTimeline; critic: { pass: boolean; score: number; problems: string[]; requiredRewriteLevel: string } }

const lp = (n: string) => readText(resolve("prompts", `${n}.md`));

export async function runPipeline(exec: StageExecutor, input: PipelineInput, outDir: string): Promise<PipelineOutput> {
  const sc = { emotionScale: input.emotionScale ?? 5, conflictScale: input.conflictScale ?? 4, visualScale: input.visualScale ?? 5, narrativeMode: input.narrativeMode ?? "brutal-cinematic" };
  const vm = VISUAL_MODES[sc.narrativeMode] ?? VISUAL_MODES["brutal-cinematic"];
  const pj = createProjectConfig(input.title, sc); pj.status = "generating"; ensureDir(outDir); writeJson(join(outDir, "project.json"), pj);
  const parse = (s: string) => JSON.parse(s);
  const j = (n: string) => join(outDir, `${n}.json`);
  const insight = parse(await exec.callLLM(lp("content-director"), input.article));
  const drama = parse(await exec.callLLM(lp("drama-scriptwriter"), JSON.stringify({ insight, ...sc })));
  const storyboard: Storyboard = parse(await exec.callLLM(lp("storyboard-director"), JSON.stringify({ drama, visualMode: vm, ...sc })));
  pj.sceneCount = storyboard.totalScenes;
  const imagePrompts: ImagePrompts = parse(await exec.callLLM(lp("image-prompt-director"), JSON.stringify({ storyboard, visualMode: vm })));
  const videoPrompts: VideoPrompts = parse(await exec.callLLM(lp("video-prompt-director"), JSON.stringify({ storyboard, imagePrompts })));
  const voiceboxSegments: VoiceboxSegments = parse(await exec.callLLM(lp("voicebox-director"), JSON.stringify({ drama, voiceboxConfig: DEFAULT_VOICEBOX_CONFIG, ...sc })));
  const mcpPlan = buildMcpPlan(voiceboxSegments.segments);
  const editTimeline: EditTimeline = parse(await exec.callLLM(lp("edit-timeline-director"), JSON.stringify({ storyboard, imagePrompts, videoPrompts, voiceboxSegments })));
  const critic = parse(await exec.callLLM(lp("critic"), JSON.stringify({ storyboard, imagePrompts, videoPrompts, voiceboxSegments, editTimeline })));
  pj.status = critic.pass ? "complete" : "draft";
  for (const [n, d] of Object.entries({ project: pj, storyboard, imagePrompts, videoPrompts, voiceboxSegments, mcpPlan, editTimeline, critic })) writeJson(j(n), d);
  return { project: pj, storyboard, imagePrompts, videoPrompts, voiceboxSegments, mcpPlan, editTimeline, critic };
}
