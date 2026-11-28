import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'shell',
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-gl=swiftshader','--enable-unsafe-swiftshader','--mute-audio'],
  defaultViewport: { width: 1280, height: 800 } });
const page = await browser.newPage();
const errors=[]; page.on('pageerror', e=>errors.push(e.message));
await page.goto('http://127.0.0.1:5178/', { waitUntil:'networkidle2' });
await new Promise(r=>setTimeout(r,900));
// чистое состояние: ни сохранения, ни выбранного языка
await page.evaluate(()=>localStorage.clear());
await page.reload({waitUntil:'networkidle2'});
await new Promise(r=>setTimeout(r,1300));
const fresh = await page.evaluate(()=>({
  htmlLang: document.documentElement.lang,
  brand: document.querySelector('.brand-title')?.textContent ?? null,
  title: document.querySelector('.title-logo')?.textContent?.replace(/\s+/g,' ').trim(),
  startBtn: [...document.querySelectorAll('button')].map(b=>b.textContent.trim()).find(x=>/door|Open/i.test(x)),
  namePlaceholder: document.querySelector('#keeper')?.getAttribute('placeholder'),
  tagline: document.querySelector('.title-tag')?.textContent?.slice(0,50),
}));
// старт и проверка игрового экрана
await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Open the house door/i.test(x.textContent||''));b&&b.click();});
await new Promise(r=>setTimeout(r,1400));
const game = await page.evaluate(()=>({
  zone: document.querySelector('.zp-name')?.textContent,
  hint: document.querySelector('.hint-strip')?.textContent?.replace(/\s+/g,' ').trim(),
  panels: [...document.querySelectorAll('.panel-title')].map(x=>x.textContent.trim()),
  keeper: JSON.parse(localStorage.getItem('little-sprouts-save-v2')||'{}').keeperName,
  langStored: localStorage.getItem('little-sprouts-locale'),
}));
// магазин по-английски
await page.evaluate(()=>document.querySelector('.icon-btn-main')?.click());
await new Promise(r=>setTimeout(r,700));
const shop = await page.evaluate(()=>({
  title: document.querySelector('.screen-title')?.textContent,
  tabs: [...document.querySelectorAll('.shop-tab')].map(t=>t.textContent.trim()),
}));
console.log(JSON.stringify({ fresh, game, shop, errors }, null, 1));
await browser.close();
