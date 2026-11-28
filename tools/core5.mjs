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

const out = {};
// забота и разговор
out.care = await page.evaluate(async ()=>{
  const e=window.__engine;
  const sp=Object.values(e.state.sprouts)[0]; const a=e.actors[sp.id];
  e.player.x=a.x+16; e.player.y=a.y+6;
  e.emit(true);
  await new Promise(r=>setTimeout(r,300));
  const prompt=e.currentPrompt();
  e.openCare(sp.id);
  await new Promise(r=>setTimeout(r,500));
  const careOpen = !!document.querySelector('.care-modal');
  e.startTalk(sp.id);
  await new Promise(r=>setTimeout(r,400));
  const opts = e.dialogue?.options?.length ?? 0;
  e.chooseTalk('listen');
  await new Promise(r=>setTimeout(r,300));
  const reply = e.dialogue?.options?.length === 0;
  e.closeDialogue(); e.closeCare();
  return { prompt: prompt?.action, careOpen, opts, reply };
});

// дыхание
out.breath = await page.evaluate(async ()=>{
  const e=window.__engine;
  e.startBreathing();
  await new Promise(r=>setTimeout(r,400));
  const active = e.breath.active;
  e.breath.progress = 17.9; e.updateBreath(0.5);
  await new Promise(r=>setTimeout(r,300));
  return { started: active, finished: !e.breath.active, breathes: e.state.stats.breathes };
});

// рубка и рост стадии
out.chop = await page.evaluate(async ()=>{
  const e=window.__engine;
  e.teleportToZone('grove');
  await new Promise(r=>setTimeout(r,400));
  const t=e.groveTrees()[0];
  e.player.x=t.x+18; e.player.y=t.y+10;
  for (let i=0;i<3;i++) e.interact();
  return { wood: e.state.wood };
});

// рост до расцвета
out.growth = await page.evaluate(()=>{
  const e=window.__engine;
  const sp=Object.values(e.state.sprouts)[0];
  sp.stage=0; sp.growth=0;
  for (let d=0; d<5 && sp.stage<3; d++){
    for (let i=0;i<1200;i++){ sp.needs={hunger:100,hydration:100,energy:100,comfort:100}; e.updateNeeds(0.42); }
  }
  return { stage: sp.stage, growth: Math.round(sp.growth) };
});

// новый день
out.day = await page.evaluate(()=>{
  const e=window.__engine;
  const before=e.state.day;
  e.endDay('test');
  return { before, after: e.state.day, zone: e.zone, children: Object.keys(e.state.sprouts).length };
});

// сохранение/загрузка
out.persist = await page.evaluate(()=>{
  const e=window.__engine;
  e.state.coins=777; e.state.wood=42; e.save();
  const raw=JSON.parse(localStorage.getItem('little-sprouts-save-v2'));
  return { coins: raw.coins, wood: raw.wood, house: raw.houseLevel };
});

console.log(JSON.stringify({ out, errors }, null, 1));
await browser.close();
