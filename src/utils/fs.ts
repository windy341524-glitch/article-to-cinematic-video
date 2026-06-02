import { mkdirSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";

export function ensureDir(path: string): void {
  mkdirSync(path, { recursive: true });
}

export function writeJson(path: string, data: unknown): void {
  ensureDir(dirname(path));
  writeFileSync(path, JSON.stringify(data, null, 2), "utf-8");
}

export function readText(path: string): string {
  return readFileSync(path, "utf-8");
}

export function fileExists(path: string): boolean {
  return existsSync(path);
}

export function projectPath(base: string, ...parts: string[]): string {
  return join(base, ...parts);
}
