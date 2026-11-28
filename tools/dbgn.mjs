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
const out = await page.evaluate(async ()=>{
  const e=window.__engine;
  const res=[];
  res.push({step:'start', day:e.state.day, sprouts:Object.keys(e.state.sprouts), cap:e.snapshot().capacity});
  e.state.unlocked.arcade = true;
  for (let i=0;i<16;i++){
    e.endDay('t');
    res.push({step:'day'+(i+2), day:e.state.day, count:Object.keys(e.state.sprouts).length, cap:e.snapshot().capacity, hasNerdy: !!e.state.sprouts.nerdy, last: Object.keys(e.state.sprouts).slice(-1)[0]});
  }
  return res;
});
console.log(JSON.stringify(out,null,1));
await browser.close();
