import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'shell',
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-gl=swiftshader','--enable-unsafe-swiftshader','--mute-audio'],
  defaultViewport: { width: 1280, height: 800 } });
const page = await browser.newPage();
page.on('pageerror', e=>console.log('ERR', e.message));
await page.goto('http://127.0.0.1:5178/', { waitUntil:'networkidle2' });
await new Promise(r=>setTimeout(r,1000));
await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/дверь|Продолжить/i.test(x.textContent||''));b&&b.click();});
await new Promise(r=>setTimeout(r,1000));
const pre = await page.evaluate(()=>{ window.__engine.state.unlocked.arcade = true; return { unlocked: window.__engine.snapshot().arcadeUnlocked }; });
await new Promise(r=>setTimeout(r,500));  // let ref update
await page.keyboard.press('l');
await new Promise(r=>setTimeout(r,900));
const post = await page.evaluate(()=>({ hub: !!document.querySelector('.arcade-hub-grid'), scrims: document.querySelectorAll('.scrim').length, modals: [...document.querySelectorAll('.modal-title')].map(x=>x.textContent) }));
console.log('PRE', JSON.stringify(pre), 'POST', JSON.stringify(post));
await browser.close();
