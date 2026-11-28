import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'shell',
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-gl=swiftshader','--enable-unsafe-swiftshader','--mute-audio'],
  defaultViewport: { width: 1440, height: 900 } });
const page = await browser.newPage();
const errors=[]; const failed=[];
page.on('pageerror', e=>errors.push(e.message));
page.on('console', m=>{ if(m.type()==='error') errors.push('console: '+m.text()); });
page.on('requestfailed', r=>failed.push(r.url()));
await page.goto('http://127.0.0.1:5180/', { waitUntil:'networkidle2', timeout:60000 });
await new Promise(r=>setTimeout(r,1200));
await page.evaluate(()=>localStorage.clear());
await page.reload({waitUntil:'networkidle2'});
await new Promise(r=>setTimeout(r,1200));
await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/дверь/i.test(x.textContent||''));b&&b.click();});
await new Promise(r=>setTimeout(r,1400));
const base = await page.evaluate(()=>({
  language: document.documentElement.lang,
  zone: document.querySelector('.zp-name')?.textContent,
  hint: document.querySelector('.hint-strip')?.textContent?.replace(/\s+/g,' ').trim(),
  zoomBtns: document.querySelectorAll('.zoom-btn').length,
  dev: '__engine' in window,
  panels: [...document.querySelectorAll('.panel-title')].map(x=>x.textContent.trim()),
}));
await page.keyboard.press('m');
await new Promise(r=>setTimeout(r,600));
const map = await page.evaluate(()=>({ title: document.querySelector('.screen-title')?.textContent, zones: document.querySelectorAll('.map-zone').length }));
await page.keyboard.press('Escape');
await page.keyboard.press('u');
await new Promise(r=>setTimeout(r,600));
const house = await page.evaluate(()=>({ title: document.querySelector('.screen-title')?.textContent, rooms: document.querySelectorAll('.room-cell').length }));
console.log(JSON.stringify({ base, map, house, errors, failed }, null, 1));
await browser.close();
