/**
 * Journal: chapters, letters, statistics.
 */
import { useState } from 'react';
import type { Engine, Snapshot } from '../../game/engine';
import { SHOP_BY_ID, STAGE_NAMES, ZONES } from '../../game/content';
import { PixelIcon } from '../icons';
import { SproutPortrait } from '../Portrait';
import { useT } from '../../i18n/store';

export function JournalScreen({ snap, engine, onSelect }: { snap: Snapshot; engine: Engine | null; onSelect: (id: string) => void }) {
  const t = useT();
  const [tab, setTab] = useState<'chapters' | 'letters' | 'stats'>('chapters');
  const current = snap.chapters.find((c) => c.id === snap.flags.chapterSeen) ?? snap.chapters[0];
  const [chosen, setChosen] = useState(current?.id ?? snap.chapters[0]?.id);
  const active = snap.chapters.find((c) => c.id === chosen) ?? current;
  const chapterLetters = snap.chapters.filter((c) => c.claimed);

  return (
    <div>
      <div className="tabs" style={{ margin: '-16px -16px 14px', paddingTop: 0 }}>
        <button className={`tab ${tab === 'chapters' ? 'active' : ''}`} onClick={() => setTab('chapters')}>
          {t('journal.chaptersTab')}
        </button>
        <button className={`tab ${tab === 'letters' ? 'active' : ''}`} onClick={() => setTab('letters')}>
          {t('journal.lettersTab', { n: chapterLetters.length })}
        </button>
        <button className={`tab ${tab === 'stats' ? 'active' : ''}`} onClick={() => setTab('stats')}>
          {t('journal.statsTab')}
        </button>
      </div>

      {tab === 'chapters' && active && (
        <>
          <div className="chapter-tabs">
            {snap.chapters.map((c, i) => (
              <button
                key={c.id}
                className={`chapter-pill ${active.id === c.id ? 'active' : ''} ${c.claimed ? 'done' : ''}`}
                onClick={() => setChosen(c.id)}
              >
                {i + 1}. {c.title}
              </button>
            ))}
          </div>

          <div className="chapter-head">
            <div>
              <h4>{active.title.toUpperCase()}</h4>
              <p>{active.intro}</p>
            </div>
            <div className="reward-box">
              <div className="rb-label">{t('journal.reward')}</div>
              <div className="rb-value">
                <PixelIcon name="seeds" size={12} /> {active.reward.seeds}
              </div>
              {active.reward.item && <div className="muted" style={{ fontSize: 10 }}>+ {SHOP_BY_ID[active.reward.item]?.name ?? active.reward.item}</div>}
            </div>
          </div>

          <div className="stack">
            {active.tasks.map((t) => (
              <div key={t.id} className={`task-row ${t.done ? 'done' : ''}`} style={{ fontSize: 13 }}>
                <span className="task-check">{t.done ? '✓' : ''}</span>
                <span>{t.label}</span>
                <span className="task-count">
                  {t.progress}/{t.count}
                </span>
              </div>
            ))}
          </div>

          <div className="row between mt-12">
            <span className="muted">
              {t('journal.done', { a: active.tasks.filter((x) => x.done).length, b: active.tasks.length })}
            </span>
            {active.done && !active.claimed ? (
              <button
                className="btn btn-gold"
                onClick={() => {
                  engine?.claimChapter(active.id);
                  setTab('letters');
                }}
              >
                {t('journal.claim')}
              </button>
            ) : active.claimed ? (
              <span className="tag gold">{t('journal.claimed')}</span>
            ) : (
              <span className="muted">{t('journal.keepTending')}</span>
            )}
          </div>

          {snap.daily && (
            <>
              <hr className="hairline" />
              <div className="row between">
                <div style={{ fontFamily: 'var(--font-pixel)', fontSize: 8, color: '#4a3d27' }}>{t('journal.daily')}</div>
                <span className="muted">
                  {snap.daily.tasks.filter((t) => t.done).length}/{snap.daily.tasks.length}
                </span>
              </div>
              <div className="stack mt-8">
                {snap.daily.tasks.map((t) => (
                  <div key={t.def.id} className={`task-row ${t.done ? 'done' : ''}`} style={{ fontSize: 13 }}>
                    <span className="task-check">{t.done ? '✓' : ''}</span>
                    <span>{t.def.label}</span>
                    <span className="task-count">
                      {t.progress}/{t.def.count}
                    </span>
                  </div>
                ))}
              </div>
              {snap.daily.allDone && !snap.daily.rewardClaimed ? (
                <button className="btn btn-gold mt-8" onClick={() => engine?.claimDaily()}>
                  {t('journal.dailyClaim')}
                </button>
              ) : snap.daily.rewardClaimed ? (
                <div className="muted mt-8">{t('journal.dailyDone')}</div>
              ) : (
                <div className="muted mt-8">{t('journal.dailyHint')}</div>
              )}
            </>
          )}
        </>
      )}

      {tab === 'letters' && (
        <div className="stack">
          {chapterLetters.length === 0 && <div className="empty-note">{t('journal.noLetters')}</div>}
          {chapterLetters.map((c) => (
            <div key={c.id} className="chapter-head" style={{ alignItems: 'flex-start' }}>
              <div>
                <h4>{c.title.toUpperCase()}</h4>
                <p style={{ whiteSpace: 'pre-wrap' }}>{c.letter}</p>
                <div className="letter-from">{t('journal.willow')}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'stats' && (
        <div className="stack">
          <div className="chapter-head">
            <div>
              <h4>{t('journal.memTitle')}</h4>
              <p>{t('journal.memDesc')}</p>
            </div>
          </div>
          <div className="row" style={{ flexWrap: 'wrap', gap: 8 }}>
            {[
              [t('journal.stat.day'), snap.day],
              [t('journal.stat.harmony'), snap.harmony],
              [t('journal.stat.children'), snap.sprouts.length],
              [t('journal.stat.blooms'), snap.stats.blooms],
              [t('journal.stat.feeds'), snap.stats.feeds],
              [t('journal.stat.waters'), snap.stats.waters],
              [t('journal.stat.talks'), snap.stats.talks],
              [t('journal.stat.cuddles'), snap.stats.cuddles],
              [t('journal.stat.plays'), snap.stats.plays],
              [t('journal.stat.stories'), snap.stats.stories],
              [t('journal.stat.soothed'), snap.stats.soothed],
              [t('journal.stat.coins'), snap.coins],
            ].map(([label, val]) => (
              <div key={label as string} className="bond-cell" style={{ minWidth: 108, flex: '0 0 auto' }}>
                <div className="bc-label">{label}</div>
                <div className="bc-value">{val as number}</div>
              </div>
            ))}
          </div>
          <hr className="hairline" />
          <div style={{ fontFamily: 'var(--font-pixel)', fontSize: 8, color: '#4a3d27', marginBottom: 8 }}>{t('journal.yourChildren')}</div>
          <div className="stack">
            {snap.sprouts.map((s) => (
              <button key={s.id} className="sprout-card" onClick={() => onSelect(s.id)} style={{ gridTemplateColumns: '40px 1fr auto' }}>
                <div className="sc-avatar" style={{ width: 40, height: 40 }}>
                  <SproutPortrait id={s.id} mood={s.mood} size={36} stage={s.stage} />
                </div>
                <div>
                  <div className="sc-name">{s.name}</div>
                  <div className="sc-mood">
                    {STAGE_NAMES[s.stage]} · {t('care.heart').toLowerCase()} {Math.round(s.heart)} · {t('care.trust').toLowerCase()} {Math.round(s.trust)}
                  </div>
                </div>
                <span className="muted">{ZONES[s.zone]?.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
