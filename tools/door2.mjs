import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'shell',
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-gl=swiftshader','--enable-unsafe-swiftshader','--mute-audio'],
  defaultViewport: { width: 1280, height: 800 } });
const page = await browser.newPage();
page.on('pageerror', e=>console.log('ERR', e.message));
await page.goto('http://127.0.0.1:5178/', { waitUntil:'networkidle2' });
await new Promise(r=>setTimeout(r,900));
await page.evaluate(()=>{ localStorage.clear(); });
await page.reload({ waitUntil:'networkidle2' });
await new Promise(r=>setTimeout(r,1100));
await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Открыть дверь/i.test(x.textContent||''));b&&b.click();});
await new Promise(r=>setTimeout(r,1300));
// stand just by the door but away from children
const r1 = await page.evaluate(()=>{
  const e=window.__engine, T=16;
  e.player.x=36*T; e.player.y=20.4*T;
  e.emit(true);
  return { prompt: e.currentPrompt(), zone: e.zone };
});
await page.evaluate(()=>window.__engine.interact());
await new Promise(r=>setTimeout(r,800));
const r2 = await page.evaluate(()=>({ zone: window.__engine.zone, tile:[+(window.__engine.player.x/16).toFixed(1),+(window.__engine.player.y/16).toFixed(1)] }));
// now go back inside via E near doorway
await page.evaluate(()=>{
  const e=window.__engine, T=16;
  e.player.x=36*T; e.player.y=23.4*T; e.emit(true);
});
await new Promise(r=>setTimeout(r,400));
await page.evaluate(()=>window.__engine.interact());
await new Promise(r=>setTimeout(r,800));
const r3 = await page.evaluate(()=>({ zone: window.__engine.zone, tile:[+(window.__engine.player.x/16).toFixed(1),+(window.__engine.player.y/16).toFixed(1)] }));
console.log(JSON.stringify({ r1, r2, r3 }, null, 1));
await browser.close();
