/**
 * One shop: buying, selling and trading in a single window.
 *
 * Buying, selling wood and upgrades used to live in different screens.
 * Now they are all here, in four clear tabs.
 */
import { useState } from 'react';
import type { Engine, Snapshot } from '../../game/engine';
import { SHOP_BY_ID, SHOP_ITEMS } from '../../game/content';
import type { ShopItem } from '../../game/types';
import { PixelIcon } from '../icons';
import { DecorPreview } from '../art';
import { useT } from '../../i18n/store';

type Tab = 'buy' | 'sell' | 'trade' | 'upgrades';

export function ShopScreen({ snap, engine }: { snap: Snapshot; engine: Engine | null }) {
  const t = useT();
  const [tab, setTab] = useState<Tab>('buy');
  return (
    <div className="shop-screen">
      <div className="shop-tabs">
        <button className={`shop-tab ${tab === 'buy' ? 'active' : ''}`} onClick={() => setTab('buy')}>
          <PixelIcon name="seedbag" size={14} /> {t('shop.buy')}
        </button>
        <button className={`shop-tab ${tab === 'sell' ? 'active' : ''}`} onClick={() => setTab('sell')}>
          <PixelIcon name="coins" size={14} /> {t('shop.sell')}
        </button>
        <button className={`shop-tab ${tab === 'trade' ? 'active' : ''}`} onClick={() => setTab('trade')}>
          <PixelIcon name="sparkle" size={14} /> {t('shop.trade')}
        </button>
        <button className={`shop-tab ${tab === 'upgrades' ? 'active' : ''}`} onClick={() => setTab('upgrades')}>
          <PixelIcon name="harmony" size={14} /> {t('shop.upgrades')}
        </button>
      </div>

      <div className="shop-wallet">
        <span className="wallet-chip">
          <PixelIcon name="coins" size={12} /> {t('shop.wallet.coins', { n: snap.coins })}
        </span>
        <span className="wallet-chip">
          <PixelIcon name="growth" size={12} /> {t('shop.wallet.seeds', { n: snap.seeds })}
        </span>
        <span className="wallet-chip">
          <PixelIcon name="berries" size={12} /> {t('shop.wallet.berries', { n: snap.berries })}
        </span>
        <span className="wallet-chip">
          <PixelIcon name="decor" size={12} /> {t('shop.wallet.wood', { n: snap.wood })}
        </span>
      </div>

      {tab === 'buy' && <BuyTab snap={snap} engine={engine} />}
      {tab === 'sell' && <SellTab snap={snap} engine={engine} />}
      {tab === 'trade' && <TradeTab snap={snap} engine={engine} />}
      {tab === 'upgrades' && <UpgradeTab snap={snap} engine={engine} />}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Buy                                                                 */
/* ------------------------------------------------------------------ */

const CATEGORIES = [
  { id: 'all', label: 'shop.all' },
  { id: 'cosy', label: 'shop.cosy' },
  { id: 'garden', label: 'shop.garden' },
  { id: 'pantry', label: 'shop.pantry' },
] as const;

function BuyTab({ snap, engine }: { snap: Snapshot; engine: Engine | null }) {
  const t = useT();
  const [cat, setCat] = useState<string>('all');
  const items = SHOP_ITEMS.filter((i) => cat === 'all' || i.category === cat);
  return (
    <div>
      <div className="shop-filters">
        {CATEGORIES.map((c) => (
          <button key={c.id} className={`shop-filter ${cat === c.id ? 'active' : ''}`} onClick={() => setCat(c.id)}>
            {t(c.label)}
          </button>
        ))}
      </div>
      <div className="shop-grid">
        {items.map((item) => (
          <ShopCard key={item.id} item={item} snap={snap} engine={engine} />
        ))}
      </div>
    </div>
  );
}

function ShopCard({ item, snap, engine }: { item: ShopItem; snap: Snapshot; engine: Engine | null }) {
  const t = useT();
  const owned = snap.owned[item.id] ?? 0;
  const affordable = snap.coins >= item.price;
  return (
    <div className="shop-card">
      {owned > 0 && <span className="owned-chip">×{owned}</span>}
      <div className="shop-art">
        <DecorPreview kind={item.kind} size={56} />
      </div>
      <div className="shop-name">{item.name}</div>
      <div className="shop-desc">{item.description}</div>
      <div className="shop-meta">
        <span className="price">
          <PixelIcon name="seeds" size={11} /> {item.price}
        </span>
        <span className="harmony-pip">
          <PixelIcon name="harmony" size={9} /> +{item.harmony}
        </span>
      </div>
      <div className="shop-actions">
        <button className="btn btn-paper btn-sm" disabled={!affordable} onClick={() => engine?.buyItem(item.id)}>
          {t('shop.buyBtn')}
        </button>
        <button
          className="btn btn-primary btn-sm"
          disabled={owned <= 0 && !affordable}
          onClick={() => {
            if (owned > 0) engine?.selectPlacement(item.id);
            else if (engine?.buyItem(item.id)) engine?.selectPlacement(item.id);
          }}
        >
          {owned > 0 ? t('shop.placeBtn') : t('shop.buyPlaceBtn')}
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Sell                                                                */
/* ------------------------------------------------------------------ */

function SellTab({ snap, engine }: { snap: Snapshot; engine: Engine | null }) {
  const t = useT();
  const decorTotal = snap.decor.reduce((a, d) => a + Math.floor((SHOP_BY_ID[d.itemId]?.price ?? 0) * 0.6), 0);
  return (
    <div className="stack">
      <div className="sell-hero">
        <div className="sell-hero-title">{t('shop.sell.wood', { n: snap.wood })}</div>
        <div className="muted">{t('shop.sell.woodDesc', { price: snap.woodPrice, total: snap.wood * snap.woodPrice })}</div>
        <div className="sell-actions">
          <button className="btn btn-primary" disabled={snap.wood <= 0} onClick={() => engine?.sellWood()}>
            {t('shop.sell.allWood')}
          </button>
          <button className="btn btn-paper btn-sm" disabled={snap.wood < 10} onClick={() => engine?.sellWoodAmount(10)}>
            10
          </button>
          <button className="btn btn-paper btn-sm" disabled={snap.wood < 50} onClick={() => engine?.sellWoodAmount(50)}>
            50
          </button>
        </div>
      </div>

      <div className="sell-hero">
        <div className="sell-hero-title">{t('shop.sell.berries', { n: snap.berries })}</div>
        <div className="muted">{t('shop.sell.berriesDesc')}</div>
        <div className="sell-actions">
          <button
            className="btn btn-paper btn-sm"
            disabled={snap.berries <= 0}
            onClick={() => engine?.sellBerries(Math.min(snap.berries, 5))}
          >
            {t('shop.sell.some', { n: 5 })}
          </button>
          <button className="btn btn-paper btn-sm" disabled={snap.berries <= 0} onClick={() => engine?.sellBerries(snap.berries)}>
            {t('shop.sell.all')}
          </button>
        </div>
      </div>

      <div className="sell-hero">
        <div className="sell-hero-title">{t('shop.sell.decor', { n: snap.decor.length })}</div>
        <div className="muted">{t('shop.sell.decorDesc', { n: decorTotal })}</div>
        {snap.decor.length === 0 && <div className="empty-note">{t('shop.sell.decorEmpty')}</div>}
        <div className="sell-decor-list">
          {snap.decor.map((d) => {
            const item = SHOP_BY_ID[d.itemId];
            if (!item) return null;
            return (
              <button key={d.uid} className="sell-decor" onClick={() => engine?.sellDecor(d.uid)} title={t('shop.sell.removeTitle')}>
                <span className="sd-name">{item.name}</span>
                <span className="sd-back">{t('shop.sell.back', { n: Math.floor(item.price * 0.6) })}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Trade                                                               */
/* ------------------------------------------------------------------ */

function TradeTab({ snap, engine }: { snap: Snapshot; engine: Engine | null }) {
  const t = useT();
  return (
    <div className="stack">
      <div className="panel-hint">
        <PixelIcon name="sparkle" size={12} />
        <span>{t('shop.trade.title')}</span>
      </div>

      <div className="trade-grid">
        <div className="trade-card">
          <div className="trade-title">
            <PixelIcon name="seeds" size={13} /> {t('shop.trade.coinsToSeeds')}
          </div>
          <div className="trade-desc">{t('shop.trade.coinsToSeedsDesc')}</div>
          <div className="trade-row">
            <button className="btn btn-paper btn-sm" disabled={snap.coins < 10} onClick={() => engine?.buySeeds(10)}>
              {t('shop.trade.plusSeeds', { n: 10 })}
            </button>
            <button className="btn btn-paper btn-sm" disabled={snap.coins < 50} onClick={() => engine?.buySeeds(50)}>
              {t('shop.trade.plusSeeds', { n: 50 })}
            </button>
          </div>
        </div>

        <div className="trade-card">
          <div className="trade-title">
            <PixelIcon name="berries" size={13} /> {t('shop.trade.seedsToCoins')}
          </div>
          <div className="trade-desc">{t('shop.trade.seedsToCoinsDesc')}</div>
          <div className="trade-row">
            <button className="btn btn-paper btn-sm" disabled={snap.seeds < 30} onClick={() => engine?.sellSeeds(30)}>
              {t('shop.trade.minusSeeds', { n: 30 })}
            </button>
            <button className="btn btn-paper btn-sm" disabled={snap.seeds < 90} onClick={() => engine?.sellSeeds(90)}>
              {t('shop.trade.minusSeeds', { n: 90 })}
            </button>
          </div>
        </div>

        <div className="trade-card">
          <div className="trade-title">
            <PixelIcon name="decor" size={13} /> {t('shop.trade.woodToBerries')}
          </div>
          <div className="trade-desc">{t('shop.trade.woodToBerriesDesc')}</div>
          <div className="trade-row">
            <button className="btn btn-paper btn-sm" disabled={snap.wood < 10} onClick={() => engine?.tradeWoodForBerries(10)}>
              {t('shop.trade.woodN', { n: 10 })}
            </button>
            <button className="btn btn-paper btn-sm" disabled={snap.wood < 30} onClick={() => engine?.tradeWoodForBerries(30)}>
              {t('shop.trade.woodN', { n: 30 })}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Upgrades                                                            */
/* ------------------------------------------------------------------ */

function UpgradeTab({ snap, engine }: { snap: Snapshot; engine: Engine | null }) {
  const t = useT();
  return (
    <div>
      <div className="panel-hint">
        <PixelIcon name="harmony" size={12} />
        <span>{t('shop.upgrades.hint')}</span>
      </div>
      <div className="upgrade-grid">
        {UPGRADES_FOR_SHOP(snap).map(({ id, name, description, cost, kind, owned, affordable }) => (
          <div key={id} className={`upgrade-card ${owned ? 'owned' : ''}`}>
            <div className="uc-kind">
              {kind === 'room' ? t('shop.upgrade.type.room') : kind === 'garden' ? t('shop.upgrade.type.garden') : t('shop.upgrade.type.house')}
            </div>
            <div className="uc-name">{name}</div>
            <div className="uc-desc">{description}</div>
            <div className="uc-foot">
              <span className="price">
                <PixelIcon name="seeds" size={11} /> {cost}
              </span>
              {owned ? (
                <span className="tag gold">{t('shop.upgrade.owned')}</span>
              ) : (
                <button className="btn btn-primary btn-sm" disabled={!affordable} onClick={() => engine?.applyUpgrade(id)}>
                  {affordable ? t('shop.upgrade.build') : t('shop.upgrade.noMoney')}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function UPGRADES_FOR_SHOP(snap: Snapshot) {
  return UPGRADE_LIST.map((u) => {
    const owned = snap.upgrades.includes(u.id);
    const affordable = snap.coins >= u.cost;
    return {
      id: u.id,
      name: u.name,
      description: u.description,
      cost: u.cost,
      kind: u.kind,
      owned,
      affordable,
      needs: null as string | null,
      short: !affordable && !owned ? `−${u.cost - snap.coins}` : null,
    };
  });
}

import { UPGRADES as UPGRADE_LIST } from '../../game/content';
