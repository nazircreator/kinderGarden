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
await new Promise(r=>setTimeout(r,1100));
await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Открыть дверь/i.test(x.textContent||''));b&&b.click();});
await new Promise(r=>setTimeout(r,1200));

const views = [];
const read = ()=>page.evaluate(()=>({ z: window.__engine.zoom, view: {...window.__engine.view}, canvas: [window.__engine.canvas.width, window.__engine.canvas.height] }));
views.push({ step:'base', ...(await read()) });
await page.evaluate(()=>window.__engine.setZoom(1.5));
await new Promise(r=>setTimeout(r,300));
views.push({ step:'zoom 1.5', ...(await read()) });
await page.evaluate(()=>window.__engine.setZoom(0.8));
await new Promise(r=>setTimeout(r,300));
views.push({ step:'zoom 0.8', ...(await read()) });
await page.evaluate(()=>window.__engine.setZoom(1));
await new Promise(r=>setTimeout(r,300));

// Ctrl+wheel
await page.evaluate(()=>{ window.__engine.setZoom(1); });
await new Promise(r=>setTimeout(r,200));
await page.keyboard.down('Control');
await page.mouse.move(700,450);
await page.mouse.wheel({ deltaY: -120 });
await page.keyboard.up('Control');
await new Promise(r=>setTimeout(r,400));
views.push({ step:'ctrl+wheel', ...(await read()) });

// кнопки зума в UI
const zoomBtns = await page.evaluate(()=>document.querySelectorAll('.zoom-btn').length);
const before = await page.evaluate(()=>window.__engine.zoom);
await page.evaluate(()=>document.querySelector('.zoom-btn')?.click());
await new Promise(r=>setTimeout(r,300));
const after = await page.evaluate(()=>window.__engine.zoom);

console.log(JSON.stringify({ views, zoomBtns, plusBtn: {before, after}, errors }, null, 1));
await page.screenshot({path:'shots/v6-zoom.png'});

// мобильный бег
await page.setViewport({ width: 420, height: 860, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await new Promise(r=>setTimeout(r,700));
await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Открыть дверь|Продолжить/i.test(x.textContent||''));b&&b.click();});
await new Promise(r=>setTimeout(r,1100));
const runBtn = await page.evaluate(()=>({
  exists: !!document.querySelector('.dpad .run'),
  label: document.querySelector('.dpad .run')?.textContent?.trim(),
}));
console.log('MOBILE RUN', JSON.stringify(runBtn));
await page.screenshot({path:'shots/v6-mobile.png'});
await browser.close();
