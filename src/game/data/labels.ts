/**
 * Human-readable labels: personalities, plant kinds, growth stages.
 */
import type { Personality } from '../types';

export const PERSONALITY_LABEL: Record<Personality, string> = {
  sunny: 'Sunny',
  shy: 'Shy',
  wise: 'Wise',
  bold: 'Brave',
  tender: 'Tender',
  sleepy: 'Sleepy',
  dreamy: 'Dreamy',
};

export const kindLabel: Record<string, string> = {
  bud: 'little sprout',
  flower: 'flowerling',
  herb: 'herbling',
  berry: 'berryling',
  mushroom: 'mushroomling',
  clover: 'cloverling',
  pumpkin: 'pumpkinling',
};

export const STAGE_NAMES = ['Seedling', 'Sprout', 'Budling', 'Bloomed'] as const;
export const STAGE_GROWTH = [0, 20, 45, 75];
export const STAGE_THRESHOLDS = [20, 45, 75, Infinity];
