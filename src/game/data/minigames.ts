/**
 * Mini-games of the Lantern Arcade.
 */
import type { MiniGameDef } from '../types';

export const MINI_GAMES: MiniGameDef[] = [
  {
    id: 'berrycatch',
    name: 'Berry Catch',
    blurb: 'Berries tumble from the bunting. Catch them in your basket.',
    howTo: 'Move the basket with the mouse, arrow keys or A/D. Catch berries, dodge falling stones. You have 45 seconds.',
    icon: 'berries',
    color: '#d9607e',
    baseReward: 18,
  },
  {
    id: 'memory',
    name: 'Memory Garden',
    blurb: 'Flip the leaf cards and find every matching pair.',
    howTo: 'Click two cards to turn them over. Matching pairs stay open. Fewer flips means a better score.',
    icon: 'journal',
    color: '#6f9b54',
    baseReward: 22,
  },
  {
    id: 'firefly',
    name: 'Firefly Glow',
    blurb: 'Catch the fireflies as they drift through the dark.',
    howTo: 'Click the fireflies before they fade. They get quicker and shyer as you go.',
    icon: 'trust',
    color: '#e3c05a',
    baseReward: 20,
  },
  {
    id: 'melody',
    name: 'Melody Blooms',
    blurb: 'Repeat the flower song. Each round adds one more note.',
    howTo: 'Watch the flowers light up, then click them back in the same order. One new note each round.',
    icon: 'sing',
    color: '#b9a7e0',
    baseReward: 24,
  },
];

export const MINI_GAME_BY_ID: Record<string, MiniGameDef> = Object.fromEntries(MINI_GAMES.map((g) => [g.id, g]));
