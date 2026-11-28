import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'shell',
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-gl=swiftshader','--enable-unsafe-swiftshader','--mute-audio'],
  defaultViewport: { width: 1440, height: 900 } });
const page = await browser.newPage();
const errors=[]; page.on('pageerror', e=>errors.push(e.message));
page.on('console', m=>{ if(m.type()==='error' && !/404/.test(m.text())) errors.push('console: '+m.text()); });
await page.goto('http://127.0.0.1:5178/', { waitUntil:'networkidle2', timeout: 60000 });
await new Promise(r=>setTimeout(r,1400));
const title = await page.evaluate(()=>({
  heading: document.querySelector('.title-logo')?.textContent?.trim(),
  canvas: document.querySelectorAll('canvas').length,
  startBtn: [...document.querySelectorAll('button')].find(b=>/Открыть дверь/i.test(b.textContent||''))?.textContent,
}));
await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Открыть дверь/i.test(x.textContent||''));b&&b.click();});
await new Promise(r=>setTimeout(r,1500));
const game = await page.evaluate(()=>{
  const e=window.__engine;
  return {
    zone: e.zone, zonePlate: document.querySelector('.zp-name')?.textContent,
    children: Object.keys(e.state.sprouts).length,
    house: e.snapshot().houseName,
    hud: [...document.querySelectorAll('.chip')].map(c=>c.textContent.trim()).slice(0,8),
    rail: !!document.querySelector('.rail'),
    canvasSize: [e.canvas.width, e.canvas.height],
  };
});
// move around
await page.keyboard.down('s'); await new Promise(r=>setTimeout(r,700)); await page.keyboard.up('s');
await page.keyboard.down('d'); await new Promise(r=>setTimeout(r,500)); await page.keyboard.up('d');
await new Promise(r=>setTimeout(r,600));
const afterMove = await page.evaluate(()=>({ zone: window.__engine.zone, fps: true }));
await page.screenshot({ path: 'shots/live-game.png' });
console.log(JSON.stringify({ title, game, afterMove, errors }, null, 1));
await browser.close();
