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
await page.evaluate(()=>{const b=[...document.querySelectorAll('.title-btns button')][0];b&&b.click();});
await new Promise(r=>setTimeout(r,1400));

const screens = ['journal','map','shop','house','settings','help','arcade'];
const report={};
for (const s of screens) {
  const r = await page.evaluate(async (scr)=>{
    const e=window.__engine;
    if (scr==='arcade') e.state.unlocked.arcade = true;
    e.emit(true);
    await new Promise(r=>setTimeout(r,150));
    return true;
  }, s);
  const k = {journal:'j', map:'m', shop:'k', house:'u', help:'h', arcade:'l'}[s];
  if (k) await page.keyboard.press(k);
  else await page.evaluate(()=>document.querySelectorAll('.hud-actions .icon-btn')[3]?.click());
  await new Promise(r=>setTimeout(r,800));
  const txt = await page.evaluate(()=>{
    const m=document.querySelector('.screen-body') || document.querySelector('.arcade-hub-grid') || document.querySelector('.modal');
    return m ? m.innerText : '';
  });
  report[s] = { cyr: cyr.test(txt), sample: txt.replace(/\s+/g,' ').slice(0,110) };
  await page.keyboard.press('Escape');
  await new Promise(r=>setTimeout(r,300));
}
// care sheet + story + letter
const care = await page.evaluate(async ()=>{
  const e=window.__engine;
  const sp=Object.values(e.state.sprouts)[0];
  e.openCare(sp.id);
  await new Promise(r=>setTimeout(r,600));
  const m=document.querySelector('.care-modal');
  const t=m?m.innerText:'';
  e.closeCare();
  return t;
});
report.care = { cyr: cyr.test(care), sample: care.replace(/\s+/g,' ').slice(0,110) };

const story = await page.evaluate(async ()=>{
  const e=window.__engine;
  const id=Object.keys(e.state.sprouts)[0];
  e.openStory(id);
  await new Promise(r=>setTimeout(r,500));
  const m=document.querySelector('.story-modal');
  const t=m?m.innerText:'';
  e.finishStory();
  return t;
});
report.story = { cyr: cyr.test(story), sample: story.replace(/\s+/g,' ').slice(0,110) };

console.log(JSON.stringify({ report, errors }, null, 1));
await browser.close();
