/**
 * The keeper: straw hat, apron, boots. Four directions and a walk cycle.
 */
import { R, P, shadowEllipse } from './base';
import type { Ctx } from './base';

/* ------------------------------------------------------------------ */
/*  KEEPER                                                             */
/* ------------------------------------------------------------------ */

const K = {
  hat: '#e8c97e',
  hatDark: '#c19b55',
  hatLight: '#f6e3ae',
  band: '#6d8f5a',
  bandDark: '#4e6b41',
  skin: '#f0c09b',
  skinShade: '#d79b78',
  skinLight: '#ffd9bb',
  hair: '#6f4a2f',
  hairDark: '#4e3220',
  shirt: '#8fb6c9',
  shirtShade: '#6c94a9',
  apron: '#f1e6cf',
  apronShade: '#d6c6a8',
  skirt: '#6b7f5d',
  skirtShade: '#52644a',
  boot: '#5c4632',
  bootDark: '#3f3022',
  eye: '#2c241d',
  blush: '#e79a7c',
};

export function drawPlayer(
  ctx: Ctx,
  x: number,
  y: number,
  dir: 0 | 1 | 2 | 3, // 0 down 1 up 2 left 3 right
  moving: boolean,
  running: boolean,
  time: number,
) {
  const bob = moving ? (Math.floor(time * (running ? 12 : 7)) % 2 === 0 ? 0 : -1) : 0;
  const step = moving ? Math.floor(time * (running ? 12 : 7)) % 4 : 0;
  const X = Math.round(x) - 7;
  const Y = Math.round(y) - 26 + bob;

  shadowEllipse(ctx, Math.round(x), Math.round(y) - 1, 7, 2.5, 0.3);

  // legs
  const legSwing = moving ? [0, 1, 0, -1][step] : 0;
  R(ctx, X + 4, Y + 21, 3, 5, K.skirtShade);
  R(ctx, X + 8, Y + 21, 3, 5, K.skirtShade);
  if (dir !== 1) {
    R(ctx, X + 4 + Math.min(0, legSwing), Y + 22, 3, 3, K.skinShade);
    R(ctx, X + 8 + Math.max(0, legSwing), Y + 22, 3, 3, K.skinShade);
    R(ctx, X + 4 + Math.min(0, legSwing), Y + 24, 3, 2, K.boot);
    R(ctx, X + 8 + Math.max(0, legSwing), Y + 24, 3, 2, K.boot);
    R(ctx, X + 3 + Math.min(0, legSwing), Y + 25, 4, 1, K.bootDark);
    R(ctx, X + 8 + Math.max(0, legSwing), Y + 25, 4, 1, K.bootDark);
  } else {
    R(ctx, X + 5, Y + 20, 6, 5, K.skirtShade);
    R(ctx, X + 5, Y + 24, 6, 2, K.boot);
  }

  // body / apron
  R(ctx, X + 3, Y + 13, 9, 8, K.shirt);
  R(ctx, X + 3, Y + 13, 2, 8, K.shirtShade);
  R(ctx, X + 5, Y + 13, 5, 9, K.apron);
  R(ctx, X + 5, Y + 13, 1, 9, K.apronShade);
  R(ctx, X + 4, Y + 19, 8, 2, K.skirt);
  // apron tie
  R(ctx, X + 5, Y + 20, 6, 1, K.apron);

  // arms
  if (dir === 2) {
    R(ctx, X + 3, Y + 14, 2, 6, K.skinShade);
    R(ctx, X + 3, Y + 19, 2, 1, K.skin);
  } else if (dir === 3) {
    R(ctx, X + 10, Y + 14, 2, 6, K.skinShade);
    R(ctx, X + 10, Y + 19, 2, 1, K.skin);
  } else {
    const swing = moving ? (step === 1 ? 1 : step === 3 ? -1 : 0) : 0;
    R(ctx, X + 2, Y + 14 + Math.max(0, swing), 2, 6, K.shirt);
    R(ctx, X + 2, Y + 19 + Math.max(0, swing), 2, 2, K.skin);
    R(ctx, X + 11, Y + 14 + Math.max(0, -swing), 2, 6, K.shirt);
    R(ctx, X + 11, Y + 19 + Math.max(0, -swing), 2, 2, K.skin);
  }

  // head
  R(ctx, X + 4, Y + 6, 7, 8, K.skin);
  R(ctx, X + 3, Y + 7, 9, 6, K.skin);
  R(ctx, X + 3, Y + 12, 9, 1, K.skinShade);
  if (dir === 2) {
    R(ctx, X + 3, Y + 6, 2, 7, K.hair);
    R(ctx, X + 3, Y + 6, 6, 1, K.hair);
    R(ctx, X + 3, Y + 7, 1, 4, K.hairDark);
    P(ctx, X + 8, Y + 9, K.eye);
    R(ctx, X + 7, Y + 12, 2, 1, K.skinShade);
    R(ctx, X + 9, Y + 10, 1, 1, K.blush);
  } else if (dir === 3) {
    R(ctx, X + 9, Y + 6, 2, 7, K.hair);
    R(ctx, X + 4, Y + 6, 6, 1, K.hair);
    R(ctx, X + 11, Y + 7, 1, 4, K.hairDark);
    P(ctx, X + 6, Y + 9, K.eye);
    R(ctx, X + 7, Y + 12, 2, 1, K.skinShade);
    R(ctx, X + 4, Y + 10, 1, 1, K.blush);
  } else if (dir === 1) {
    R(ctx, X + 4, Y + 6, 7, 7, K.hair);
    R(ctx, X + 3, Y + 7, 9, 5, K.hair);
    R(ctx, X + 4, Y + 10, 7, 3, K.hairDark);
    R(ctx, X + 5, Y + 6, 5, 1, K.hair);
  } else {
    R(ctx, X + 3, Y + 6, 9, 2, K.hair);
    R(ctx, X + 3, Y + 7, 1, 3, K.hair);
    R(ctx, X + 11, Y + 7, 1, 3, K.hair);
    P(ctx, X + 5, Y + 9, K.eye);
    P(ctx, X + 9, Y + 9, K.eye);
    R(ctx, X + 4, Y + 9, 1, 1, K.skinLight);
    R(ctx, X + 10, Y + 9, 1, 1, K.skinLight);
    P(ctx, X + 4, Y + 11, K.blush);
    P(ctx, X + 11, Y + 11, K.blush);
    R(ctx, X + 6, Y + 12, 3, 1, K.skinShade);
  }

  // straw hat
  R(ctx, X + 1, Y + 4, 13, 2, K.hat);
  R(ctx, X + 2, Y + 5, 11, 1, K.hatDark);
  R(ctx, X + 4, Y + 1, 7, 4, K.hat);
  R(ctx, X + 4, Y + 1, 2, 4, K.hatLight);
  R(ctx, X + 8, Y + 1, 3, 4, K.hatDark);
  R(ctx, X + 4, Y + 4, 7, 1, K.band);
  R(ctx, X + 4, Y + 4, 2, 1, K.bandDark);
  R(ctx, X + 0, Y + 5, 2, 1, K.hatDark);
  R(ctx, X + 13, Y + 5, 2, 1, K.hatDark);

  // satchel strap
  if (dir !== 1) {
    R(ctx, X + 9, Y + 13, 1, 5, '#a5744f');
    R(ctx, X + 6, Y + 17, 4, 3, '#b98a5f');
    R(ctx, X + 7, Y + 18, 2, 1, '#8e6544');
  }
}

