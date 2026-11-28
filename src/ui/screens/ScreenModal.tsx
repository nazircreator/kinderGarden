/**
 * One window for every screen: title, tab screens and content.
 */
import type { Engine, Snapshot } from '../../game/engine';
import { PixelIcon } from '../icons';
import { JournalScreen } from './Journal';
import { MapScreen } from './MapView';
import { ShopScreen } from './Shop';
import { HouseScreen } from './House';
import { HelpScreen, SettingsScreen } from './Settings';
import { ArcadeHub } from '../arcade';
import { useT } from '../../i18n/store';

export type ScreenId = 'journal' | 'map' | 'shop' | 'settings' | 'help' | 'arcade' | 'house';

const TITLE_KEYS: Record<ScreenId, string> = {
  journal: 'screen.journal',
  map: 'screen.map',
  shop: 'screen.shop',
  settings: 'screen.settings',
  help: 'screen.help',
  arcade: 'screen.arcade',
  house: 'screen.house',
};

const SUB_KEYS: Record<ScreenId, string> = {
  journal: 'screen.journal.sub',
  map: 'screen.map.sub',
  shop: 'screen.shop.sub',
  settings: 'screen.settings.sub',
  help: 'screen.help.sub',
  arcade: 'screen.arcade.sub',
  house: 'screen.house.sub',
};

function subVars(screen: ScreenId, snap: Snapshot): Record<string, string | number> {
  if (screen === 'shop') return { coins: snap.coins, seeds: snap.seeds, wood: snap.wood };
  if (screen === 'house') return { house: snap.houseName, quality: snap.quality };
  return {};
}

export function ScreenModal({
  screen,
  snap,
  engine,
  onClose,
  onSelectChild,
  onPlayGame,
}: {
  screen: ScreenId;
  snap: Snapshot;
  engine: Engine | null;
  onClose: () => void;
  onSelectChild: (id: string) => void;
  onPlayGame: (id: string) => void;
}) {
  const t = useT();
  const body = (() => {
    switch (screen) {
      case 'journal':
        return <JournalScreen snap={snap} engine={engine} onSelect={onSelectChild} />;
      case 'map':
        return <MapScreen snap={snap} engine={engine} />;
      case 'shop':
        return <ShopScreen snap={snap} engine={engine} />;
      case 'house':
        return <HouseScreen snap={snap} engine={engine} />;
      case 'settings':
        return <SettingsScreen snap={snap} engine={engine} onHelp={() => {}} />;
      case 'help':
        return <HelpScreen />;
      case 'arcade':
        return (
          <ArcadeHub
            miniGames={snap.miniGames ?? {}}
            seeds={snap.seeds}
            onClose={onClose}
            onPlay={(id) => {
              onClose();
              onPlayGame(id);
            }}
          />
        );
      default:
        return null;
    }
  })();

  // The arcade draws its own header; the rest share this one.
  if (screen === 'arcade') {
    return (
      <div className="screen-overlay" onPointerDown={(e) => e.target === e.currentTarget && onClose()}>
        <div className="screen-modal screen-modal-bare">{body}</div>
      </div>
    );
  }

  return (
    <div className="screen-overlay" onPointerDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="screen-modal" role="dialog" aria-label={t(TITLE_KEYS[screen])}>
        <div className="screen-head">
          <div>
            <div className="screen-title">{t(TITLE_KEYS[screen]).toUpperCase()}</div>
            <div className="screen-sub">{t(SUB_KEYS[screen], subVars(screen, snap))}</div>
          </div>
          <button className="screen-close" onClick={onClose} aria-label={t('screen.close')}>
            <PixelIcon name="close" size={14} />
          </button>
        </div>
        <div className="screen-body">{body}</div>
      </div>
    </div>
  );
}
