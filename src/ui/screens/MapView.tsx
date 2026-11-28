/**
 * Garden map: each location with a preview, price and button.
 */
import type { Engine, Snapshot } from '../../game/engine';
import { PixelIcon } from '../icons';
import { ZoneThumb } from '../art';
import { useT } from '../../i18n/store';
import { zoneNameKey } from '../shared/common';

export function MapScreen({ snap, engine }: { snap: Snapshot; engine: Engine | null }) {
  const t = useT();
  return (
    <div>
      <div className="stack" style={{ gap: 10 }}>
        {snap.zoneUnlocks.map((z) => {
          const current = snap.zone === z.id;
          return (
            <div key={z.id} className={`map-zone ${z.unlocked ? 'unlocked' : 'locked'} ${current ? 'current' : ''}`}>
              <div className="row between" style={{ alignItems: 'flex-start', gap: 10 }}>
                <div style={{ flex: 1 }}>
                  <div className="mz-name">{t(zoneNameKey(z.id))}</div>
                  <div className="mz-sub">{z.subtitle}</div>
                  <div className="mz-blurb">{z.blurb}</div>
                  {z.unlocked ? (
                    <span className="mz-status">● {t('map.awake')}{current ? ' · ' + t('map.here') : ''}</span>
                  ) : (
                    <span className="mz-status">◌ {t('map.sleeping')}</span>
                  )}
                  {!z.unlocked && (
                    <div className="mz-cost">
                      <span className={z.canAfford ? '' : 'muted'}>
                        <PixelIcon name="seeds" size={10} /> {z.seeds}
                      </span>
                      <span className={z.meetsHarmony ? '' : 'muted'}>
                        <PixelIcon name="harmony" size={10} /> {z.harmony}
                      </span>
                    </div>
                  )}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-end' }}>
                  <ZoneThumb zone={z.id} size={88} locked={!z.unlocked} />
                  {z.unlocked ? (
                    <button className="btn btn-paper btn-sm" disabled={current} onClick={() => engine?.teleportToZone(z.id)}>
                      {current ? t('map.current') : t('map.travel')}
                    </button>
                  ) : (
                    <button
                      className="btn btn-primary btn-sm"
                      disabled={snap.seeds < z.seeds || snap.harmony < z.harmony}
                      onClick={() => engine?.unlockZone(z.id)}
                      title={snap.seeds < z.seeds || snap.harmony < z.harmony ? t('map.noSeeds') : t('map.wakeTitle')}
                    >
                      {t('map.wake')}
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="muted mt-12">{t('map.hint')}</div>
    </div>
  );
}
