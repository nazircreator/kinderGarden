import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'shell',
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-gl=swiftshader','--enable-unsafe-swiftshader','--mute-audio'],
  defaultViewport: { width: 1280, height: 800 } });
const page = await browser.newPage();
const errors=[]; page.on('pageerror', e=>errors.push(e.message));
await page.goto('http://127.0.0.1:5179/', { waitUntil:'networkidle2' });
await new Promise(r=>setTimeout(r,900));
await page.evaluate(()=>localStorage.clear());
await page.reload({waitUntil:'networkidle2'});
await new Promise(r=>setTimeout(r,1200));
await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Открыть дверь/i.test(x.textContent||''));b&&b.click();});
await new Promise(r=>setTimeout(r,1400));
const out = await page.evaluate(()=>({
  plate: document.querySelector('.zp-name')?.textContent,
  toast: document.querySelector('.toast')?.textContent,
  chips: [...document.querySelectorAll('.chip')].map(c=>c.textContent.trim()),
  zone: window.__engine?.zone,
  intro: !!document.querySelector('.title-screen'),
}));
console.log(JSON.stringify({out, errors},null,1));
await page.screenshot({path:'shots/prod-fresh-home.png'});
await browser.close();
