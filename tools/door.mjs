import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'shell',
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-gl=swiftshader','--enable-unsafe-swiftshader','--mute-audio'],
  defaultViewport: { width: 1280, height: 800 } });
const page = await browser.newPage();
page.on('pageerror', e=>console.log('ERR', e.message));
await page.goto('http://127.0.0.1:5178/', { waitUntil:'networkidle2' });
await new Promise(r=>setTimeout(r,1000));
await page.evaluate(()=>{ localStorage.clear(); });
await page.reload({ waitUntil:'networkidle2' });
await new Promise(r=>setTimeout(r,1100));
await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Открыть дверь/i.test(x.textContent||''));b&&b.click();});
await new Promise(r=>setTimeout(r,1300));
const grid = await page.evaluate(()=>{
  const e=window.__engine, T=16;
  const rows=[];
  for (let ty=18; ty<=27; ty++){
    let row='';
    for (let tx=32; tx<=40; tx++){
      const wx=tx*T+8, wy=ty*T+8;
      const walk=e.world.walkable(wx,wy,5);
      const zone=e.world.zoneAt(wx,wy);
      row += walk ? (zone==='home'?'H':zone==='meadow'?'m':'?') : '#';
    }
    rows.push(ty+': '+row);
  }
  // which solidRects cover the door tile
  const doorX=36*16+8, doorY=21*16+8;
  const blockers = e.world.solidRects.filter(s => doorX > s.x-6 && doorX < s.x+s.w+6 && doorY > s.y-6 && doorY < s.y+s.h+6);
  return { rows, doorX, doorY, blockers, doorWalk: e.world.walkable(doorX,doorY,5) };
});
console.log(grid.rows.join('\n'));
console.log('doorWalk:', grid.doorWalk, 'blockers:', JSON.stringify(grid.blockers));
await browser.close();
