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

const start = await page.evaluate(()=>({ z: window.__engine.zone, x: Math.round(window.__engine.player.x/16), y: Math.round(window.__engine.player.y/16) }));

// walk north to the door (door at tile 35-36, y=20-21)
await page.keyboard.down('w'); await new Promise(r=>setTimeout(r,2200)); await page.keyboard.up('w');
const walked = await page.evaluate(()=>{
  const e=window.__engine;
  return { zone:e.zone, tile:[+(e.player.x/16).toFixed(1), +(e.player.y/16).toFixed(1)], walkable:e.world.walkable(e.player.x,e.player.y,5) };
});

// interact near door to go outside
await page.evaluate(()=>{ const e=window.__engine; const g=e.nearGate(); if(!g){ e.player.x=36*16; e.player.y=20.2*16; } });
await new Promise(r=>setTimeout(r,300));
const prompt = await page.evaluate(()=>window.__engine.currentPrompt());
await page.evaluate(()=>window.__engine.interact());
await new Promise(r=>setTimeout(r,900));
const after = await page.evaluate(()=>({ zone: window.__engine.zone, tile:[+(window.__engine.player.x/16).toFixed(1), +(window.__engine.player.y/16).toFixed(1)] }));

// can children be reached in the house?
const kids = await page.evaluate(()=>{
  const e=window.__engine;
  return Object.values(e.state.sprouts).map(sp=>{
    const a=e.actors[sp.id];
    return { id:sp.id, zone:e.world.zoneAt(a.x,a.y), walk:e.world.walkable(a.x,a.y,4), tile:[+(a.x/16).toFixed(1),+(a.y/16).toFixed(1)] };
  });
});
console.log(JSON.stringify({ start, walked, prompt, after, kids }, null, 1));
await page.screenshot({path:'shots/v4-home-walk.png'});
await browser.close();
