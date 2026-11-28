/**
 * Settings and help.
 */
import type { Engine, Snapshot } from '../../game/engine';
import { LOCALES } from '../../i18n/types';
import { getLocale, setLocale, useT } from '../../i18n/store';

export function SettingsScreen({ snap, engine, onHelp }: { snap: Snapshot; engine: Engine | null; onHelp: () => void }) {
  const t = useT();
  const locale = getLocale();
  const rows: { key: keyof Snapshot['settings']; nameKey: string; descKey: string }[] = [
    { key: 'music', nameKey: 'settings.music', descKey: 'settings.musicDesc' },
    { key: 'sfx', nameKey: 'settings.sfx', descKey: 'settings.sfxDesc' },
    { key: 'gentle', nameKey: 'settings.gentle', descKey: 'settings.gentleDesc' },
    { key: 'hints', nameKey: 'settings.hints', descKey: 'settings.hintsDesc' },
  ];
  return (
    <div>
      <div className="settings-row">
        <div>
          <div className="sr-name">{t('settings.language')}</div>
          <div className="sr-desc">{t('settings.languageDesc')}</div>
        </div>
        <div className="lang-switch">
          {LOCALES.map((l) => (
            <button
              key={l.id}
              className={`lang-btn ${locale === l.id ? 'active' : ''}`}
              onClick={() => setLocale(l.id)}
              title={l.label}
            >
              {l.short}
            </button>
          ))}
        </div>
      </div>
      {rows.map((r) => (
        <div key={r.key} className="settings-row">
          <div>
            <div className="sr-name">{t(r.nameKey)}</div>
            <div className="sr-desc">{t(r.descKey)}</div>
          </div>
          <button
            className={`switch ${snap.settings[r.key] ? 'on' : ''}`}
            onClick={() => engine?.setSetting(r.key, !snap.settings[r.key])}
            aria-label={t(r.nameKey)}
          />
        </div>
      ))}
      <hr className="hairline" />
      <div className="stack">
        <button className="btn btn-paper" onClick={onHelp}>
          {t('settings.help')}
        </button>
        <button className="btn btn-paper" onClick={() => engine?.save()}>
          {t('settings.save')}
        </button>
        <button
          className="btn btn-ghost"
          style={{ color: '#5a4530', borderColor: '#b39a6f', background: 'rgba(160,120,80,0.1)' }}
          onClick={() => {
            if (confirm(t('settings.resetConfirm'))) engine?.resetSave();
          }}
        >
          {t('settings.reset')}
        </button>
        <div className="muted center">{t('settings.localOnly')}</div>
      </div>
    </div>
  );
}

export function HelpScreen() {
  const t = useT();
  const items: [string, string][] = [
    [t('help.controls'), t('help.controlsDesc')],
    [t('help.care'), t('help.careDesc')],
    [t('help.talk'), t('help.talkDesc')],
    [t('help.growth'), t('help.growthDesc')],
    [t('help.shop'), t('help.shopDesc')],
    [t('help.wood'), t('help.woodDesc')],
  ];
  return (
    <div className="stack">
      <div className="chapter-head">
        <div>
          <h4>{t('help.keeperTitle')}</h4>
          <p>{t('help.keeperDesc')}</p>
        </div>
      </div>
      {items.map(([title, body]) => (
        <div key={title} className="chapter-head" style={{ padding: 11 }}>
          <div>
            <h4>{title.toUpperCase()}</h4>
            <p>{body}</p>
          </div>
        </div>
      ))}
      <div className="chapter-head">
        <div>
          <h4>{t('help.noFail')}</h4>
          <p>{t('help.noFailDesc')}</p>
        </div>
      </div>
    </div>
  );
}
