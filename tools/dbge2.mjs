import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'shell',
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-gl=swiftshader','--enable-unsafe-swiftshader','--mute-audio'],
  defaultViewport: { width: 1440, height: 900 } });
const page = await browser.newPage();
page.on('pageerror', e=>console.log('ERR', e.message, (e.stack||'').split('\n')[1]));
await page.goto('http://127.0.0.1:5178/', { waitUntil:'networkidle2' });
await new Promise(r=>setTimeout(r,1000));
await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Открыть дверь|Продолжить/i.test(x.textContent||''));b&&b.click();});
await new Promise(r=>setTimeout(r,1000));
await page.evaluate(()=>{
  const e=window.__engine;
  window.__log=[];
  window.addEventListener('keydown', ev=>window.__log.push('raw:'+ev.key), true);
  const orig=e.interact.bind(e);
  e.interact=()=>{ window.__log.push('interact-called'); return orig(); };
  const sp=Object.values(e.state.sprouts)[0]; const a=e.actors[sp.id];
  e.player.x=a.x+18; e.player.y=a.y+6;
});
await new Promise(r=>setTimeout(r,400));
await page.keyboard.press('e');
await new Promise(r=>setTimeout(r,600));
const res = await page.evaluate(()=>({ log: window.__log, selected: window.__engine.selectedId, focus: document.activeElement?.tagName }));
console.log(JSON.stringify(res));
await browser.close();
