/**
 * The home: levels, rooms, upgrades and the wood economy.
 */
import type { HouseState, RoomId, UpgradeDef } from '../types';

export const HOUSE_LEVELS = [
  {
    level: 1 as const,
    name: 'Small House',
    blurb: 'One warm room, a stove and four beds. A beginning.',
    capacity: 4,
    upgradeCost: 0,
  },
  {
    level: 2 as const,
    name: 'Cosy House',
    blurb: 'An extension, a second bedroom and a kitchen. No longer cramped.',
    capacity: 8,
    upgradeCost: 220,
  },
  {
    level: 3 as const,
    name: 'Mansion',
    blurb: 'A big house with a library, a bathroom and a conservatory. Room for everyone.',
    capacity: 14,
    upgradeCost: 700,
  },
];

export const UPGRADES: UpgradeDef[] = [
  {
    id: 'bedroom',
    name: 'Bedroom',
    description: 'Warm beds and a canopy against night fears. Children grow calmer.',
    cost: 200,
    kind: 'room',
    effects: { growth: 0.12, capacity: 1 },
  },
  {
    id: 'kitchen',
    name: 'Kitchen',
    description: 'A stove, pots and a big table. Hunger comes less often.',
    cost: 220,
    kind: 'room',
    effects: { decay: 0.1, comfort: 2 },
  },
  {
    id: 'playroom',
    name: 'Playroom',
    description: 'A rug, blocks and a place to be loud. Comfort rises faster.',
    cost: 240,
    kind: 'room',
    effects: { comfort: 0.14, calm: 0.05 },
  },
  {
    id: 'library',
    name: 'Library',
    description: 'Books, candles and quiet. Calm comes more easily.',
    cost: 260,
    kind: 'room',
    effects: { calm: 0.18, growth: 0.05 },
  },
  {
    id: 'bathroom',
    name: 'Bathroom',
    description: 'Hot water and soap bubbles. Children feel cleaner and softer.',
    cost: 180,
    kind: 'room',
    effects: { comfort: 0.1, decay: 0.05 },
  },
  {
    id: 'conservatory',
    name: 'Conservatory',
    description: 'A glass extension full of plants. Everything grows here, children too.',
    cost: 300,
    kind: 'room',
    effects: { growth: 0.15, calm: 0.05 },
  },
  {
    id: 'gardenBeds',
    name: 'Garden Beds',
    description: 'Neat beds by the house. Food and water last longer.',
    cost: 150,
    kind: 'garden',
    effects: { decay: 0.08 },
  },
  {
    id: 'sprinklers',
    name: 'Sprinklers',
    description: 'Quiet sprinklers. Nobody wakes up dry any more.',
    cost: 280,
    kind: 'garden',
    effects: { decay: 0.12 },
  },
  {
    id: 'hearth',
    name: 'Yard Hearth',
    description: 'A fire to sit around in the evening.',
    cost: 320,
    kind: 'garden',
    effects: { calm: 0.12, comfort: 0.08 },
  },
  {
    id: 'lanternRow',
    name: 'Lantern Row',
    description: 'Warm light along every path. The dark stops being scary.',
    cost: 190,
    kind: 'garden',
    effects: { comfort: 0.1, calm: 0.06 },
  },
  {
    id: 'playground',
    name: 'Playground',
    description: 'Swings, a slide and a sandbox. Children run here on their own.',
    cost: 260,
    kind: 'garden',
    effects: { comfort: 0.12, growth: 0.08 },
  },
];

export const UPGRADE_BY_ID: Record<string, UpgradeDef> = Object.fromEntries(UPGRADES.map((u) => [u.id, u]));

export const ROOM_INFO: Record<RoomId, { name: string; blurb: string }> = {
  bedroom: { name: 'Bedroom', blurb: 'Beds, blankets and a night light.' },
  kitchen: { name: 'Kitchen', blurb: 'A stove, a kettle and the smell of bread.' },
  playroom: { name: 'Playroom', blurb: 'Blocks, balls and a little mess.' },
  library: { name: 'Library', blurb: 'Books to the ceiling and quiet.' },
  bathroom: { name: 'Bathroom', blurb: 'Steam, towels and foam.' },
  conservatory: { name: 'Conservatory', blurb: 'Glass, green and lots of light.' },
};

export function defaultHouse(): HouseState {
  return { level: 1, rooms: [], upgrades: [] };
}

export const WOOD_PRICE_RANGE = [3, 6] as const;

export const MARKET_LINES = [
  'A buyer named Oak inspected the logs carefully and approved.',
  'The market is busy today. Your wood sold in the first five minutes.',
  'The cart left full and your purse got heavier.',
  'Someone said: "Wood like this, at that price!" You did not argue.',
  'A woodcutter from the next village nodded at you as an equal.',
];

export const CHOP_LINES = [
  'Thunk! The tree shivers and drops a handful of leaves.',
  'Thunk-thunk! The bark cracks and smells of resin.',
  'The tree groans and finally falls with a soft sigh.',
];

export const HOUSE_FLAVOR = [
  'The house grew. Someone is already measuring the new room.',
  'The walls moved out. It smells of fresh wood and paint.',
  'The new room is empty and full of promise.',
];

export const SELL_LINES = [
  'The wood is sold. Coins jingle in your pocket.',
  'The cart is gone. Your purse is heavier.',
  'The buyer left happy, and you left with coins.',
];
