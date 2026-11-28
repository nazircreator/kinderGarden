import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'shell',
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-gl=swiftshader','--enable-unsafe-swiftshader','--mute-audio'],
  defaultViewport: { width: 1280, height: 800 } });
const page = await browser.newPage();
page.on('pageerror', e=>console.log('ERR', e.message));
await page.goto('http://127.0.0.1:5178/', { waitUntil:'networkidle2' });
await new Promise(r=>setTimeout(r,900));
await page.evaluate(()=>localStorage.clear());
await page.reload({waitUntil:'networkidle2'});
await new Promise(r=>setTimeout(r,1100));
await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Открыть дверь|Продолжить/i.test(x.textContent||''));b&&b.click();});
await new Promise(r=>setTimeout(r,1200));

const out = await page.evaluate(() => {
  const e = window.__engine;
  const id = Object.keys(e.state.sprouts)[0];
  const sp = e.state.sprouts[id];
  sp.stage = 0; sp.growth = 0;
  const marks = [];
  // имитация одного дня хорошего ухода: 1200 игровых минут
  for (let i=0;i<1200;i++){
    sp.needs = {hunger:100,hydration:100,energy:100,comfort:100};
    e.state.clock = 360 + i;
    e.updateNeeds(1 * 0.42);
    if (i===300||i===600||i===900||i===1199) marks.push({min:i, growth:+sp.growth.toFixed(1), stage:sp.stage});
  }
  // сколько дней до расцвета при хорошем уходе
  let days=0;
  while (sp.stage<3 && days<30){
    for (let i=0;i<1200;i++){ sp.needs={hunger:100,hydration:100,energy:100,comfort:100}; e.updateNeeds(1*0.42); }
    days++;
  }
  return { marks, daysToBloom: days, stage: sp.stage, growth: +sp.growth.toFixed(1) };
});
console.log(JSON.stringify(out,null,1));
await browser.close();
