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
  const sp=Object.values(e.state.sprouts)[0]; const a=e.actors[sp.id];
  e.player.x=a.x+18; e.player.y=a.y+6;
});
await new Promise(r=>setTimeout(r,400));
await page.keyboard.press('e');
await new Promise(r=>setTimeout(r,800));
const res = await page.evaluate(()=>({
  selected: window.__engine.selectedId,
  modalCount: document.querySelectorAll('.modal').length,
  scrim: document.querySelectorAll('.scrim').length,
  aria: [...document.querySelectorAll('[aria-label]')].map(x=>x.getAttribute('aria-label')).slice(0,12),
  bodyText: document.body.innerText.slice(0,300),
}));
console.log(JSON.stringify(res,null,1));
await browser.close();
