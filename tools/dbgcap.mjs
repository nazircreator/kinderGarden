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
const out = await page.evaluate(()=>{
  const e=window.__engine;
  const res=[];
  const run = (label)=>{ for (let i=0;i<18;i++) e.endDay('t'); res.push({label, children:Object.keys(e.state.sprouts).length, cap:e.snapshot().capacity, house:e.state.houseLevel, upgrades:[...e.state.upgrades]}); };
  run('level1');
  // upgrade to level 3 + all rooms
  e.state.coins = 99999;
  e.upgradeHouse(); e.upgradeHouse();
  ['bedroom','kitchen','playroom','library','bathroom','conservatory','gardenBeds','sprinklers','hearth','lanternRow','playground'].forEach(id=>e.applyUpgrade(id));
  run('level3+all');
  res.push({label:'final', kind: e.state.houseLevel, cap:e.snapshot().capacity, quality:e.snapshot().quality, children:Object.keys(e.state.sprouts).length, rooms:e.state.rooms});
  return res;
});
console.log(JSON.stringify(out,null,1));
await browser.close();
