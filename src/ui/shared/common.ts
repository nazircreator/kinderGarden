/**
 * Small shared UI helpers: need labels, actions, sorting.
 */
import type { ActionId } from '../../game/types';
import type { IconName } from '../icons';
import type { Snapshot } from '../../game/engine';

export type ScreenId = 'journal' | 'map' | 'shop' | 'settings' | 'help' | 'arcade' | 'house';

export const needMeta: {
  key: 'hunger' | 'hydration' | 'energy' | 'comfort';
  labelKey: string;
  icon: IconName;
  color: string;
}[] = [
  { key: 'hunger', labelKey: 'need.food', icon: 'hunger', color: 'linear-gradient(90deg,#e8b85a,#d99a3c)' },
  { key: 'hydration', labelKey: 'need.water', icon: 'hydration', color: 'linear-gradient(90deg,#8fd3e8,#5aa9c6)' },
  { key: 'energy', labelKey: 'need.rest', icon: 'energy', color: 'linear-gradient(90deg,#e9d27a,#d4b84a)' },
  { key: 'comfort', labelKey: 'need.cozy', icon: 'comfort', color: 'linear-gradient(90deg,#f0a3b6,#dd8099)' },
];

export const actionDefs: { id: ActionId; labelKey: string; icon: IconName; key: string; kind?: string }[] = [
  { id: 'feed', labelKey: 'care.feed', icon: 'hunger', key: 'F' },
  { id: 'water', labelKey: 'care.water', icon: 'water', key: 'R' },
  { id: 'cuddle', labelKey: 'care.cuddle', icon: 'cuddle', key: 'C' },
  { id: 'talk', labelKey: 'care.talk', icon: 'talk', key: 'T', kind: 'primary' },
  { id: 'play', labelKey: 'care.play', icon: 'play', key: 'P' },
  { id: 'sing', labelKey: 'care.sing', icon: 'sing', key: 'G' },
  { id: 'story', labelKey: 'care.story', icon: 'story', key: 'Y' },
  { id: 'breathe', labelKey: 'care.breathe', icon: 'breathe', key: 'B' },
  { id: 'soothe', labelKey: 'care.soothe', icon: 'heart', key: 'S' },
];

/** Progress inside the current growth stage, 0–100. */
export function growthPct(stage: number, nextStageGap: number | null) {
  if (stage >= 3 || nextStageGap === null) return 100;
  const from = [0, 25, 60, 100][stage] ?? 0;
  const to = [25, 60, 100, Infinity][stage] ?? 100;
  const span = Math.max(1, to - from);
  return Math.max(0, Math.min(100, ((span - nextStageGap) / span) * 100));
}

/** How urgently a child needs you — used for sorting. */
export function urgency(s: Snapshot['sprouts'][number]) {
  return (
    (100 - s.needs.hunger) * 0.7 +
    (100 - s.needs.hydration) * 0.7 +
    (100 - s.needs.comfort) * 0.8 +
    (100 - s.needs.energy) * 0.3 +
    (s.isCrying ? 60 : 0) +
    (100 - s.calm) * 0.6
  );
}

/** The neediest requirement of a child — for a short hint. */
export function lowestNeed(s: Snapshot['sprouts'][number]) {
  const list = [
    { key: 'hunger', label: 'mood.label.hungry', val: s.needs.hunger },
    { key: 'hydration', label: 'mood.label.thirsty', val: s.needs.hydration },
    { key: 'energy', label: 'mood.label.tired', val: s.needs.energy },
    { key: 'comfort', label: 'mood.label.company', val: s.needs.comfort },
  ];
  list.sort((a, b) => a.val - b.val);
  return list[0].val < 55 ? list[0] : { key: 'ok', label: 'mood.label.ok', val: 100 };
}

/** Translation key for a location name. */
export function zoneNameKey(zone: string): string {
  return `zone.${zone}`;
}
