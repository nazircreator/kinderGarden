import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'shell',
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-gl=swiftshader','--enable-unsafe-swiftshader','--mute-audio'],
  defaultViewport: { width: 1440, height: 900 } });
const page = await browser.newPage();
const errors=[]; const failed=[];
page.on('pageerror', e=>errors.push(e.message));
page.on('console', m=>{ if(m.type()==='error') errors.push('console: '+m.text()); });
page.on('requestfailed', r=>failed.push(r.url()));
await page.goto('http://127.0.0.1:5179/', { waitUntil:'networkidle2', timeout:60000 });
await new Promise(r=>setTimeout(r,1200));
await page.evaluate(()=>localStorage.clear());
await page.reload({waitUntil:'networkidle2'});
await new Promise(r=>setTimeout(r,1200));
const title = await page.evaluate(()=> document.querySelector('.title-logo')?.textContent?.trim());
await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Открыть дверь/i.test(x.textContent||''));b&&b.click();});
await new Promise(r=>setTimeout(r,1400));
const game = await page.evaluate(()=>({
  devHook: '__engine' in window,
  zone: document.querySelector('.zp-name')?.textContent,
  panels: [...document.querySelectorAll('.panel-title')].map(x=>x.textContent.trim()),
  hud: [...document.querySelectorAll('.chip')].map(c=>c.textContent.trim()),
}));
await page.evaluate(()=>document.querySelector('.icon-btn-main')?.click());
await new Promise(r=>setTimeout(r,800));
const shop = await page.evaluate(()=>({
  open: !!document.querySelector('.shop-screen'),
  tabs: [...document.querySelectorAll('.shop-tab')].map(t=>t.textContent.trim()),
}));
console.log(JSON.stringify({ title, game, shop, errors, failed }, null, 1));
await browser.close();
