import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'shell',
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-gl=swiftshader','--enable-unsafe-swiftshader','--mute-audio'],
  defaultViewport: { width: 1440, height: 900 } });
const page = await browser.newPage();
const errors=[]; page.on('pageerror', e=>errors.push(e.message));
await page.goto('http://127.0.0.1:5178/', { waitUntil:'networkidle2' });
await new Promise(r=>setTimeout(r,900));
await page.evaluate(()=>localStorage.clear());
await page.reload({waitUntil:'networkidle2'});
await new Promise(r=>setTimeout(r,1100));
await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Открыть дверь/i.test(x.textContent||''));b&&b.click();});
await new Promise(r=>setTimeout(r,1300));

const out = await page.evaluate(()=>{
  const e = window.__engine;
  const c = document.querySelector('canvas.game-canvas');
  const vp = document.querySelector('.viewport');
  return {
    canvasBacking: [c.width, c.height],
    canvasCSS: c.getBoundingClientRect().width + 'x' + c.getBoundingClientRect().height,
    viewport: vp ? [Math.round(vp.getBoundingClientRect().width), Math.round(vp.getBoundingClientRect().height)] : null,
    engineView: e ? { w: e.view.w, h: e.view.h, scale: e.view.scale } : null,
    player: e ? { x: Math.round(e.player.x), y: Math.round(e.player.y) } : null,
  };
});
console.log('SCALE', JSON.stringify(out,null,1));

// проверка управления: ходьба
const before = await page.evaluate(()=>({x:Math.round(window.__engine.player.x),y:Math.round(window.__engine.player.y)}));
await page.keyboard.down('d'); await new Promise(r=>setTimeout(r,600)); await page.keyboard.up('d');
await new Promise(r=>setTimeout(r,300));
const afterD = await page.evaluate(()=>({x:Math.round(window.__engine.player.x),y:Math.round(window.__engine.player.y), zone: window.__engine.zone}));
await page.keyboard.down('s'); await new Promise(r=>setTimeout(r,600)); await page.keyboard.up('s');
await new Promise(r=>setTimeout(r,300));
const afterS = await page.evaluate(()=>({x:Math.round(window.__engine.player.x),y:Math.round(window.__engine.player.y), zone: window.__engine.zone}));
console.log('MOVE', JSON.stringify({before, afterD, afterS}));

// проверка диалога
const dlg = await page.evaluate(async ()=>{
  const e=window.__engine;
  const sp = Object.values(e.state.sprouts)[0];
  const a = e.actors[sp.id];
  e.player.x = a.x + 16; e.player.y = a.y + 6; e.emit(true);
  await new Promise(r=>setTimeout(r,300));
  e.startTalk(sp.id);
  await new Promise(r=>setTimeout(r,400));
  return {
    dialogueOpen: !!e.dialogue,
    options: e.dialogue?.options?.length ?? 0,
    domDialogue: !!document.querySelector('.dialogue'),
    domOptions: document.querySelectorAll('.dlg-option').length,
    text: (document.querySelector('.dlg-text')?.textContent ?? '').slice(0,50),
  };
});
console.log('DIALOG', JSON.stringify(dlg));

// проверка hint-strip (подсказка управления)
const hints = await page.evaluate(()=>({
  hintStrip: !!document.querySelector('.hint-strip'),
  text: document.querySelector('.hint-strip')?.textContent?.trim() ?? null,
}));
console.log('HINTS', JSON.stringify(hints));
console.log('errors:', errors);
await browser.close();
