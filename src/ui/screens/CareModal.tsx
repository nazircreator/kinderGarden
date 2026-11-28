/**
 * Child care sheet: portrait, needs, bonds and actions.
 */
import type { Snapshot } from '../../game/engine';
import type { ActionId } from '../../game/types';
import { PERSONALITY_LABEL, SPROUT_BY_ID, STAGE_NAMES, ZONES } from '../../game/content';
import { PixelIcon } from '../icons';
import { SproutPortrait } from '../Portrait';
import { actionDefs, growthPct, needMeta } from '../shared/common';
import { useT } from '../../i18n/store';
import { zoneNameKey } from '../shared/common';

export function CareModal({
  sprout,
  snap,
  onClose,
  onAction,
  onTalk,
  onTuck,
}: {
  sprout: NonNullable<Snapshot['sprouts'][number]>;
  snap: Snapshot;
  onClose: () => void;
  onAction: (a: ActionId) => void;
  onTalk: () => void;
  onTuck: () => void;
}) {
  const t = useT();
  const def = SPROUT_BY_ID[sprout.id];
  const mood = sprout.mood;
  const hasBerries = snap.berries > 0;
  const hasWater = snap.dew > 0;
  const actions = actionDefs.filter((a) => (a.id === 'soothe' ? sprout.isCrying || sprout.calm < 45 : true));

  return (
    <div className="scrim" onPointerDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal care-modal" role="dialog" aria-label={`${t('care.title', { name: sprout.name })}`}>
        <div className="modal-head">
          <div>
            <div className="modal-title">{t('care.title', { name: sprout.name.toUpperCase() })}</div>
            <div className="modal-sub">
              {PERSONALITY_LABEL[def.personality]} · {STAGE_NAMES[sprout.stage]} · {t(zoneNameKey(sprout.zone))}
            </div>
          </div>
          <button className="modal-close" onClick={onClose} aria-label={t('screen.close')}>
            <PixelIcon name="close" size={13} />
          </button>
        </div>

        <div className="modal-body">
          <div className="care-sheet">
            <div className="care-portrait">
              <div className={`portrait-frame mood-${mood}`}>
                <SproutPortrait id={sprout.id} mood={sprout.asleep ? 'asleep' : mood} size={168} stage={sprout.stage} />
              </div>
              <div className="name-plate">
                <h3>{sprout.name}</h3>
                <div className="np-sub">
                  {sprout.moodLabel} · {STAGE_NAMES[sprout.stage]}
                </div>
                <div className="tag-row">
                  <span className="tag">{PERSONALITY_LABEL[def.personality]}</span>
                  <span className="tag gold">♥ {Math.round(sprout.heart)}</span>
                </div>
              </div>
              {sprout.asleep && <div className="center muted">{t('care.asleepNote')}</div>}
            </div>

            <div className="care-main">
              <div className="speech">
                {sprout.asleep ? t('care.asleepLine', { name: sprout.name }) : def.blurb}
              </div>

              <div className="needs-grid">
                {needMeta.map((n) => {
                  const val = sprout.needs[n.key];
                  return (
                    <div key={n.key} className={`need-card ${val < 25 ? 'critical' : ''}`}>
                      <div className="nc-top">
                        <PixelIcon name={n.icon} size={12} />
                        {t(n.labelKey)}
                        <span className="val">{Math.round(val)}%</span>
                      </div>
                      <div className="bar">
                        <span style={{ width: `${val}%`, background: n.color }} />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="bond-row">
                <div className="bond-cell">
                  <div className="bc-label">
                    <PixelIcon name="heart" size={10} /> {t('care.heart')}
                  </div>
                  <div className="bc-value">{Math.round(sprout.heart)}</div>
                </div>
                <div className="bond-cell">
                  <div className="bc-label">
                    <PixelIcon name="calm" size={10} /> {t('care.calm')}
                  </div>
                  <div className="bc-value">{Math.round(sprout.calm)}</div>
                </div>
                <div className="bond-cell">
                  <div className="bc-label">
                    <PixelIcon name="trust" size={10} /> {t('care.trust')}
                  </div>
                  <div className="bc-value">{Math.round(sprout.trust)}</div>
                </div>
              </div>

              <div className="growth-strip">
                <span className="gs-label">{t('care.growth')}</span>
                <span className="gs-track">
                  <span style={{ width: `${growthPct(sprout.stage, sprout.gap.nextStage)}%` }} />
                </span>
                <span className="gs-val">
                  {sprout.stage >= 3 ? t('care.bloomed') : `${Math.round(growthPct(sprout.stage, sprout.gap.nextStage))}%`}
                </span>
              </div>

              <div>
                <div className="actions-label">{t('care.needs')}</div>
                <div className="action-grid">
                  {actions.map((a) => {
                    const isPrimary = a.id === 'talk';
                    const isSoothe = a.id === 'soothe' && sprout.isCrying;
                    return (
                      <button
                        key={a.id}
                        className={`action-btn ${isPrimary ? 'primary' : ''} ${isSoothe ? 'soothe' : ''}`}
                        onClick={() => (a.id === 'talk' ? onTalk() : a.id === 'tuckin' ? onTuck() : onAction(a.id))}
                        disabled={a.id === 'feed' && !hasBerries ? true : a.id === 'water' && !hasWater ? true : false}
                        title={
                          a.id === 'feed' && !hasBerries
                            ? t('care.noBerries')
                            : a.id === 'water' && !hasWater
                              ? t('care.noWater')
                              : undefined
                        }
                      >
                        <span className="ab-key">{a.key}</span>
                        <PixelIcon name={a.icon} size={18} />
                        <span className="ab-name">{t(a.labelKey)}</span>
                      </button>
                    );
                  })}
                  <button className="action-btn" onClick={onTuck}>
                    <span className="ab-key">N</span>
                    <PixelIcon name={sprout.asleep ? 'energy' : 'tuckin'} size={18} />
                    <span className="ab-name">{sprout.asleep ? t('care.wake') : t('care.tuckin')}</span>
                  </button>
                </div>
              </div>

              <div className="row between" style={{ fontSize: 11, fontWeight: 700, color: '#8a7753' }}>
                <span>{t('care.talks', { n: sprout.talksToday })}</span>
                <span>{t('care.stories', { n: sprout.storiesToday })}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
