/**
 * Small overlays: breathing, tutorial, mobile controls, title screen.
 */
import { useEffect, useRef, useState } from 'react';
import type { Engine, Snapshot } from '../../game/engine';
import { TUTORIAL } from '../../game/dialogue';
import { PixelIcon } from '../icons';
import { SproutPortrait } from '../Portrait';
import { useT } from '../../i18n/store';

export function TutorialCard({ snap, onDismiss }: { snap: Snapshot; onDismiss: () => void }) {
  const tr = useT();
  const step = Math.min(TUTORIAL.length - 1, snap.tutorialStep);
  const current = TUTORIAL[step];
  return (
    <div className="tutorial-card">
      <div className="row between">
        <span className="tc-step">
          {tr('tutorial.step', { n: step + 1, total: TUTORIAL.length })}
        </span>
        <button className="panel-link" onClick={onDismiss}>
          {tr('tutorial.close')}
        </button>
      </div>
      <h4>{current.title.toUpperCase()}</h4>
      <p>{current.body}</p>
      <div className="tc-hint">
        <PixelIcon name="growth" size={10} /> {current.hint}
      </div>
    </div>
  );
}

export function BreathOverlay({ breath, onClose }: { breath: Snapshot['breath']; onClose: () => void }) {
  const t = useT();
  const scale =
    breath.phase === 'in'
      ? 0.72 + Math.min(1, (breath.progress % 2.4) / 2.4) * 0.4
      : breath.phase === 'hold'
        ? 1.12
        : 1.08;
  const phaseText = breath.phase === 'in' ? t('breath.in') : breath.phase === 'hold' ? t('breath.hold') : t('breath.out');
  const cycle = Math.floor(breath.progress / 6);
  return (
    <div className="breath-overlay">
      <div className="breath-ring">
        <div className="breath-circle" style={{ transform: `scale(${scale})` }} />
        <div className="breath-circle" style={{ transform: `scale(${scale * 0.7})`, opacity: 0.5 }} />
        <div className="breath-inner">
          <div className="breath-phase">{phaseText.toUpperCase()}</div>
          <div className="breath-count">{t('breath.count', { n: cycle + 1 })}</div>
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: 24 }}>
        <button className="btn btn-ghost btn-sm" onClick={onClose}>
          {t('breath.finish')}
        </button>
      </div>
    </div>
  );
}

export function MobileControls({ engine, snap }: { engine: Engine | null; snap: Snapshot }) {
  const t = useT();
  const holdRef = useRef<{ x: number; y: number } | null>(null);
  const [running, setRunning] = useState(false);
  const start = (x: number, y: number) => (e: React.PointerEvent) => {
    e.preventDefault();
    holdRef.current = { x, y };
    engine?.touchMove(x, y, running);
  };
  useEffect(() => {
    const up = () => engine?.touchMove(0, 0, false);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    return () => {
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
    };
  }, [engine]);
  return (
    <div className="mobile-controls">
      <div className="dpad">
        <button className="up" onPointerDown={start(0, -1)}>
          ▲
        </button>
        <button className="left" onPointerDown={start(-1, 0)}>
          ◀
        </button>
        <button
          className={`run ${running ? 'on' : ''}`}
          onPointerDown={(e) => {
            e.preventDefault();
            setRunning((r) => {
              const next = !r;
              if (holdRef.current) engine?.touchMove(holdRef.current.x, holdRef.current.y, next);
              return next;
            });
          }}
        >
          {t('hint.runMobile')}
        </button>
        <button className="right" onPointerDown={start(1, 0)}>
          ▶
        </button>
        <button className="down" onPointerDown={start(0, 1)}>
          ▼
        </button>
      </div>
      <div className="touch-actions">
        <button
          className="primary-touch"
          onPointerDown={(e) => {
            e.preventDefault();
            engine?.interact();
          }}
        >
          <PixelIcon name="talk" size={16} />
          {t('hint.care')}
        </button>
        <button
          onPointerDown={(e) => {
            e.preventDefault();
            if (!snap.breath.active) engine?.startBreathing();
          }}
        >
          <PixelIcon name="breathe" size={14} />
          {t('hint.breathe')}
        </button>
      </div>
    </div>
  );
}

export function TitleScreen({
  hasSave,
  name,
  setName,
  onStart,
  onContinue,
}: {
  hasSave: boolean;
  name: string;
  setName: (v: string) => void;
  onStart: () => void;
  onContinue: () => void;
}) {
  const t = useT();
  // The game title comes from the dictionary and is split into two words for the logo.
  const words = t('game.title').split(' ');
  return (
    <div className="title-screen">
      <div className="title-inner">
        <div className="title-sprites">
          <SproutPortrait id="pip" mood="joyful" size={62} stage={2} />
          <SproutPortrait id="fern" mood="content" size={62} stage={2} flip />
          <SproutPortrait id="tilly" mood="joyful" size={58} stage={2} />
          <SproutPortrait id="wisp" mood="content" size={58} stage={2} flip />
        </div>
        <div className="title-logo">
          {words.slice(0, -1).join(' ')} <span className="accent">{words[words.length - 1]}</span>
        </div>
        <p className="title-tag">{t('title.tagline')}</p>
        {!hasSave && (
          <div className="title-name">
            <label htmlFor="keeper">{t('title.nameLabel')}</label>
            <input
              id="keeper"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t('title.namePlaceholder')}
              maxLength={16}
              onKeyDown={(e) => e.key === 'Enter' && onStart()}
            />
          </div>
        )}
        <div className="title-btns">
          {hasSave ? (
            <>
              <button className="btn btn-primary" onClick={onContinue}>
                {t('title.continue')}
              </button>
              <button className="btn btn-ghost" onClick={onStart}>
                {t('title.newGarden')}
              </button>
            </>
          ) : (
            <button className="btn btn-primary" onClick={onStart}>
              {t('title.openDoor')}
            </button>
          )}
        </div>
        <div className="title-foot">
          {t('title.foot')}
          <br />
          {t('title.noFail')}
        </div>
      </div>
    </div>
  );
}
