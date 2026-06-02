# article-to-cinematic-video

将文章转化为电影级短视频制作素材。

输入一篇文章，输出完整的制作包 -- 分镜脚本、图像提示词、视频提示词、语音片段、剪辑时间线和导演看板。不是视频播放器，不是预览工具，而是制作管线所需的全部原始素材。

## 两种模式

| 模式 | 产出内容 |
|------|---------|
| `image-story-video` | 完整管线：分镜 -> 图像提示词 -> 视频提示词 -> 语音片段 -> 剪辑时间线 |
| `director-board` | 独立 HTML 导演看板，用于快速审阅所有场景 |

## 默认参数

```
emotionScale:    5
conflictScale:   4
visualScale:     5
narrativeMode:   brutal-cinematic
```

针对短时长高冲击力内容调优（50-60秒）。可在每次运行的 `project.json` 中调整。

## 目录结构

```
article-to-cinematic-video/
  docs/                          # 提示词工程文档
  examples/                      # 示例输入
    compound-start/
      input.md                   # 源文章
  output/                        # 每次运行的生成产物
    <slug>/
      project.json               # 运行元数据与参数
      storyboard.json            # 8 场景分镜
      imagePrompts.json          # 每场景图像生成提示词
      videoPrompts.json          # 每场景视频生成提示词
      voiceboxSegments.json      # Voicebox MCP 语音片段
      editTimeline.json          # 剪辑顺序与时间
      director-board.html        # 可视化制作参考看板
      audio/                     # 生成的音频
      images/                    # 生成的图片
      videos/                    # 生成的视频
      final/                     # 最终合成产物
  prompts/                       # 各管线环节的系统提示词
  src/
    agents/                      # 管线代理逻辑
    config/                      # 配置
    mcp/                         # MCP 集成
    pipeline/                    # 管线编排
    render/                      # 输出渲染
    schemas/                     # JSON Schema
    utils/                       # 公共工具
    index.ts                     # 入口
```

## 快速开始

```bash
# 安装依赖
npm install

# 运行示例（compound-start）
npm run demo

# 开发模式
npm run dev
```

需要 Node.js >= 20。

## 输出格式

每次运行在 `output/<slug>/` 下生成：

| 文件 | 说明 |
|------|------|
| `project.json` | 元数据：标题、slug、参数、状态、时间戳 |
| `storyboard.json` | 场景列表，含标题、核心台词、情绪、时长、视觉描述 |
| `imagePrompts.json` | 每场景图像生成提示词 |
| `videoPrompts.json` | 每场景视频生成提示词 |
| `voiceboxSegments.json` | 语音片段，含语速、能量、重音、演绎方向 |
| `editTimeline.json` | 场景顺序、转场、时间控制 |
| `director-board.html` | 自包含 HTML 导演看板 |

## 环境变量

复制 `.env.example` 为 `.env`，填入你的 API 密钥。

## 许可证

MIT
