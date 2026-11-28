import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'shell',
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-gl=swiftshader','--enable-unsafe-swiftshader','--mute-audio'],
  defaultViewport: { width: 1440, height: 900 } });
const page = await browser.newPage();
const errors=[]; const failed=[];
page.on('pageerror', e=>errors.push(e.message));
page.on('console', m=>{ if(m.type()==='error') errors.push('console: '+m.text()); });
page.on('requestfailed', r=>failed.push(r.url()+' '+r.failure()?.errorText));
await page.goto('http://127.0.0.1:5179/', { waitUntil:'networkidle2', timeout: 60000 });
await new Promise(r=>setTimeout(r,1500));
const before = await page.evaluate(()=>({
  title: document.body.innerText.slice(0,160),
  devHook: '__engine' in window,
  canvases: document.querySelectorAll('canvas').length,
}));
await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Открыть дверь/i.test(x.textContent||''));b&&b.click();});
await new Promise(r=>setTimeout(r,1400));
await page.keyboard.down('d'); await new Promise(r=>setTimeout(r,600)); await page.keyboard.up('d');
const after = await page.evaluate(()=>({
  hud: !!document.querySelector('.hud'),
  rail: !!document.querySelector('.rail'),
  zone: document.querySelector('.zp-name')?.textContent,
  chips: [...document.querySelectorAll('.chip')].map(c=>c.textContent.trim()),
  hasHousePanel: [...document.querySelectorAll('.panel-link')].some(x=>/открыть/i.test(x.textContent||'')),
  save: !!localStorage.getItem('little-sprouts-save-v2'),
}));
// open house panel in prod
await page.evaluate(()=>{ const b=[...document.querySelectorAll('.panel-link')].find(x=>/открыть/i.test(x.textContent||'')); b&&b.click(); });
await new Promise(r=>setTimeout(r,900));
const house = await page.evaluate(()=>({
  open: !!document.querySelector('.house-hero'),
  title: document.querySelector('.modal-title')?.textContent,
  tabs: [...document.querySelectorAll('.tab')].map(t=>t.textContent.trim()),
}));
await page.screenshot({path:'shots/prod-v4-house.png'});
console.log(JSON.stringify({ before, after, house, errors, failed }, null, 1));
await browser.close();
