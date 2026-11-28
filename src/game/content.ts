/**
 * Single access point for world data.
 *
 * Data lives in small modules under `src/game/data/`:
 *   world.ts      — world size, tiles, time, wood, helpers
 *   labels.ts     — personality, kind and stage labels
 *   shop.ts       — shop items
 *   zones.ts      — locations, gates, themes, props
 *   house.ts      — house levels, rooms, upgrades, economy
 *   children.ts   — plant children
 *   minigames.ts  — arcade mini-games
 *   quests.ts     — arrivals, chapters, tasks, stories
 *   texts.ts      — interface texts
 *
 * Anything can still be imported from './content'.
 */

export * from './data/world';
export * from './data/labels';
export * from './data/shop';
export * from './data/zones';
export * from './data/house';
export * from './data/children';
export * from './data/minigames';
export * from './data/quests';
export * from './data/texts';
