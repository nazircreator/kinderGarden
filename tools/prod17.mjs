import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'shell',
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-gl=swiftshader','--enable-unsafe-swiftshader','--mute-audio'],
  defaultViewport: { width: 1440, height: 900 } });
const page = await browser.newPage();
const errors=[]; const failed=[];
page.on('pageerror', e=>errors.push(e.message));
page.on('console', m=>{ if(m.type()==='error') errors.push('console: '+m.text()); });
page.on('requestfailed', r=>failed.push(r.url()));
const cyr=/[\u0400-\u04FF]/;
await page.goto('http://127.0.0.1:5181/', { waitUntil:'networkidle2', timeout:60000 });
await new Promise(r=>setTimeout(r,1200));
await page.evaluate(()=>localStorage.clear());
await page.reload({waitUntil:'networkidle2'});
await new Promise(r=>setTimeout(r,1300));
const title = await page.evaluate(()=>({ text: document.body.innerText.replace(/\s+/g,' ').slice(0,150), lang: document.documentElement.lang, dev: '__engine' in window }));
await page.evaluate(()=>{const b=[...document.querySelectorAll('.title-btns button')][0];b&&b.click();});
await new Promise(r=>setTimeout(r,1500));
const game = await page.evaluate(()=>({
  zone: document.querySelector('.zp-name')?.textContent,
  hint: document.querySelector('.hint-strip')?.textContent?.replace(/\s+/g,' ').trim(),
  body: document.body.innerText.replace(/\s+/g,' ').slice(0,260),
}));
console.log(JSON.stringify({ title, game, cyrTitle: cyr.test(JSON.stringify(title)), cyrGame: cyr.test(JSON.stringify(game)), errors, failed }, null, 1));
await browser.close();
