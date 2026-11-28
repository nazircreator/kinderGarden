/**
 * Top bar: only what matters — day, coins, wood and a few buttons.
 * Everything secondary moved into menus so it does not distract from the children.
 */
import type { Snapshot } from '../../game/engine';
import { PixelIcon } from '../icons';
import { WeatherIcon } from '../art';
import { useT } from '../../i18n/store';
import { zoneNameKey } from '../shared/common';

export type ScreenId = 'journal' | 'map' | 'shop' | 'settings' | 'help' | 'arcade' | 'house';

export function Hud({
  snap,
  onOpen,
  onOpenShop,
}: {
  snap: Snapshot;
  onOpen: (m: ScreenId) => void;
  onOpenShop: () => void;
}) {
  const t = useT();
  const claimable = snap.chapters.filter((c) => c.done && !c.claimed).length;
  const dailyDone = snap.daily?.allDone && !snap.daily.rewardClaimed;
  const crying = snap.sprouts.filter((s) => s.isCrying).length;
  const badges = claimable + (dailyDone ? 1 : 0);

  return (
    <header className="hud">
      <div className="hud-brand">
        <div className="brand-mark">
          <PixelIcon name="growth" size={18} />
        </div>
        <div className="brand-text">
          <div className="brand-title">{t('game.title')}</div>
          <div className="brand-sub">{t(zoneNameKey(snap.zone))}</div>
        </div>
      </div>

      <div className="hud-chips">
        <div className="chip chip-day">
          <span className="chip-day-num">{t('hud.day', { n: snap.day })}</span>
          <span className="chip-sub">{snap.clockLabel}</span>
        </div>
        <div className="chip">
          <PixelIcon name="seeds" size={13} />
          <b>{snap.coins}</b>
          <span className="chip-sub">{t('hud.coins')}</span>
        </div>
        <div className="chip">
          <PixelIcon name="decor" size={13} />
          <b>{snap.wood}</b>
          <span className="chip-sub">{t('hud.wood')}</span>
        </div>
        <div className="chip chip-soft">
          <PixelIcon name="harmony" size={13} />
          <b>{snap.harmony}</b>
        </div>
        <div className="chip chip-soft">
          <WeatherIcon weather={snap.weather} size={13} />
        </div>
        {crying > 0 && (
          <div className="chip chip-alert" title={t('rail.cryingHint')}>
            <PixelIcon name="heart" size={13} />
            <b>{crying}</b>
            <span className="chip-sub">{t('hud.crying')}</span>
          </div>
        )}
      </div>

      <div className="hud-actions">
        <button className="icon-btn icon-btn-main" onClick={onOpenShop} title={t('hud.shop')}>
          <PixelIcon name="seedbag" size={17} />
        </button>
        {snap.arcadeUnlocked && (
          <button className="icon-btn" onClick={() => onOpen('arcade')} title={t('hud.arcade')}>
            <PixelIcon name="play" size={16} />
          </button>
        )}
        <button className={`icon-btn ${badges ? 'badged' : ''}`} onClick={() => onOpen('journal')} title={t('hud.journal')}>
          <PixelIcon name="journal" size={16} />
          {badges > 0 && <span className="badge">{badges}</span>}
        </button>
        <button className="icon-btn" onClick={() => onOpen('map')} title={t('hud.map')}>
          <PixelIcon name="map" size={16} />
        </button>
        <button className="icon-btn" onClick={() => onOpen('settings')} title={t('hud.settings')}>
          <PixelIcon name="menu" size={16} />
        </button>
      </div>
    </header>
  );
}
