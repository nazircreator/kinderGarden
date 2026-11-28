import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'shell',
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-gl=swiftshader','--enable-unsafe-swiftshader','--mute-audio'],
  defaultViewport: { width: 1280, height: 800 } });
const page = await browser.newPage();
page.on('pageerror', e=>console.log('ERR', e.message));
await page.goto('http://127.0.0.1:5178/', { waitUntil:'networkidle2' });
await new Promise(r=>setTimeout(r,900));
await page.evaluate(()=>{ localStorage.clear(); });
await page.reload({ waitUntil:'networkidle2' });
await new Promise(r=>setTimeout(r,1100));
await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Открыть дверь/i.test(x.textContent||''));b&&b.click();});
await new Promise(r=>setTimeout(r,1300));
const start = await page.evaluate(()=>({ zone: window.__engine.zone, tile:[+(window.__engine.player.x/16).toFixed(1),+(window.__engine.player.y/16).toFixed(1)] }));
// walk south out of the house
await page.keyboard.down('s'); await new Promise(r=>setTimeout(r,2600)); await page.keyboard.up('s');
const out1 = await page.evaluate(()=>({ zone: window.__engine.zone, tile:[+(window.__engine.player.x/16).toFixed(1),+(window.__engine.player.y/16).toFixed(1)] }));
// walk back north into the house
await page.keyboard.down('w'); await new Promise(r=>setTimeout(r,2600)); await page.keyboard.up('w');
const out2 = await page.evaluate(()=>({ zone: window.__engine.zone, tile:[+(window.__engine.player.x/16).toFixed(1),+(window.__engine.player.y/16).toFixed(1)] }));
console.log(JSON.stringify({ start, afterSouth: out1, afterNorth: out2 }));
await browser.close();
