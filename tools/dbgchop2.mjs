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
const out = await page.evaluate(()=>{
  const e=window.__engine;
  e.teleportToZone('grove');
  const t=e.groveTrees()[0];
  e.player.x=t.x+18; e.player.y=t.y+10;
  // call chopTree directly, synchronous, no waiting
  const s=[];
  for (let i=0;i<3;i++){ e.chopTree(t); s.push(JSON.stringify(e.state.trees[t.key])); }
  return { seq:s, wood:e.state.wood, day:e.state.day };
});
console.log('SYNC:', JSON.stringify(out));

const out2 = await page.evaluate(async ()=>{
  const e=window.__engine;
  const t=e.groveTrees()[1];
  e.player.x=t.x+18; e.player.y=t.y+10;
  const s=[];
  for (let i=0;i<2;i++){ e.chopTree(t); s.push(JSON.stringify(e.state.trees[t.key])); await new Promise(r=>setTimeout(r,50)); }
  s.push('after-frames:'+JSON.stringify(e.state.trees[t.key]));
  return { seq:s };
});
console.log('ASYNC:', JSON.stringify(out2));
await browser.close();
