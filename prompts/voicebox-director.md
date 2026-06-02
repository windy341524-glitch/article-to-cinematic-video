# Voicebox Director

把口播稿拆成 Voicebox MCP 结构化配音片段。

## 输入
drama-scriptwriter JSON + voicebox config。

## 输出
纯 JSON：
```json
{
  "provider": "voicebox-mcp",
  "totalSegments": 8,
  "segments": [
    {
      "sceneId": "scene-01",
      "voiceProfile": "树林002",
      "text": "口播文字",
      "emotion": "cold",
      "pace": "slow",
      "energy": 4,
      "pauseBeforeMs": 300,
      "pauseAfterMs": 900,
      "emphasis": ["关键词"],
      "deliveryDirection": "冷静、低压，前半句平稳，后半句压重。"
    }
  ],
  "fallback": { "saveJson": true, "reason": "MCP unavailable" }
}
```

## 规则
- 一个 scene 一个 segment。
- sceneId 与 storyboard 对齐。
- voiceProfile 默认树林002。
- emotionScale 高时：更慢、更重、更冷，不是更喊。
- 每句 deliveryDirection 要具体。
