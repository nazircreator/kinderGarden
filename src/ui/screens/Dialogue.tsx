/**
 * Conversation, story and letter.
 */
import type { DialogueData, LetterData, StoryData } from '../../game/engine';
import { MOOD_LABEL } from '../../game/content';
import type { Mood } from '../../game/types';
import { PixelIcon, type IconName } from '../icons';
import { SproutPortrait } from '../Portrait';
import { useT } from '../../i18n/store';

export function DialogueBox({
  dialogue,
  onOption,
  onClose,
}: {
  dialogue: DialogueData;
  onOption: (id: string) => void;
  onClose: () => void;
}) {
  const t = useT();
  const optIcons: Record<string, IconName> = { listen: 'talk', wonder: 'energy', sit: 'calm' };
  return (
    <div className="dialogue-wrap" onPointerDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="dialogue" role="dialog" aria-live="polite">
        <div className="dlg-top">
          <div className="dlg-avatar">
            <SproutPortrait id={dialogue.sproutId} mood={dialogue.mood} size={54} stage={3} />
          </div>
          <div className="row between grow">
            <div>
              <div className="dlg-name">
                {dialogue.name}
                <span className="dlg-mood">{MOOD_LABEL[dialogue.mood] ?? dialogue.mood}</span>
              </div>
            </div>
            <button className="modal-close" onClick={onClose} aria-label="Close conversation">
              <PixelIcon name="close" size={11} />
            </button>
          </div>
        </div>
        <div className="dlg-text">{dialogue.text}</div>
        {dialogue.options.length > 0 ? (
          <div className="dlg-options">
            {dialogue.options.map((o) => (
              <button key={o.id} className="dlg-option" onClick={() => onOption(o.id)}>
                <span className="opt-icon">
                  <PixelIcon name={optIcons[o.id] ?? 'talk'} size={14} />
                </span>
                {o.label}
              </button>
            ))}
          </div>
        ) : (
          <div className="dlg-foot">
            <span className="thanks-note">
              <PixelIcon name="heart" size={11} /> {t('dialogue.listened')}
            </span>
            <button className="btn btn-paper btn-sm" onClick={onClose}>
              {t('dialogue.letRest')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function StoryModal({ story, onDone }: { story: StoryData; onDone: () => void }) {
  const t = useT();
  return (
    <div className="scrim">
      <div className="modal story-modal">
        <div className="modal-head">
          <div>
            <div className="modal-title">{t('story.for', { name: story.name.toUpperCase() })}</div>
            <div className="modal-sub">{story.title}</div>
          </div>
          <button className="modal-close" onClick={onDone} aria-label="Close story">
            <PixelIcon name="close" size={13} />
          </button>
        </div>
        <div className="story-art">
          <StoryArt />
        </div>
        <div className="story-body">
          {story.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <div className="story-foot">
          <span className="muted">{t('story.hint')}</span>
          <button className="btn btn-primary" onClick={onDone}>
            {t('story.done')}
          </button>
        </div>
      </div>
    </div>
  );
}

function StoryArt() {
  return (
    <svg viewBox="0 0 180 70" width="100%" height="100%" style={{ imageRendering: 'pixelated' }} aria-hidden>
      <defs>
        <linearGradient id="story-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#cfe2f0" />
          <stop offset="1" stopColor="#9fc4d8" />
        </linearGradient>
      </defs>
      <rect width="180" height="70" fill="url(#story-sky)" />
      <circle cx="140" cy="18" r="10" fill="#f4e6ac" />
      <circle cx="140" cy="18" r="10" fill="#fff2c9" opacity="0.6" />
      <path d="M20 46 Q 26 34 40 34 Q 56 34 58 48 Q 44 52 20 46 Z" fill="#eef3f6" />
      <ellipse cx="60" cy="62" rx="50" ry="9" fill="#7fa663" />
      <ellipse cx="140" cy="64" rx="46" ry="7" fill="#6f9757" />
      <rect x="88" y="38" width="3" height="20" fill="#5a7d44" />
      <circle cx="89" cy="34" r="7" fill="#f2b5c8" />
      <circle cx="86" cy="31" r="4" fill="#f7d7df" />
      <rect x="14" y="58" width="4" height="2" fill="#cb5b62" />
      <rect x="17" y="57" width="3" height="3" fill="#e07079" />
    </svg>
  );
}

export function LetterModal({ letter, onClose }: { letter: LetterData; onClose: () => void }) {
  const t = useT();
  return (
    <div className="scrim">
      <div className="modal letter-modal">
        <div className="modal-head">
          <div>
            <div className="modal-title">{t('letter.title')}</div>
            <div className="modal-sub">{letter.title}</div>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Close letter">
            <PixelIcon name="close" size={13} />
          </button>
        </div>
        <div className="modal-body">
          <div className="letter-paper">{letter.body}</div>
          <div className="letter-from">— {letter.from}</div>
        </div>
        <div className="modal-body" style={{ paddingTop: 0 }}>
          <button className="btn btn-primary" style={{ width: '100%' }} onClick={onClose}>
            {t('letter.keep')}
          </button>
        </div>
      </div>
    </div>
  );
}

export type { DialogueData, LetterData, StoryData, Mood };
