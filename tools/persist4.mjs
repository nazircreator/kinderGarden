import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'shell',
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-gl=swiftshader','--enable-unsafe-swiftshader','--mute-audio'],
  defaultViewport: { width: 1280, height: 800 } });
const page = await browser.newPage();
const errors=[]; page.on('pageerror', e=>errors.push(e.message));
await page.goto('http://127.0.0.1:5178/', { waitUntil:'networkidle2' });
await new Promise(r=>setTimeout(r,900));
await page.evaluate(()=>localStorage.clear());
await page.reload({waitUntil:'networkidle2'});
await new Promise(r=>setTimeout(r,1100));
await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Открыть дверь/i.test(x.textContent||''));b&&b.click();});
await new Promise(r=>setTimeout(r,1200));

const before = await page.evaluate(()=>{
  const e=window.__engine;
  e.state.coins = 5000;
  e.upgradeHouse();                    // -> level 2
  e.state.coins = 5000;
  e.upgradeHouse();                    // -> level 3
  e.applyUpgrade('bedroom');
  e.applyUpgrade('library');
  e.state.wood = 25;
  // chop one tree so its stump must persist within the day
  e.teleportToZone('grove');
  const t = e.groveTrees()[0];
  e.player.x=t.x+18; e.player.y=t.y+10;
  for (let i=0;i<3;i++) e.chopTree(t);
  e.save();
  return { level:e.state.houseLevel, coins:e.state.coins, wood:e.state.wood, rooms:e.state.rooms, upgrades:e.state.upgrades,
           trees:Object.keys(e.state.trees).length, capacity:e.snapshot().capacity, day:e.state.day };
});
await page.reload({waitUntil:'networkidle2'});
await new Promise(r=>setTimeout(r,1100));
await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Продолжить/i.test(x.textContent||''));b&&b.click();});
await new Promise(r=>setTimeout(r,1200));
const after = await page.evaluate(()=>{
  const e=window.__engine;
  return { level:e.state.houseLevel, coins:e.state.coins, wood:e.state.wood, rooms:e.state.rooms, upgrades:e.state.upgrades,
           trees:Object.keys(e.state.trees).length, capacity:e.snapshot().capacity, day:e.state.day,
           houseName:e.snapshot().houseName, zone:e.zone };
});
console.log(JSON.stringify({ before, after, errors }, null, 1));
await browser.close();
