import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'shell',
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-gl=swiftshader','--enable-unsafe-swiftshader','--mute-audio'],
  defaultViewport: { width: 1440, height: 900 } });
const page = await browser.newPage();
await page.goto('http://127.0.0.1:5178/', { waitUntil:'networkidle2' });
await new Promise(r=>setTimeout(r,1000));
await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Открыть дверь|Продолжить/i.test(x.textContent||''));b&&b.click();});
await new Promise(r=>setTimeout(r,1000));
const pre = await page.evaluate(()=>{
  const e=window.__engine;
  const sp=Object.values(e.state.sprouts)[0];
  const a=e.actors[sp.id];
  e.player.x=a.x+18; e.player.y=a.y+6;
  return { id:sp.id, near:e.nearestSprout(46)?.id, started:e.started, mode:e.mode, dialogue:!!e.dialogue, story:!!e.story, letter:!!e.letter, breath:e.breath.active, miniGame:e.miniGame, zone:e.zone };
});
console.log('PRE', JSON.stringify(pre));
await page.keyboard.press('e');
await new Promise(r=>setTimeout(r,600));
const post = await page.evaluate(()=>({ selected: window.__engine.selectedId, careOpen: !!document.querySelector('[aria-label^="ЗАБОТА"]') }));
console.log('POST', JSON.stringify(post));
// try direct call
const direct = await page.evaluate(()=>{ window.__engine.interact(); return { selected: window.__engine.selectedId }; });
console.log('DIRECT', JSON.stringify(direct));
await browser.close();
