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
  const e=window.__engine; const T=16;
  e.teleportToZone('grove');
  await new Promise(r=>setTimeout(r,400));
  const t=e.groveTrees()[0];
  e.player.x=t.x+18; e.player.y=t.y+10; e.emit(true);
  const log=[];
  for (let i=0;i<4;i++){
    const nt=e.nearTree();
    log.push({i, ntHits: nt?.hits, stump: nt?.stump, treesRec: JSON.stringify(e.state.trees[t.key]), day:e.state.day});
    e.interact();
    log.push({afterCall: JSON.stringify(e.state.trees[t.key]), wood:e.state.wood});
  }
  return { key:t.key, log };
});
console.log(JSON.stringify(out,null,1));
await browser.close();
