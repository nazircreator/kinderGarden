import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'shell',
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-gl=swiftshader','--enable-unsafe-swiftshader','--mute-audio'],
  defaultViewport: { width: 1440, height: 900 } });
const page = await browser.newPage();
const errors=[]; page.on('pageerror', e=>errors.push(e.message+' | '+(e.stack||'').split('\n')[1]));
page.on('console', m=>{ if(m.type()==='error' && !/404/.test(m.text())) errors.push('console: '+m.text()); });
await page.goto('http://127.0.0.1:5178/', { waitUntil:'networkidle2' });
await new Promise(r=>setTimeout(r,1200));
const out = {};

out.title = await page.evaluate(()=>({ text: document.body.innerText.slice(0,220) }));
await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Открыть дверь/i.test(x.textContent||''));b&&b.click();});
await new Promise(r=>setTimeout(r,1400));
out.start = await page.evaluate(()=>{
  const e=window.__engine; const s=e.snapshot();
  return { zone:s.zone, zoneName:s.zoneName, day:s.day, coins:s.coins, wood:s.wood, house:s.houseName, capacity:s.capacity,
           sprouts:s.sprouts.map(x=>({n:x.name,zone:x.zone})), player:{x:Math.round(e.player.x),y:Math.round(e.player.y)},
           hudChips:[...document.querySelectorAll('.chip')].map(c=>c.textContent.trim()) };
});
await page.screenshot({path:'shots/v4-home.png'});

// geometry: home reachable from meadow, grove reachable
out.geo = await page.evaluate(()=>{
  const e=window.__engine, T=16;
  const at=(z)=>e.world.spawnPoint(z);
  const info=(p)=>({tile:[+(p.x/T).toFixed(1),+(p.y/T).toFixed(1)], zone:e.world.zoneAt(p.x,p.y), walk:e.world.walkable(p.x,p.y,5)});
  const gates=e.world.gateList.map(g=>({id:g.id, from:g.from,to:g.to, tiles:g.tiles.map(t=>e.world.walkable(t.x*T+8,t.y*T+8,4))}));
  return { home:info(at('home')), grove:info(at('grove')), meadow:info(at('meadow')), gates };
});

// chopping
out.chop = await page.evaluate(async ()=>{
  const e=window.__engine; const T=16;
  e.teleportToZone('grove');
  await new Promise(r=>setTimeout(r,300));
  const trees=e.groveTrees();
  const t=trees[0];
  e.player.x=t.x+18; e.player.y=t.y+10; e.emit(true);
  const before={wood:e.state.wood, prompt:e.currentPrompt()};
  const hits=[];
  for (let i=0;i<3;i++){ hits.push({prompt:e.currentPrompt()?.action}); e.interact(); hits.push({wood:e.state.wood, hits:(e.state.trees[t.key]?.hits??0)}); }
  return { treeCount:trees.length, before, hits, afterWood:e.state.wood, stump: e.nearTree()?.stump, promptAfter: e.currentPrompt()?.action };
});
await page.screenshot({path:'shots/v4-grove.png'});

// selling
out.sell = await page.evaluate(()=>{
  const e=window.__engine;
  e.state.wood = 40;
  const before={wood:e.state.wood, coins:e.state.coins, price:e.snapshot().woodPrice};
  const r=e.sellWood();
  return { before, r, after:{wood:e.state.wood, coins:e.state.coins} };
});

// house panel UI
await page.evaluate(()=>{ window.__engine.state.coins = 2000; });
await page.keyboard.press('j'); await new Promise(r=>setTimeout(r,700));
const journalHas = await page.evaluate(()=>({ tabs:[...document.querySelectorAll('.tab')].map(t=>t.textContent.trim()) }));
out.journalTabs = journalHas;
await page.keyboard.press('Escape');

// open house panel via rail link
const opened = await page.evaluate(()=>{
  const b=[...document.querySelectorAll('.panel-link')].find(x=>/открыть/i.test(x.textContent||''));
  if(b){b.click();return b.closest('.panel')?.querySelector('.panel-title')?.textContent;} return false;
});
await new Promise(r=>setTimeout(r,900));
out.housePanel = await page.evaluate(()=>({
  open: !!document.querySelector('.house-hero'),
  title: document.querySelector('.modal-title')?.textContent,
  houseName: document.querySelector('.hh-name')?.textContent,
  stats: [...document.querySelectorAll('.hh-stat')].map(x=>x.textContent.trim()),
  tabs: [...document.querySelectorAll('.tab')].map(t=>t.textContent.trim()),
}));
await page.screenshot({path:'shots/v4-house.png'});

// upgrade house through UI
const clickedNext = await page.evaluate(()=>{
  const b=[...document.querySelectorAll('button')].find(x=>/Перестроить дом/i.test(x.textContent||''));
  if(b){b.click();return true;} return false;
});
await new Promise(r=>setTimeout(r,900));
out.upgradeHouse = await page.evaluate(()=>({
  clicked: true, level: window.__engine.state.houseLevel,
  coins: window.__engine.state.coins,
  name: document.querySelector('.hh-name')?.textContent,
  capacity: window.__engine.snapshot().capacity,
}));

// buy an upgrade
const buyUp = await page.evaluate(()=>{
  const tab=[...document.querySelectorAll('.tab')].find(t=>/Улучшения/i.test(t.textContent||''));
  if(tab){tab.click();return true;} return false;
});
await new Promise(r=>setTimeout(r,600));
const built = await page.evaluate(()=>{
  const b=[...document.querySelectorAll('.upgrade-card .btn')].find(x=>/Построить/i.test(x.textContent||''));
  if(b){b.click();return b.closest('.upgrade-card')?.querySelector('.uc-name')?.textContent;} return null;
});
await new Promise(r=>setTimeout(r,700));
out.upgrade = await page.evaluate((builtName)=>({
  builtName,
  upgrades: window.__engine.state.upgrades,
  rooms: window.__engine.state.rooms,
  quality: window.__engine.snapshot().quality,
  coins: window.__engine.state.coins,
}), built);
await page.screenshot({path:'shots/v4-upgrades.png'});
console.log(JSON.stringify({out, errors}, null, 1));
await browser.close();
