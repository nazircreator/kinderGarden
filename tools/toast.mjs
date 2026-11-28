import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'shell',
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-gl=swiftshader','--enable-unsafe-swiftshader','--mute-audio'],
  defaultViewport: { width: 1280, height: 800 } });
const page = await browser.newPage();
page.on('pageerror', e=>console.log('ERR', e.message));
await page.goto('http://127.0.0.1:5178/', { waitUntil:'networkidle2' });
await new Promise(r=>setTimeout(r,900));
await page.evaluate(()=>localStorage.clear());
await page.reload({waitUntil:'networkidle2'});
await new Promise(r=>setTimeout(r,1100));
await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Открыть дверь/i.test(x.textContent||''));b&&b.click();});
await new Promise(r=>setTimeout(r,700));
const a = await page.evaluate(()=>({ toast: document.querySelector('.toast')?.textContent, zone: window.__engine.zone, zseen: window.__engine.state.flags.zonesSeen }));
await new Promise(r=>setTimeout(r,2500));
const b = await page.evaluate(()=>({ toast: document.querySelector('.toast')?.textContent, zone: window.__engine.zone, zseen: window.__engine.state.flags.zonesSeen, plate: document.querySelector('.zp-name')?.textContent }));
console.log(JSON.stringify({a,b},null,1));
await browser.close();
