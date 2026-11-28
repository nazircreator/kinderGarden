/**
 * Right rail: the children and one card telling you what to do next.
 *
 * One hint card shows exactly one next step.
 */
import type { Snapshot } from '../../game/engine';
import { PixelIcon } from '../icons';
import { MoodDot, SproutPortrait } from '../Portrait';
import { STAGE_NAMES, ZONES } from '../../game/content';
import type { ZoneId } from '../../game/types';
import { urgency } from '../shared/common';
import { useT } from '../../i18n/store';
import { zoneNameKey } from '../shared/common';

export function Rail({ snap, onSelect, onAction }: { snap: Snapshot; onSelect: (id: string) => void; onAction: (a: RailAction) => void }) {
  const t = useT();
  const sorted = [...snap.sprouts].sort((a, b) => urgency(b) - urgency(a));
  const crying = snap.sprouts.filter((s) => s.isCrying).length;
  const next = nextStep(snap);

  return (
    <>
      <div className="panel">
        <div className="panel-head">
          <div className="panel-title">
            <PixelIcon name="growth" size={12} /> {t('rail.children')}
            <span className="count">
              {snap.sprouts.length} / {snap.capacity}
            </span>
          </div>
        </div>
        <div className="panel-body">
          {crying > 0 && (
            <div className="panel-hint alert">
              <PixelIcon name="heart" size={12} />
              <span>{t('rail.cryingHint')}</span>
            </div>
          )}
          <div className="sprout-list">
            {sorted.map((s) => (
              <button
                key={s.id}
                className={`sprout-card ${s.isCrying ? 'crying' : ''} ${urgency(s) > 150 ? 'urgent' : ''}`}
                onClick={() => onSelect(s.id)}
              >
                <div className="sc-avatar">
                  <SproutPortrait id={s.id} mood={s.mood} size={42} stage={s.stage} />
                </div>
                <div>
                  <div className="sc-name">
                    {s.name}
                    <MoodDot mood={s.mood} />
                  </div>
                  <div className="sc-mood">
                    {s.moodLabel}
                    <span style={{ opacity: 0.55, fontSize: 10 }}>· {STAGE_NAMES[s.stage]}</span>
                  </div>
                  <div className="sc-bars">
                    <div className="mini-bar">
                      <span style={{ width: `${s.needs.hunger}%`, background: 'linear-gradient(90deg,#e8b85a,#d99a3c)' }} />
                    </div>
                    <div className="mini-bar">
                      <span style={{ width: `${s.needs.hydration}%`, background: 'linear-gradient(90deg,#8fd3e8,#5aa9c6)' }} />
                    </div>
                    <div className="mini-bar">
                      <span style={{ width: `${s.needs.comfort}%`, background: 'linear-gradient(90deg,#f0a3b6,#dd8099)' }} />
                    </div>
                  </div>
                </div>
                <div className="sc-stage">{s.zone === snap.zone ? t('rail.here') : t(zoneNameKey(s.zone)).split(' ')[0]}</div>
              </button>
            ))}
          </div>
          {snap.sprouts.length >= snap.capacity && (
            <div className="panel-hint warn">
              <PixelIcon name="decor" size={12} />
              <span>{t('rail.noSpace')}</span>
            </div>
          )}
        </div>
      </div>

      {next && (
        <div className="panel panel-next">
          <div className="panel-head">
            <div className="panel-title">
              <PixelIcon name="sparkle" size={12} /> {t('rail.next')}
            </div>
          </div>
          <div className="panel-body">
            <div className="next-title">{t(next.titleKey, next.vars)}</div>
            <div className="next-desc">{t(next.descKey, next.vars)}</div>
            <button className="btn btn-gold mt-8" style={{ width: '100%' }} onClick={() => onAction(next.action)}>
              {t(next.ctaKey)}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export type RailAction =
  | { type: 'screen'; screen: 'shop' | 'map' | 'journal' | 'house' }
  | { type: 'unlock'; zone: ZoneId };

/** Exactly one next step — translation keys, not ready-made text. */
function nextStep(snap: Snapshot):
  | { titleKey: string; descKey: string; vars?: Record<string, string | number>; ctaKey: string; action: RailAction }
  | null {
  if (snap.sprouts.some((s) => s.isCrying)) {
    return { titleKey: 'next.crying.title', descKey: 'next.crying.desc', ctaKey: 'next.crying.cta', action: { type: 'screen', screen: 'journal' } };
  }
  if (snap.dew === 0) {
    return { titleKey: 'next.water.title', descKey: 'next.water.desc', ctaKey: 'next.water.cta', action: { type: 'screen', screen: 'map' } };
  }
  if (snap.berries === 0) {
    return { titleKey: 'next.berries.title', descKey: 'next.berries.desc', ctaKey: 'next.berries.cta', action: { type: 'screen', screen: 'map' } };
  }
  const nu = snap.nextUnlock;
  if (nu && snap.seeds >= nu.seeds && snap.harmony >= nu.harmony) {
    return {
      titleKey: 'next.unlock.title',
      descKey: 'next.unlock.desc',
      vars: { name: nu.name },
      ctaKey: 'next.unlock.cta',
      action: { type: 'screen', screen: 'map' },
    };
  }
  const nh = snap.nextHouseLevel;
  if (nh?.ready) {
    return {
      titleKey: 'next.house.title',
      descKey: 'next.house.desc',
      vars: { name: nh.name },
      ctaKey: 'next.house.cta',
      action: { type: 'screen', screen: 'shop' },
    };
  }
  if (snap.wood > 0) {
    return {
      titleKey: 'next.wood.title',
      descKey: 'next.wood.desc',
      vars: { n: snap.wood, coins: snap.wood * snap.woodPrice },
      ctaKey: 'next.wood.cta',
      action: { type: 'screen', screen: 'shop' },
    };
  }
  if (snap.quest && !snap.quest.done) {
    return {
      titleKey: 'quest.title',
      descKey: 'quest.task',
      vars: { title: snap.quest.title, task: snap.quest.tasks.find((t) => !t.done)?.label ?? '' },
      ctaKey: 'next.quest.cta',
      action: { type: 'screen', screen: 'journal' },
    };
  }
  return { titleKey: 'next.calm.title', descKey: 'next.calm.desc', ctaKey: 'next.calm.cta', action: { type: 'screen', screen: 'journal' } };
}
