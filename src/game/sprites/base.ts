/**
 * Base pixel primitives.
 *
 * Everything is drawn as discrete 1-pixel rectangles, so the picture stays
 * true pixel art at any scale.
 */

export type Ctx = CanvasRenderingContext2D;

export function R(ctx: Ctx, x: number, y: number, w: number, h: number, c: string) {
  ctx.fillStyle = c;
  ctx.fillRect(Math.round(x), Math.round(y), w, h);
}

export function P(ctx: Ctx, x: number, y: number, c: string) {
  ctx.fillStyle = c;
  ctx.fillRect(Math.round(x), Math.round(y), 1, 1);
}

export function ellipse(ctx: Ctx, cx: number, cy: number, rx: number, ry: number, c: string) {
  ctx.fillStyle = c;
  const rxi = Math.max(1, Math.round(rx));
  const ryi = Math.max(1, Math.round(ry));
  for (let y = -ryi; y <= ryi; y++) {
    const t = 1 - (y * y) / (ryi * ryi);
    if (t < 0) continue;
    const w = Math.round(rxi * Math.sqrt(t));
    ctx.fillRect(Math.round(cx - w), Math.round(cy + y), Math.max(1, w * 2), 1);
  }
}

export function shadowEllipse(ctx: Ctx, cx: number, cy: number, rx: number, ry: number, alpha = 0.25) {
  ctx.fillStyle = `rgba(20, 30, 15, ${alpha})`;
  const rxi = Math.max(1, Math.round(rx));
  const ryi = Math.max(1, Math.round(ry));
  for (let y = -ryi; y <= ryi; y++) {
    const t = 1 - (y * y) / (ryi * ryi);
    const w = Math.round(rxi * Math.sqrt(t));
    if (w > 0) ctx.fillRect(Math.round(cx - w), Math.round(cy + y), w * 2, 1);
  }
}
