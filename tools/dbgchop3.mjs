import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'shell',
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-gl=swiftshader','--enable-unsafe-swiftshader','--mute-audio'],
  defaultViewport: { width: 1280, height: 800 } });
const page = await browser.newPage();
page.on('pageerror', e=>console.log('ERR', e.message));
await page.goto('http://127.0.0.1:5178/', { waitUntil:'networkidle2' });
await new Promise(r=>setTimeout(r,1000));
await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Открыть дверь|Продолжить/i.test(x.textContent||''));b&&b.click();});
await new Promise(r=>setTimeout(r,1000));
const out = await page.evaluate(async ()=>{
  const e=window.__engine;
  e.teleportToZone('grove');
  const t=e.groveTrees()[2];
  const s=[];
  for (let i=0;i<3;i++){
    const saved = JSON.parse(localStorage.getItem('little-sprouts-save-v2')||'{}');
    s.push({ before: JSON.stringify(e.state.trees[t.key]), savedRec: JSON.stringify(saved.trees?.[t.key]) });
    e.chopTree(t);
    await new Promise(r=>setTimeout(r,100));
    s.push({ afterFrame: JSON.stringify(e.state.trees[t.key]) });
  }
  return s;
});
console.log(JSON.stringify(out,null,1));
await browser.close();
