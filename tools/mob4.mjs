import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'shell',
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-gl=swiftshader','--enable-unsafe-swiftshader','--mute-audio'],
  defaultViewport: { width: 420, height: 860, deviceScaleFactor: 2, isMobile: true, hasTouch: true } });
const page = await browser.newPage();
const errors=[]; page.on('pageerror', e=>errors.push(e.message));
await page.goto('http://127.0.0.1:5178/', { waitUntil:'networkidle2' });
await new Promise(r=>setTimeout(r,1100));
await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/дверь|Продолжить/i.test(x.textContent||''));b&&b.click();});
await new Promise(r=>setTimeout(r,1200));
// move next to a child to show quick care
await page.evaluate(()=>{ const e=window.__engine; const sp=Object.values(e.state.sprouts)[0]; const a=e.actors[sp.id]; e.player.x=a.x+14; e.player.y=a.y+6; });
await new Promise(r=>setTimeout(r,700));
const qc = await page.evaluate(()=>({ quick: !!document.querySelector('.quick-care'), overflow: (()=>{const q=document.querySelector('.quick-care'); return q? q.scrollWidth>q.clientWidth+2 : null})(), buttons: [...document.querySelectorAll('.qc-label')].map(x=>x.textContent) }));
await page.screenshot({path:'shots/mobile-v4.png'});
// arcade via L
await page.evaluate(()=>{ window.__engine.state.unlocked.arcade = true; window.__engine.emit(true); });
await new Promise(r=>setTimeout(r,500));
await page.keyboard.press('l');
await new Promise(r=>setTimeout(r,900));
const hub = await page.evaluate(()=>({ grid: !!document.querySelector('.arcade-hub-grid'), cards: document.querySelectorAll('.arcade-card').length }));
await page.screenshot({path:'shots/mobile-arcade.png'});
// house panel on mobile
await page.keyboard.press('Escape');
await page.evaluate(()=>{ const b=[...document.querySelectorAll('.panel-link')].find(x=>/открыть/i.test(x.textContent||'')); });
const houseBtnVisible = await page.evaluate(()=> !!document.querySelector('.rail'));
console.log(JSON.stringify({ qc, hub, houseBtnVisible, errors }, null, 1));
await browser.close();
