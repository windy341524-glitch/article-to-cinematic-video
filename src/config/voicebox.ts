// Voicebox MCP configuration

export interface VoiceboxConfig {
  url: string;
  clientId: string;
  defaultProfile: string;
  defaultLanguage: string;
  defaultPersonality: boolean;
}

export const DEFAULT_VOICEBOX_CONFIG: VoiceboxConfig = {
  url: "http://127.0.0.1:17493",
  clientId: "claude-code",
  defaultProfile: "树林002",
  defaultLanguage: "zh",
  defaultPersonality: true,
};

export const VOICE_EMOTION_MAP: Record<string, string> = {
  cold: "冷，慢，每个字像在宣判。不要喊，不要激动。",
  tense: "紧绷，呼吸变浅，句子之间有停顿。不要加速。",
  reflective: "安静，内省，像在对自己说话。声音放轻。",
  oppressive: "压迫感，声音下沉，节奏变慢。每个字有重量。",
  released: "稍微放松，但不是开心。是一种清醒后的平静。",
  urgent: "稍微加快但不要喊。是冷静的紧迫，不是慌张。",
  ironic: "微讽，嘴角带笑但声音不笑。克制的嘲讽。",
  explosive: "加重但不喊。是压低声音的力量，不是音量。",
};
