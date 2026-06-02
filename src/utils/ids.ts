export function sceneId(index: number): string {
  return `scene-${String(index).padStart(2, "0")}`;
}
