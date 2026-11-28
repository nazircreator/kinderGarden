import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'shell',
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-gl=swiftshader','--enable-unsafe-swiftshader','--mute-audio'],
  defaultViewport: { width: 1440, height: 900 } });
const page = await browser.newPage();
const errors=[]; page.on('pageerror', e=>errors.push(e.message));
const cyr = /[\u0400-\u04FF]/;

await page.goto('http://127.0.0.1:5178/', { waitUntil:'networkidle2' });

const check = async (loc) => {
  await page.evaluate((l)=>{ localStorage.clear(); if(l) localStorage.setItem('little-sprouts-locale', l); }, loc);
  await page.reload({waitUntil:'networkidle2'});
  await new Promise(r=>setTimeout(r,1200));
  const title = await page.evaluate(()=>({
    logo: document.querySelector('.title-logo')?.textContent?.replace(/\s+/g,' ').trim(),
    btn: [...document.querySelectorAll('.title-btns button')].map(b=>b.textContent.trim())[0],
  }));
  await page.evaluate(()=>{const b=[...document.querySelectorAll('.title-btns button')][0];b&&b.click();});
  await new Promise(r=>setTimeout(r,1400));
  const game = await page.evaluate(()=>({
    brand: document.querySelector('.brand-title')?.textContent,
    zone: document.querySelector('.zp-name')?.textContent,
    hint: document.querySelector('.hint-strip')?.textContent?.replace(/\s+/g,' ').trim(),
    panels: [...document.querySelectorAll('.panel-title')].map(x=>x.textContent.trim()),
    chips: [...document.querySelectorAll('.chip')].map(c=>c.textContent.trim()),
  }));
  // диалог
  const talk = await page.evaluate(async ()=>{
    const e=window.__engine;
    const sp=Object.values(e.state.sprouts)[0]; const a=e.actors[sp.id];
    e.player.x=a.x+16; e.player.y=a.y+6; e.emit(true);
    await new Promise(r=>setTimeout(r,300));
    e.startTalk(sp.id);
    await new Promise(r=>setTimeout(r,300));
    const d={greeting:(e.dialogue?.text||'').slice(0,60), opts:e.dialogue?.options?.map(o=>o.label)};
    e.chooseTalk('listen');
    await new Promise(r=>setTimeout(r,200));
    d.reply=(e.dialogue?.text||'').slice(0,60);
    e.closeDialogue();
    return d;
  });
  // магазин
  await page.keyboard.press('Escape');
  await page.evaluate(()=>document.querySelector('.icon-btn-main')?.click());
  await new Promise(r=>setTimeout(r,700));
  const shop = await page.evaluate(()=>({
    title: document.querySelector('.screen-title')?.textContent,
    tabs: [...document.querySelectorAll('.shop-tab')].map(t=>t.textContent.trim()),
  }));
  await page.evaluate(()=>document.querySelector('.screen-close')?.click());
  return { loc: loc??'default', title, game, talk, shop };
};

for (const loc of [null,'en','ja']) {
  const r = await check(loc);
  const dump = JSON.stringify(r);
  const hasCyr = cyr.test(dump.replace(/[\u3040-\u30ff\u4e00-\u9faf]/g,''));
  console.log(loc??'default', '->', dump.slice(0,600), '| strayCyrillic:', hasCyr);
}
console.log('errors:', errors);
await browser.close();
