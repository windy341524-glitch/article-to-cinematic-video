// Voicebox segment schema

export interface VoiceboxSegment {
  sceneId: string;
  voiceProfile: string;
  text: string;
  emotion: string;
  pace: "slow" | "medium" | "fast";
  energy: number;
  pauseBeforeMs: number;
  pauseAfterMs: number;
  emphasis: string[];
  deliveryDirection: string;
}

export interface VoiceboxSegments {
  provider: "voicebox-mcp";
  totalSegments: number;
  segments: VoiceboxSegment[];
  fallback: {
    saveJson: boolean;
    reason: string;
  };
}

export interface McpCallSegment {
  sceneId: string;
  mcpTool: "voicebox_speak";
  params: {
    text: string;
    profile: string;
    personality: boolean;
    language: string;
  };
  postProcess: {
    pauseAfterMs: number;
    emphasis: string[];
  };
  deliveryDirection: string;
}

export interface McpCallPlan {
  provider: "voicebox-mcp";
  totalCalls: number;
  segments: McpCallSegment[];
  fallback: {
    saveJson: boolean;
    path: string;
    reason: string;
  };
}
