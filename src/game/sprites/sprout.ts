/**
 * Plant children: body, leaf arms, face, mood, growth stages.
 */
import type { Mood, SproutKind, SproutPalette } from '../types';
import { R, P, shadowEllipse } from './base';
import type { Ctx } from './base';

/* ------------------------------------------------------------------ */
/*  SPROUTS                                                            */
/* ------------------------------------------------------------------ */

interface SproutDrawOpts {
  stage: 0 | 1 | 2 | 3;
  kind: SproutKind;
  pal: SproutPalette;
  mood: Mood;
  facing: 1 | -1;
  time: number;
  moving: boolean;
  crying: boolean;
  asleep: boolean;
  excited?: boolean;
  alpha?: number;
  scale?: number;
}

const BODY_H = [13, 17, 21, 25];
const BODY_W = [9, 11, 13, 15];

export function sproutMoodFace(mood: Mood): { eyes: 'dot' | 'happy' | 'sad' | 'closed' | 'wide' | 'worried'; mouth: 'smile' | 'open' | 'frown' | 'flat' | 'wobble' | 'sleep' } {
  switch (mood) {
    case 'joyful':
      return { eyes: 'happy', mouth: 'smile' };
    case 'excited':
      return { eyes: 'wide', mouth: 'open' };
    case 'content':
      return { eyes: 'dot', mouth: 'smile' };
    case 'uneasy':
      return { eyes: 'worried', mouth: 'wobble' };
    case 'hungry':
      return { eyes: 'wide', mouth: 'open' };
    case 'parched':
      return { eyes: 'wide', mouth: 'open' };
    case 'weary':
      return { eyes: 'closed', mouth: 'flat' };
    case 'sad':
      return { eyes: 'sad', mouth: 'frown' };
    case 'crying':
      return { eyes: 'sad', mouth: 'open' };
    case 'asleep':
      return { eyes: 'closed', mouth: 'sleep' };
    default:
      return { eyes: 'dot', mouth: 'smile' };
  }
}

export function drawSprout(ctx: Ctx, x: number, y: number, o: SproutDrawOpts) {
  const pal = o.pal;
  const stage = o.stage;
  const H = BODY_H[stage];
  const W = BODY_W[stage];
  const t = o.time;
  const bob = o.moving ? (Math.floor(t * 8) % 2) : Math.floor(t * 2) % 2 === 0 ? 0 : 1;
  const cryShake = o.crying ? Math.round(Math.sin(t * 30)) : 0;
  const X = Math.round(x + cryShake) - (W >> 1);
  const Y = Math.round(y) - H - (o.crying ? 0 : bob);
  const dk = pal.shade;
  const lt = pal.light;
  const body = pal.body;
  const face = sproutMoodFace(o.mood);
  const f = o.facing;

  ctx.save();
  if (o.alpha !== undefined) ctx.globalAlpha = o.alpha;
  shadowEllipse(ctx, Math.round(x), Math.round(y) - 1, W / 2 + 1, 2, 0.28);

  // feet
  if (stage > 0) {
    const step = o.moving ? Math.floor(t * 10) % 4 : 0;
    if (o.asleep) {
      R(ctx, X + 2, Y + H - 2, 4, 2, pal.leafDark);
      R(ctx, X + W - 6, Y + H - 2, 4, 2, pal.leafDark);
    } else {
      const l = [0, 1, 0, -1][step];
      R(ctx, X + 1, Y + H - 2 + Math.max(0, l), 4, 2, pal.leafDark);
      R(ctx, X + W - 5, Y + H - 2 + Math.max(0, -l), 4, 2, pal.leafDark);
    }
  } else {
    R(ctx, X + 2, Y + H - 1, 5, 1, pal.leafDark);
  }

  // body silhouette: rounded pear
  const top = stage === 0 ? Y + 3 : Y + 4;
  const bw = Math.max(4, W - 2);
  const bh = H - (top - Y) - 1;
  for (let i = 0; i < bh; i++) {
    const yy = top + i;
    const prog = i / bh;
    const shrink = stage === 3 ? (prog < 0.2 ? 1 : prog > 0.75 ? 1 : 0) : stage === 0 ? (prog > 0.7 ? 1 : 0) : (prog > 0.8 ? 1 : 0);
    const w = bw - shrink * 2;
    const xx = X + (W - w) / 2;
    R(ctx, xx, yy, w, 1, body);
    R(ctx, xx, yy, 1, 1, lt);
    R(ctx, xx + w - 1, yy, 1, 1, dk);
  }
  R(ctx, X + (W - bw) / 2 + 1, top + bh - 1, bw - 2, 1, dk);

  // leaf arms
  const armY = top + Math.round(bh * 0.35);
  const wave = o.crying ? -2 : o.excited ? Math.round(Math.sin(t * 16) * 2) : o.moving ? Math.round(Math.sin(t * 10) * 1) : 0;
  if (stage >= 1) {
    // left arm
    R(ctx, X - 1, armY + wave, 2, 1, pal.leaf);
    R(ctx, X - 2, armY + wave + 1, 2, 2, pal.leaf);
    P(ctx, X - 2, armY + wave + 2, pal.leafDark);
    // right arm
    R(ctx, X + W - 1, armY - wave, 2, 1, pal.leaf);
    R(ctx, X + W, armY - wave + 1, 2, 2, pal.leaf);
    P(ctx, X + W + 1, armY - wave + 2, pal.leafDark);
  }

  // face
  const eyeY = top + 2;
  const cx = X + W / 2;
  const eyeOff = stage === 0 ? 2 : 3;
  const lx = Math.round(cx - eyeOff + (f === 1 ? 0 : 0.5));
  const rx = Math.round(cx + eyeOff - (f === 1 ? 0.5 : 0));
  const drawEye = (ex: number, ey: number, kind: typeof face.eyes) => {
    switch (kind) {
      case 'dot':
        R(ctx, ex, ey, 1, 2, '#2f2a20');
        break;
      case 'happy':
        R(ctx, ex - 1, ey, 1, 1, '#2f2a20');
        R(ctx, ex, ey - 1, 1, 1, '#2f2a20');
        R(ctx, ex + 1, ey, 1, 1, '#2f2a20');
        break;
      case 'closed':
        R(ctx, ex - 1, ey + 1, 3, 1, '#2f2a20');
        break;
      case 'sad':
        R(ctx, ex, ey + 1, 1, 2, '#2f2a20');
        R(ctx, ex, ey, 2, 1, '#2f2a20');
        break;
      case 'wide':
        R(ctx, ex, ey - 1, 2, 3, '#2f2a20');
        R(ctx, ex, ey - 1, 1, 1, '#ffffff');
        break;
      case 'worried':
        R(ctx, ex, ey + 1, 1, 2, '#2f2a20');
        break;
    }
  };
  drawEye(lx, eyeY, face.eyes);
  drawEye(rx, eyeY, face.eyes);

  // round glasses (Nerdy the pumpkin keeps the arcade scores)
  if (o.kind === 'pumpkin') {
    const gx1 = lx - 2;
    const gx2 = rx - 1;
    const gy = eyeY - 1;
    R(ctx, gx1, gy, 4, 1, '#8a6a4a');
    R(ctx, gx1, gy + 3, 4, 1, '#8a6a4a');
    R(ctx, gx1, gy + 1, 1, 2, '#8a6a4a');
    R(ctx, gx1 + 3, gy + 1, 1, 2, '#8a6a4a');
    R(ctx, gx2, gy, 4, 1, '#8a6a4a');
    R(ctx, gx2, gy + 3, 4, 1, '#8a6a4a');
    R(ctx, gx2, gy + 1, 1, 2, '#8a6a4a');
    R(ctx, gx2 + 3, gy + 1, 1, 2, '#8a6a4a');
    R(ctx, gx1 + 4, gy + 2, Math.max(1, gx2 - gx1 - 4), 1, '#8a6a4a');
    // glass glint
    P(ctx, gx1 + 1, gy + 1, 'rgba(255,255,255,0.75)');
    P(ctx, gx2 + 1, gy + 1, 'rgba(255,255,255,0.75)');
  }

  // cheeks
  if (o.mood === 'joyful' || o.mood === 'content' || o.mood === 'excited') {
    R(ctx, lx - 2, eyeY + 2, 2, 1, pal.cheek);
    R(ctx, rx + 1, eyeY + 2, 2, 1, pal.cheek);
  }
  if (o.mood === 'crying' || o.mood === 'sad') {
    R(ctx, lx - 2, eyeY + 2, 2, 1, 'rgba(120,150,200,0.5)');
  }

  // mouth
  const my = eyeY + 4;
  switch (face.mouth) {
    case 'smile':
      R(ctx, cx - 1, my, 3, 1, '#7a4a3a');
      P(ctx, cx - 2, my - 1, '#7a4a3a');
      P(ctx, cx + 2, my - 1, '#7a4a3a');
      break;
    case 'open':
      R(ctx, cx - 1, my, 2, 2, '#7a4038');
      P(ctx, cx, my + 2, '#e07a72');
      break;
    case 'frown':
      R(ctx, cx - 1, my + 1, 3, 1, '#7a4a3a');
      P(ctx, cx - 2, my, '#7a4a3a');
      P(ctx, cx + 2, my, '#7a4a3a');
      break;
    case 'flat':
      R(ctx, cx - 1, my + 1, 2, 1, '#7a4a3a');
      break;
    case 'wobble':
      R(ctx, cx - 2, my + 1, 2, 1, '#7a4a3a');
      R(ctx, cx + 1, my, 1, 1, '#7a4a3a');
      break;
    case 'sleep':
      R(ctx, cx - 1, my + 1, 2, 1, '#8a6a5a');
      P(ctx, cx + 2, my + 1, '#8a6a5a');
      break;
  }

  // headpiece by kind / stage
  const headY = top - 1;
  const drawTop = () => {
    switch (o.kind) {
      case 'flower':
        if (stage >= 2) {
          const petal = pal.accent;
          const dark = pal.accentDark;
          R(ctx, cx - 3, headY - 2, 2, 2, petal);
          R(ctx, cx + 2, headY - 2, 2, 2, petal);
          R(ctx, cx - 1, headY - 3, 3, 3, pal.body);
          R(ctx, cx - 2, headY - 1, 1, 2, petal);
          R(ctx, cx + 2, headY - 1, 1, 2, petal);
          R(ctx, cx - 1, headY, 3, 1, dark);
        } else {
          R(ctx, cx - 1, headY - 2, 2, 2, pal.leaf);
          P(ctx, cx - 2, headY - 1, pal.leaf);
          P(ctx, cx + 1, headY - 2, pal.leafDark);
        }
        break;
      case 'herb':
        R(ctx, cx - 1, headY - 3, 1, 3, pal.leaf);
        R(ctx, cx - 3, headY - 3, 2, 2, pal.leaf);
        R(ctx, cx + 2, headY - 4, 2, 3, pal.leafDark);
        R(ctx, cx, headY - 4, 1, 1, lt);
        break;
      case 'berry':
        if (stage >= 2) {
          R(ctx, cx - 3, headY - 3, 2, 2, pal.accent);
          R(ctx, cx - 1, headY - 4, 2, 2, pal.accent);
          R(ctx, cx + 1, headY - 2, 2, 3, pal.accentDark);
          R(ctx, cx - 2, headY - 4, 2, 1, pal.leaf);
        } else {
          R(ctx, cx - 1, headY - 2, 2, 2, pal.leaf);
          P(ctx, cx + 1, headY - 3, pal.leafDark);
        }
        break;
      case 'mushroom':
        if (stage >= 2) {
          const capW = stage === 3 ? 11 : 9;
          const capX = Math.round(cx - capW / 2);
          R(ctx, capX, headY - 2, capW, 2, pal.accent);
          R(ctx, capX + 1, headY - 3, capW - 2, 1, pal.accentDark);
          R(ctx, capX + 2, headY - 3, 1, 1, lt);
          R(ctx, capX + capW - 4, headY - 2, 1, 1, lt);
          R(ctx, capX, headY, capW, 1, pal.accentDark);
          if (stage === 3) {
            R(ctx, capX - 1, headY - 1, 1, 1, pal.accent);
            R(ctx, capX + capW, headY - 1, 1, 1, pal.accent);
          }
          R(ctx, cx - 1, headY - 4, 2, 1, pal.leaf);
        } else {
          R(ctx, cx - 2, headY - 2, 4, 2, pal.accent);
          R(ctx, cx - 1, headY - 3, 3, 1, pal.accentDark);
          P(ctx, cx - 2, headY - 2, lt);
        }
        break;
      case 'clover':
        R(ctx, cx - 3, headY - 3, 3, 2, pal.leaf);
        R(ctx, cx + 1, headY - 3, 3, 2, pal.leaf);
        R(ctx, cx - 1, headY - 4, 3, 2, pal.leaf);
        R(ctx, cx - 1, headY - 2, 1, 2, pal.leafDark);
        P(ctx, cx + 1, headY - 1, pal.leafDark);
        break;
      case 'pumpkin': {
        // ribbed crown with a curly stalk
        const capW = stage === 3 ? 13 : stage === 2 ? 11 : 9;
        const capX = Math.round(cx - capW / 2);
        R(ctx, capX, headY - 2, capW, 3, pal.accent);
        R(ctx, capX + 1, headY - 3, capW - 2, 2, pal.accentDark);
        R(ctx, capX, headY + 1, capW, 1, pal.accentDark);
        R(ctx, capX + 1, headY - 2, 1, 3, pal.light);
        R(ctx, capX + capW - 2, headY - 1, 1, 2, pal.shade);
        // stalk
        R(ctx, cx - 1, headY - 5, 2, 3, pal.leafDark);
        R(ctx, cx + 1, headY - 6, 2, 2, pal.leaf);
        P(ctx, cx + 2, headY - 7, pal.leaf);
        break;
      }
    }
  };
  if (!o.asleep) drawTop();

  // hit flash is handled by caller via alpha

  if (o.crying) {
    // tears
    const ty = eyeY + 3;
    R(ctx, lx - 1, ty + (Math.floor(t * 6) % 3), 1, 2, '#bfe4f5');
    R(ctx, rx + 1, ty + ((Math.floor(t * 6) + 1) % 3), 1, 2, '#bfe4f5');
  }

  ctx.restore();
}

