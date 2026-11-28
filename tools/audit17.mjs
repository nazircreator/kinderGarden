import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'shell',
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-gl=swiftshader','--enable-unsafe-swiftshader','--mute-audio'],
  defaultViewport: { width: 1440, height: 900 } });
const page = await browser.newPage();
const errors=[]; page.on('pageerror', e=>errors.push(e.message));
const cyr=/[\u0400-\u04FF]/;
await page.goto('http://127.0.0.1:5178/', { waitUntil:'networkidle2' });
await new Promise(r=>setTimeout(r,900));
await page.evaluate(()=>localStorage.clear());
await page.reload({waitUntil:'networkidle2'});
await new Promise(r=>setTimeout(r,1200));

const rep={};
// титульный
rep.title = await page.evaluate(()=>document.body.innerText.replace(/\s+/g,' ').slice(0,200));
await page.evaluate(()=>{const b=[...document.querySelectorAll('.title-btns button')][0];b&&b.click();});
await new Promise(r=>setTimeout(r,1400));

// обучение + подсказка + зона + тост
rep.game = await page.evaluate(()=>{
  const tut=document.querySelector('.tutorial-card')?.innerText||'';
  const hint=document.querySelector('.hint-strip')?.innerText||'';
  const toast=document.querySelector('.toast')?.innerText||'';
  const plate=document.querySelector('.view-overlay')?.innerText||'';
  return [tut,hint,toast,plate].join(' | ').replace(/\s+/g,' ').slice(0,300);
});

// дыхание
await page.keyboard.press('b');
await new Promise(r=>setTimeout(r,900));
rep.breath = await page.evaluate(()=>document.querySelector('.breath-overlay')?.innerText.replace(/\s+/g,' ')||'');
await page.evaluate(()=>window.__engine.cancelBreathing());
await new Promise(r=>setTimeout(r,300));

// речь после заботы
rep.speech = await page.evaluate(async ()=>{
  const e=window.__engine;
  const sp=Object.values(e.state.sprouts)[0];
  e.state.berries=5; e.state.dew=5;
  e.care(sp.id,'feed');
  await new Promise(r=>setTimeout(r,400));
  return document.querySelector('.speech-toast')?.innerText.replace(/\s+/g,' ')||'';
});

// письмо
rep.letter = await page.evaluate(async ()=>{
  const e=window.__engine;
  e.state.quests['ch1']={tasks:{feed3:3,soothe1:1,talk2:2,decor1:1},done:true,claimed:false};
  e.state.flags.chapterSeen='ch1';
  e.claimChapter('ch1');
  await new Promise(r=>setTimeout(r,500));
  const t=document.querySelector('.letter-modal')?.innerText.replace(/\s+/g,' ')||'';
  e.closeLetter();
  return t.slice(0,260);
});

// мобильный
await page.setViewport({ width: 420, height: 860, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await new Promise(r=>setTimeout(r,900));
await page.evaluate(()=>{const b=[...document.querySelectorAll('.title-btns button')][0];b&&b.click();});
await new Promise(r=>setTimeout(r,1200));
rep.mobile = await page.evaluate(()=>document.body.innerText.replace(/\s+/g,' ').slice(0,220));

console.log(JSON.stringify({ rep, cyr: Object.fromEntries(Object.entries(rep).map(([k,v])=>[k, cyr.test(v)])), errors }, null, 1));
await browser.close();
