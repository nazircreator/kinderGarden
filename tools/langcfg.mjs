import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'shell',
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-gl=swiftshader','--enable-unsafe-swiftshader','--mute-audio'],
  defaultViewport: { width: 1280, height: 800 } });
const page = await browser.newPage();
const errors=[]; page.on('pageerror', e=>errors.push(e.message));
await page.goto('http://127.0.0.1:5178/', { waitUntil:'networkidle2' });
await new Promise(r=>setTimeout(r,900));

const run = async (loc) => {
  await page.evaluate((l)=>{ localStorage.clear(); if(l) localStorage.setItem('little-sprouts-locale', l); }, loc);
  await page.reload({waitUntil:'networkidle2'});
  await new Promise(r=>setTimeout(r,1200));
  const title = await page.evaluate(()=>({
    logo: document.querySelector('.title-logo')?.textContent?.replace(/\s+/g,' ').trim(),
    btn: [...document.querySelectorAll('button')].map(b=>b.textContent.trim()).find(x=>x && !/^EN|^RU|^JA/.test(x)),
    htmlLang: document.documentElement.lang,
  }));
  await page.evaluate(()=>{const b=[...document.querySelectorAll('.title-btns button')][0];b&&b.click();});
  await new Promise(r=>setTimeout(r,1300));
  const game = await page.evaluate(()=>({
    brand: document.querySelector('.brand-title')?.textContent,
    zone: document.querySelector('.zp-name')?.textContent,
    hint: document.querySelector('.hint-strip')?.textContent?.replace(/\s+/g,' ').trim(),
    next: [...document.querySelectorAll('.panel-title')].map(x=>x.textContent.trim()),
  }));
  return { loc, title, game };
};

console.log('DEFAULT:', JSON.stringify(await run(null), null, 1));
console.log('RU:', JSON.stringify(await run('ru'), null, 1));
console.log('JA:', JSON.stringify(await run('ja'), null, 1));
console.log('errors:', errors);
await browser.close();
