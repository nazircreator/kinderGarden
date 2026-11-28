import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'shell',
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-gl=swiftshader','--enable-unsafe-swiftshader','--mute-audio'],
  defaultViewport: { width: 1280, height: 800 } });
const page = await browser.newPage();
page.on('pageerror', e=>console.log('ERR', e.message));
await page.goto('http://127.0.0.1:5178/', { waitUntil:'networkidle2' });
await new Promise(r=>setTimeout(r,1100));
await page.evaluate(()=>{ localStorage.removeItem('little-sprouts-save-v2'); localStorage.removeItem('little-sprouts-save-v1'); });
await page.reload({ waitUntil:'networkidle2' });
await new Promise(r=>setTimeout(r,1200));
await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Открыть дверь/i.test(x.textContent||''));b&&b.click();});
await new Promise(r=>setTimeout(r,1400));
const out = await page.evaluate(()=>{
  const e=window.__engine; const T=16;
  return {
    zone: e.zone,
    playerZone: e.world.zoneAt(e.player.x, e.player.y),
    playerTile: [ +(e.player.x/T).toFixed(1), +(e.player.y/T).toFixed(1) ],
    homeSpawn: (()=>{const p=e.world.spawnPoint('home'); return {tile:[+(p.x/T).toFixed(1),+(p.y/T).toFixed(1)], zone:e.world.zoneAt(p.x,p.y), walk:e.world.walkable(p.x,p.y,5)};})(),
    stateZone: e.state.zone,
  };
});
console.log(JSON.stringify(out,null,1));
await page.screenshot({path:'shots/v4-start.png'});
await browser.close();
