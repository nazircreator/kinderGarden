/**
 * The home: level, rooms and rebuilding.
 *
 * Wood and upgrades live in the shop; here we keep the important part —
 * where we live and how much room there is.
 */
import type { Engine, Snapshot } from '../../game/engine';
import { HOUSE_LEVELS, ROOM_INFO } from '../../game/content';
import type { RoomId } from '../../game/types';
import { PixelIcon } from '../icons';
import { HouseThumb } from '../art';
import { useT } from '../../i18n/store';

export function HouseScreen({ snap, engine }: { snap: Snapshot; engine: Engine | null }) {
  const t = useT();
  const level = HOUSE_LEVELS[snap.houseLevel - 1];
  const next = snap.nextHouseLevel;
  return (
    <div>
      <div className="house-hero">
        <div className="hh-art">
          <HouseThumb level={snap.houseLevel} size={132} />
        </div>
        <div className="hh-info">
          <div className="hh-name">{level.name}</div>
          <div className="hh-blurb">{level.blurb}</div>
          <div className="hh-stats">
            <span className="hh-stat">
              <PixelIcon name="growth" size={12} /> {t('house.children', { n: snap.sprouts.length, cap: snap.capacity })}
            </span>
            <span className="hh-stat">
              <PixelIcon name="heart" size={12} /> {t('house.cozy', { n: snap.quality })}
            </span>
            <span className="hh-stat">
              <PixelIcon name="seeds" size={12} /> {t('house.coins', { n: snap.coins })}
            </span>
          </div>
        </div>
      </div>

      {next ? (
        <div className="upgrade-next">
          <div className="un-top">
            <div>
              <div className="un-title">{t('house.nextLevel', { name: next.name })}</div>
              <div className="un-desc">{HOUSE_LEVELS[next.level - 1].blurb}</div>
            </div>
            <div className="un-cost">
              <PixelIcon name="seeds" size={12} /> {next.cost}
            </div>
          </div>
          <div className="un-track">
            <span style={{ width: `${Math.min(100, (snap.coins / Math.max(1, next.cost)) * 100)}%` }} />
          </div>
          <button className="btn btn-gold" style={{ width: '100%', marginTop: 9 }} disabled={!next.ready} onClick={() => engine?.upgradeHouse()}>
            {next.ready ? t('house.rebuild') : next.missing}
          </button>
        </div>
      ) : (
        <div className="panel-hint mt-12">
          <PixelIcon name="harmony" size={12} />
          <span>{t('house.maxed')}</span>
        </div>
      )}

      <hr className="hairline" />
      <div style={{ fontFamily: 'var(--font-pixel)', fontSize: 8, color: '#4a3d27', marginBottom: 8 }}>{t('house.roomsTitle')}</div>
      <div className="room-grid">
        {(Object.keys(ROOM_INFO) as RoomId[]).map((r) => {
          const has = snap.rooms.includes(r);
          return (
            <div key={r} className={`room-cell ${has ? 'has' : ''}`}>
              <div className="rc-name">{ROOM_INFO[r].name}</div>
              <div className="rc-blurb">{has ? ROOM_INFO[r].blurb : t('house.room.notBuilt')}</div>
              <span className={`rc-tag ${has ? 'on' : ''}`}>{has ? t('house.room.has') : t('house.room.no')}</span>
            </div>
          );
        })}
      </div>
      <div className="muted mt-8">{t('house.roomsHint')}</div>
    </div>
  );
}
