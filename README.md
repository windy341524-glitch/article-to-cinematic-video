# article-to-cinematic-video

Transform articles into cinematic short-video production materials.

Feed it an article; get back a complete production package -- storyboard, image prompts, video prompts, voice segments, edit timeline, and a director board. No video player, no playback -- just the raw materials a production pipeline needs.

## Two Modes

| Mode | What it produces |
|------|-----------------|
| `image-story-video` | Full pipeline: storyboard -> image prompts -> video prompts -> voicebox segments -> edit timeline |
| `director-board` | Standalone HTML preview of all scenes for quick review |

## Default Scales

```
emotionScale:    5
conflictScale:   4
visualScale:     5
narrativeMode:   brutal-cinematic
```

These are tuned for short, high-impact pieces (50-60s). Adjust in `project.json` per run.

## Directory Structure

```
article-to-cinematic-video/
  docs/                          # prompt engineering docs
  examples/                      # sample inputs
    compound-start/
      input.md                   # source article
  output/                        # generated per-run
    <slug>/
      project.json               # run metadata & scales
      storyboard.json            # 8-scene breakdown
      imagePrompts.json          # per-scene image generation prompts
      videoPrompts.json          # per-scene video generation prompts
      voiceboxSegments.json      # Voicebox MCP voice segments
      editTimeline.json          # cut order & timing
      director-board.html        # visual production reference
      audio/                     # generated audio
      images/                    # generated images
      videos/                    # generated videos
      final/                     # assembled output
  prompts/                       # system prompts for each pipeline agent
  src/
    agents/                      # pipeline agent logic
    config/                      # configuration
    mcp/                         # MCP integration
    pipeline/                    # pipeline orchestration
    render/                      # output rendering
    schemas/                     # JSON schemas
    utils/                       # shared utilities
    index.ts                     # entry point
```

## Quick Start

```bash
# Install
npm install

# Run the demo (compound-start example)
npm run demo

# Development mode
npm run dev
```

Requires Node.js >= 20.

## Output Format

Each run produces a folder under `output/<slug>/` containing:

| File | Description |
|------|-------------|
| `project.json` | Metadata: title, slug, scales, status, timestamps |
| `storyboard.json` | Scene list with title, coreLine, emotion, duration, visualDescription |
| `imagePrompts.json` | Image generation prompts per scene |
| `videoPrompts.json` | Video generation prompts per scene |
| `voiceboxSegments.json` | Voice segments with pace, energy, emphasis, delivery direction |
| `editTimeline.json` | Scene ordering, transitions, timing |
| `director-board.html` | Self-contained HTML preview board |

## Environment

Copy `.env.example` to `.env` and fill in your API keys.

## License

MIT
