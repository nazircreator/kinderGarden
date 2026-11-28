import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'shell',
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-gl=swiftshader','--enable-unsafe-swiftshader','--mute-audio'],
  defaultViewport: { width: 1440, height: 900 } });
const page = await browser.newPage();
const errors=[]; page.on('pageerror', e=>errors.push(e.message));
await page.goto('http://127.0.0.1:5178/', { waitUntil:'networkidle2' });
await new Promise(r=>setTimeout(r,900));
await page.evaluate(()=>localStorage.clear());
await page.reload({waitUntil:'networkidle2'});
await new Promise(r=>setTimeout(r,1200));
await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/дверь|Open the house|家のドア/i.test(x.textContent||''));b&&b.click();});
await new Promise(r=>setTimeout(r,1300));

const snapshot = async () => page.evaluate(()=>({
  brand: document.querySelector('.brand-title')?.textContent,
  chips: [...document.querySelectorAll('.chip')].map(c=>c.textContent.trim()).slice(0,4),
  rail: [...document.querySelectorAll('.panel-title')].map(x=>x.textContent.trim()),
  hint: document.querySelector('.hint-strip')?.textContent?.replace(/\s+/g,' ').trim(),
  lang: document.documentElement.lang,
}));

const out = {};
out.ru = await snapshot();

// открыть настройки и переключить на английский
await page.keyboard.press('Escape');
await page.evaluate(()=>document.querySelectorAll('.hud-actions .icon-btn')[3]?.click());
await new Promise(r=>setTimeout(r,700));
out.settingsRu = await page.evaluate(()=>({
  title: document.querySelector('.screen-title')?.textContent,
  langs: [...document.querySelectorAll('.lang-btn')].map(b=>b.textContent),
  active: document.querySelector('.lang-btn.active')?.textContent,
}));
await page.screenshot({path:'shots/v6-lang-ru.png'});

await page.evaluate(()=>{ const b=[...document.querySelectorAll('.lang-btn')].find(x=>x.textContent==='EN'); b&&b.click(); });
await new Promise(r=>setTimeout(r,700));
out.en = await snapshot();
out.settingsEn = await page.evaluate(()=>({
  title: document.querySelector('.screen-title')?.textContent,
  rows: [...document.querySelectorAll('.sr-name')].map(x=>x.textContent),
  active: document.querySelector('.lang-btn.active')?.textContent,
}));
await page.screenshot({path:'shots/v6-lang-en.png'});

// магазин по-английски
await page.evaluate(()=>document.querySelector('.screen-close')?.click());
await new Promise(r=>setTimeout(r,400));
await page.evaluate(()=>document.querySelector('.icon-btn-main')?.click());
await new Promise(r=>setTimeout(r,700));
out.shopEn = await page.evaluate(()=>({
  title: document.querySelector('.screen-title')?.textContent,
  tabs: [...document.querySelectorAll('.shop-tab')].map(t=>t.textContent.trim()),
  wallet: [...document.querySelectorAll('.wallet-chip')].map(w=>w.textContent.trim()),
}));
await page.screenshot({path:'shots/v6-shop-en.png'});

// японский
await page.evaluate(()=>document.querySelector('.screen-close')?.click());
await new Promise(r=>setTimeout(r,300));
await page.evaluate(()=>document.querySelectorAll('.hud-actions .icon-btn')[3]?.click());
await new Promise(r=>setTimeout(r,600));
await page.evaluate(()=>{ const b=[...document.querySelectorAll('.lang-btn')].find(x=>x.textContent==='JA'); b&&b.click(); });
await new Promise(r=>setTimeout(r,700));
out.ja = await snapshot();
await page.evaluate(()=>document.querySelector('.screen-close')?.click());
await new Promise(r=>setTimeout(r,400));
await page.evaluate(()=>document.querySelector('.icon-btn-main')?.click());
await new Promise(r=>setTimeout(r,700));
out.shopJa = await page.evaluate(()=>({
  title: document.querySelector('.screen-title')?.textContent,
  tabs: [...document.querySelectorAll('.shop-tab')].map(t=>t.textContent.trim()),
}));
await page.screenshot({path:'shots/v6-shop-ja.png'});

// возврат на русский
await page.evaluate(()=>document.querySelector('.screen-close')?.click());
await new Promise(r=>setTimeout(r,300));
await page.evaluate(()=>document.querySelectorAll('.hud-actions .icon-btn')[3]?.click());
await new Promise(r=>setTimeout(r,600));
await page.evaluate(()=>{ const b=[...document.querySelectorAll('.lang-btn')].find(x=>x.textContent==='RU'); b&&b.click(); });
await new Promise(r=>setTimeout(r,600));
out.backToRu = await snapshot();

// сохранение выбора языка
out.persisted = await page.evaluate(()=>localStorage.getItem('little-sprouts-locale'));
console.log(JSON.stringify({ out, errors }, null, 1));
await browser.close();
