/**
 * UI assembly point.
 *
 * Every screen lives in its own file (`src/ui/screens/`); this file holds
 * only state, hotkeys and layer composition.
 */
import { useEffect, useRef, useState } from 'react';
import { Engine } from './game/engine';
import type { DialogueData, LetterData, Snapshot, SpeechData, StoryData } from './game/engine';
import type { MiniGameId } from './game/types';
import { MoodDot, SproutPortrait } from './ui/Portrait';
import { MiniGame } from './ui/arcade';
import { PixelIcon } from './ui/icons';
import { Hud } from './ui/screens/Hud';
import { Rail, type RailAction } from './ui/screens/Rail';
import { CareModal } from './ui/screens/CareModal';
import { DialogueBox, LetterModal, StoryModal } from './ui/screens/Dialogue';
import { BreathOverlay, MobileControls, TitleScreen, TutorialCard } from './ui/screens/Overlays';
import { ScreenModal, type ScreenId } from './ui/screens/ScreenModal';
import { lowestNeed, urgency, zoneNameKey } from './ui/shared/common';
import { useT } from './i18n/store';

export function App() {
  const t = useT();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<Engine | null>(null);
  const [snap, setSnap] = useState<Snapshot | null>(null);
  const [dialogue, setDialogue] = useState<DialogueData | null>(null);
  const [story, setStory] = useState<StoryData | null>(null);
  const [letter, setLetter] = useState<LetterData | null>(null);
  const [speech, setSpeech] = useState<SpeechData | null>(null);
  const [screen, setScreen] = useState<ScreenId | null>(null);
  const [activeGame, setActiveGame] = useState<MiniGameId | null>(null);
  const [careId, setCareId] = useState<string | null>(null);
  const [nameDraft, setNameDraft] = useState('');
  const [toast, setToast] = useState<{ id: number; text: string; tone: string } | null>(null);
  const arcadeUnlockedRef = useRef(false);

  /* ---------------- engine bootstrap ---------------- */

  useEffect(() => {
    if (!canvasRef.current) return;
    const engine = new Engine(canvasRef.current, {
      onSnapshot: setSnap,
      onDialogue: setDialogue,
      onStory: setStory,
      onLetter: setLetter,
      onSpeech: setSpeech,
    });
    engineRef.current = engine;
    if (import.meta.env.DEV) (window as unknown as { __engine: Engine }).__engine = engine;
    engine.start();
    engine.attach();

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT') return;
      engine.keyDown(e);
    };
    const onKeyUp = (e: KeyboardEvent) => engine.keyUp(e);
    const onPointer = (e: PointerEvent) => {
      if (e.target === canvasRef.current) {
        const rect = (e.target as HTMLElement).getBoundingClientRect();
        engine.pointerMove(e.clientX - rect.left, e.clientY - rect.top);
      }
    };
    const openArcade = (e: Event) => {
      const id = (e as CustomEvent).detail as MiniGameId | undefined;
      setScreen(null);
      if (id) setActiveGame(id);
    };
    const closeArcade = () => setActiveGame(null);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('pointermove', onPointer);
    window.addEventListener('ls-open-arcade', openArcade as EventListener);
    window.addEventListener('ls-close-arcade', closeArcade as EventListener);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('ls-open-arcade', openArcade as EventListener);
      window.removeEventListener('ls-close-arcade', closeArcade as EventListener);
      engine.stop();
      engine.detach();
    };
  }, []);

  /* ---------------- engine event wiring ---------------- */

  useEffect(() => {
    if (snap?.toast && (!toast || toast.id !== snap.toast.id)) {
      setToast({ id: snap.toast.id, text: snap.toast.text, tone: snap.toast.tone });
    }
  }, [snap?.toast]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4200);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    setCareId(snap?.selectedId ?? null);
  }, [snap?.selectedId]);

  useEffect(() => {
    arcadeUnlockedRef.current = !!snap?.arcadeUnlocked;
  }, [snap?.arcadeUnlocked]);

  /* ---------------- UI hotkeys ---------------- */

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT') return;
      const k = e.key.toLowerCase();
      const toggle = (id: ScreenId) => setScreen((s) => (s === id ? null : id));
      if (k === 'j') toggle('journal');
      if (k === 'm') toggle('map');
      if (k === 'k') toggle('shop');
      if (k === 'h') toggle('help');
      if (k === 'u') toggle('house');
      if (k === 'l' && arcadeUnlockedRef.current) toggle('arcade');
      if (k === 'escape') {
        setScreen(null);
        setActiveGame(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const engine = engineRef.current;
  const sprout = snap?.sprouts.find((s) => s.id === careId) ?? null;
  const started = snap?.started ?? false;

  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    engine?.pointerDown(e.clientX - rect.left, e.clientY - rect.top);
  };

  const handleRailAction = (a: RailAction) => {
    if (a.type === 'screen') setScreen(a.screen);
    else engine?.unlockZone(a.zone);
  };

  return (
    <div className="app">
      {snap && started && (
        <Hud
          snap={snap}
          onOpen={(m) => {
            if (m === 'arcade') setScreen('arcade');
            else setScreen(m);
          }}
          onOpenShop={() => setScreen('shop')}
        />
      )}

      <div className="stage">
        <div className={`viewport ${snap?.mode === 'place' ? 'place-mode' : ''}`}>
          <canvas ref={canvasRef} className="game-canvas" onPointerDown={handleCanvasPointerDown} />

          {snap && (
            <div className="view-overlay">
              <div className="zone-plate">
                <div className="zp-name">{t(zoneNameKey(snap.zone))}</div>
                <div className="zp-sub">
                  {t('hud.day', { n: snap.day })} · {snap.clockLabel}
                </div>
              </div>

              {snap.prompt && !snap.breath.active && (
                <div className="prompt-pill">
                  <span className="key">E</span>
                  <span className="pp-label">{snap.prompt.label}</span>
                  <span className="pp-action">{snap.prompt.action}</span>
                </div>
              )}

              {!snap.breath.active && snap.mode === 'play' && (
                <div className="hint-strip">
                  <span className="key">WASD</span> {t('hint.walk')} · <span className="key">Shift</span> {t('hint.run')} ·{' '}
                  <span className="key">E</span> {t('hint.action')} · <span className="key">T</span> {t('hint.talk')}
                </div>
              )}

              <ZoomControls engine={engine} />

              {snap.mode === 'place' && snap.placement && (
                <div className="place-banner">
                  <div className="place-card">
                    {snap.placement.item.name}
                    <small>{snap.placement.valid ? t('place.hint') : t('place.blocked')}</small>
                  </div>
                </div>
              )}

              {snap.breath.active && <BreathOverlay breath={snap.breath} onClose={() => engine?.cancelBreathing()} />}

              {!careId && !dialogue && !story && !snap.breath.active && snap.mode === 'play' && (
                <QuickCareBar snap={snap} engine={engine} />
              )}

              {speech && !dialogue && !snap.breath.active && (
                <button className="speech-toast" onClick={() => engine?.closeSpeech()} title={t('common.hide')}>
                  <span className="st-name">{speech.name}</span>
                  <span className="st-text">{speech.text}</span>
                </button>
              )}

              {snap.tutorialActive && !snap.flags.tutorialSeen && !careId && !dialogue && !story && !snap.breath.active && (
                <TutorialCard snap={snap} onDismiss={() => engine?.dismissTutorial()} />
              )}
            </div>
          )}

          {snap && <MobileControls engine={engine} snap={snap} />}
        </div>

        {snap && started && (
          <aside className="rail">
            <Rail snap={snap} onSelect={(id) => engine?.openCare(id)} onAction={handleRailAction} />
          </aside>
        )}
      </div>

      {!snap && (
        <div className="boot-note">
          <PixelIcon name="growth" size={18} /> {t('common.loading')}
        </div>
      )}

      {snap && !started && (
        <TitleScreen
          hasSave={snap.hasSave}
          name={nameDraft}
          setName={setNameDraft}
          onStart={() => engine?.newGame(nameDraft || t('title.namePlaceholder'))}
          onContinue={() => engine?.continueGame()}
        />
      )}

      {toast && (
        <div className="toast-wrap">
          <div className={`toast ${toast.tone}`}>{toast.text}</div>
        </div>
      )}

      {snap && careId && sprout && snap.started && !story && !dialogue && (
        <CareModal
          sprout={sprout}
          snap={snap}
          onClose={() => engine?.closeCare()}
          onAction={(a) => engine?.care(sprout.id, a)}
          onTalk={() => engine?.startTalk(sprout.id)}
          onTuck={() => (sprout.asleep ? engine?.wake(sprout.id) : engine?.care(sprout.id, 'tuckin'))}
        />
      )}

      {dialogue && <DialogueBox dialogue={dialogue} onOption={(id) => engine?.chooseTalk(id)} onClose={() => engine?.closeDialogue()} />}
      {story && <StoryModal story={story} onDone={() => engine?.finishStory()} />}
      {letter && <LetterModal letter={letter} onClose={() => engine?.closeLetter()} />}

      {snap && screen && (
        <ScreenModal
          screen={screen}
          snap={snap}
          engine={engine}
          onClose={() => setScreen(null)}
          onSelectChild={(id) => {
            setScreen(null);
            engine?.openCare(id);
          }}
          onPlayGame={(id) => setActiveGame(id as MiniGameId)}
        />
      )}

      {snap && activeGame && (
        <MiniGame
          id={activeGame}
          best={snap.miniGames?.[activeGame]?.best ?? 0}
          onExit={() => setActiveGame(null)}
          onFinish={(r) => engine?.finishMiniGame(activeGame, r.score, r.won)}
        />
      )}
    </div>
  );
}

/** Zoom buttons and Ctrl+wheel to move the camera closer. */
function ZoomControls({ engine }: { engine: Engine | null }) {
  const t = useT();
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey || !engine) return;
      e.preventDefault();
      engine.setZoom(engine.zoom + (e.deltaY < 0 ? 0.12 : -0.12));
    };
    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
  }, [engine]);
  return (
    <div className="zoom-controls">
      <button className="zoom-btn" onClick={() => engine?.setZoom((engine.zoom ?? 1) + 0.15)} title={t('hint.zoomIn')}>
        +
      </button>
      <button className="zoom-btn" onClick={() => engine?.setZoom((engine.zoom ?? 1) - 0.15)} title={t('hint.zoomOut')}>
        −
      </button>
    </div>
  );
}

/** Small action bar next to a child, without opening a window. */
function QuickCareBar({ snap, engine }: { snap: Snapshot; engine: Engine | null }) {
  const t = useT();
  const near = snap.sprouts.find((s) => s.id === snap.prompt?.sproutId);
  if (!near) return null;
  const need = lowestNeed(near);
  const btns = [
    { id: 'feed' as const, labelKey: 'care.feed', icon: 'hunger' as const, disabled: snap.berries <= 0 },
    { id: 'water' as const, labelKey: 'care.water', icon: 'water' as const, disabled: snap.dew <= 0 },
    { id: 'cuddle' as const, labelKey: 'care.cuddle', icon: 'cuddle' as const },
    { id: 'talk' as const, labelKey: 'care.talk', icon: 'talk' as const, primary: true },
  ];
  return (
    <div className="quick-care">
      <div className="qc-head">
        <span className="qc-name">{near.name}</span>
        <span className="qc-mood">{near.isCrying ? t('mood.label.needsYou') : t(need.label)}</span>
      </div>
      {btns.map((b) => (
        <button
          key={b.id}
          className={`qc-btn ${b.primary ? 'primary' : ''} ${near.isCrying && b.id === 'cuddle' ? 'urgent' : ''}`}
          disabled={b.disabled}
          onClick={() => (b.id === 'talk' ? engine?.startTalk(near.id) : engine?.care(near.id, b.id))}
          title={b.disabled ? (b.id === 'feed' ? t('care.noBerries') : t('care.noWater')) : `${t(b.labelKey)}: ${near.name}`}
        >
          <PixelIcon name={b.icon} size={16} />
          <span className="qc-label">{t(b.labelKey)}</span>
        </button>
      ))}
      <button className="qc-btn" onClick={() => engine?.openCare(near.id)} title={t('care.all')}>
        <PixelIcon name="journal" size={16} />
        <span className="qc-label">{t('care.all')}</span>
      </button>
    </div>
  );
}

export { MoodDot, SproutPortrait, urgency };
