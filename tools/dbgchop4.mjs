import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'shell',
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-gl=swiftshader','--enable-unsafe-swiftshader','--mute-audio'],
  defaultViewport: { width: 1280, height: 800 } });
const page = await browser.newPage();
await page.goto('http://127.0.0.1:5178/', { waitUntil:'networkidle2' });
await new Promise(r=>setTimeout(r,1000));
await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Открыть дверь|Продолжить/i.test(x.textContent||''));b&&b.click();});
await new Promise(r=>setTimeout(r,1000));
const out = await page.evaluate(()=>{
  const e=window.__engine;
  e.teleportToZone('grove');
  const t=e.groveTrees()[3];
  e.player.x=t.x+18; e.player.y=t.y+10; e.emit(true);
  const log=[];
  for (let i=0;i<4;i++){
    const before=JSON.stringify(e.state.trees);
    const nt=e.nearTree();
    e.interact();
    log.push({i, nearHits:nt?.hits, before, after:JSON.stringify(e.state.trees), wood:e.state.wood});
  }
  return log;
});
console.log(JSON.stringify(out,null,1));
await browser.close();
