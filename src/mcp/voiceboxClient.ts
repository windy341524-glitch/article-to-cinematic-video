import { DEFAULT_VOICEBOX_CONFIG, VOICE_EMOTION_MAP } from "../config/voicebox.js";
import type { VoiceboxSegment, McpCallPlan } from "../schemas/voicebox.js";

export class VoiceboxClient {
  private url: string;
  private clientId: string;
  private sessionId: string | null = null;

  constructor(url = DEFAULT_VOICEBOX_CONFIG.url, clientId = DEFAULT_VOICEBOX_CONFIG.clientId) {
    this.url = url;
    this.clientId = clientId;
  }

  async initialize(): Promise<void> {
    const resp = await fetch(`${this.url}/mcp/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json, text/event-stream",
        "X-Voicebox-Client-Id": this.clientId,
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "initialize",
        params: {
          protocolVersion: "2025-03-26",
          capabilities: {},
          clientInfo: { name: "a2cv", version: "0.1.0" },
        },
      }),
    });
    this.sessionId = resp.headers.get("mcp-session-id");
  }

  async speak(text: string, profile: string, language = "zh"): Promise<{ id: string }> {
    const body = JSON.stringify({ text, profile, language });
    const resp = await fetch(`${this.url}/speak`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
    });
    return resp.json() as Promise<{ id: string }>;
  }

  async getStatus(genId: string): Promise<{ status: string }> {
    const resp = await fetch(`${this.url}/generate/${genId}/status`);
    return resp.json() as Promise<{ status: string }>;
  }

  async downloadAudio(genId: string): Promise<ArrayBuffer> {
    const resp = await fetch(`${this.url}/audio/${genId}`);
    return resp.arrayBuffer();
  }

  async synthesizeSegment(segment: VoiceboxSegment): Promise<ArrayBuffer | null> {
    try {
      const { id } = await this.speak(segment.text, segment.voiceProfile);
      // Poll
      for (let i = 0; i < 60; i++) {
        await new Promise((r) => setTimeout(r, 2000));
        const { status } = await this.getStatus(id);
        if (status === "completed" || status === "done") {
          return this.downloadAudio(id);
        }
        if (status === "failed" || status === "error") return null;
      }
      return null;
    } catch {
      return null;
    }
  }
}

export function buildMcpPlan(segments: VoiceboxSegment[]): McpCallPlan {
  return {
    provider: "voicebox-mcp",
    totalCalls: segments.length,
    segments: segments.map((s) => ({
      sceneId: s.sceneId,
      mcpTool: "voicebox_speak" as const,
      params: {
        text: s.text,
        profile: s.voiceProfile,
        personality: true,
        language: "zh",
      },
      postProcess: {
        pauseAfterMs: s.pauseAfterMs,
        emphasis: s.emphasis,
      },
      deliveryDirection: s.deliveryDirection,
    })),
    fallback: {
      saveJson: true,
      path: "voiceboxSegments.json",
      reason: "MCP unavailable or failed",
    },
  };
}
