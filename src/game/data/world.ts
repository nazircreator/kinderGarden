/**
 * World constants: size, tiles, time flow, wood, helpers.
 */

export const WORLD_TILES_X = 76;
export const WORLD_TILES_Y = 60;
export const TILE = 16;

export const HOUR_RATE = 0.42; // real seconds per in-game minute
export const DAY_START = 6 * 60;
export const DAY_END = 26 * 60;
export const MINUTE_MS = HOUR_RATE * 1000;

export const WOOD_PER_TREE = [2, 4] as const;
export const TREE_HITS = 3;
export const TREE_RESPAWN_DAYS = 1;

export const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function hash2(x: number, y: number): number {
  let h = Math.imul(x * 374761393 + y * 668265263, 1274126177);
  h = (h ^ (h >>> 13)) * 1274126177;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
