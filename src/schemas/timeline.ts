// Edit timeline schema

export interface TimelineClip {
  sceneId: string;
  startTime: number;
  duration: number;
  source: string;
}

export interface EditTimeline {
  totalDurationSeconds: number;
  tracks: {
    video: TimelineClip[];
    voice: TimelineClip[];
    music: { startTime: number; duration: number; source: string; volume: number }[];
    sfx: { startTime: number; source: string; volume: number }[];
    subtitles: { sceneId: string; startTime: number; duration: number; text: string }[];
  };
}
