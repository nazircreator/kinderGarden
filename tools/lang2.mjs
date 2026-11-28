import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'shell',
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-gl=swiftshader','--enable-unsafe-swiftshader','--mute-audio'],
  defaultViewport: { width: 1440, height: 900 } });
const page = await browser.newPage();
const errors=[]; page.on('pageerror', e=>errors.push(e.message));
await page.goto('http://127.0.0.1:5178/', { waitUntil:'networkidle2' });
await new Promise(r=>setTimeout(r,900));
await page.evaluate(()=>localStorage.clear());
await page.reload({waitUntil:'networkidle2'});
await new Promise(r=>setTimeout(r,1200));
await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/дверь/i.test(x.textContent||''));b&&b.click();});
await new Promise(r=>setTimeout(r,1300));

const talkIn = async (loc) => {
  await page.evaluate((l)=>{
    localStorage.setItem('little-sprouts-locale', l);
  }, loc);
  await page.reload({waitUntil:'networkidle2'});
  await new Promise(r=>setTimeout(r,1100));
  await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Продолжить|Continue|つづける/i.test(x.textContent||''));b&&b.click();});
  await new Promise(r=>setTimeout(r,1200));
  return page.evaluate(async ()=>{
    const e=window.__engine;
    const sp=Object.values(e.state.sprouts)[0]; const a=e.actors[sp.id];
    e.player.x=a.x+16; e.player.y=a.y+6; e.emit(true);
    await new Promise(r=>setTimeout(r,300));
    e.startTalk(sp.id);
    await new Promise(r=>setTimeout(r,300));
    const opts=[...e.dialogue.options.map(o=>o.label)];
    const greeting=(e.dialogue.text||'').slice(0,60);
    e.chooseTalk('listen');
    await new Promise(r=>setTimeout(r,200));
    const reply=(e.dialogue?.text||'').slice(0,70);
    e.closeDialogue();
    return { greeting, opts, reply };
  });
};

const ru = await talkIn('ru');
console.log('RU:', JSON.stringify(ru, null, 1));
const en = await talkIn('en');
console.log('EN:', JSON.stringify(en, null, 1));
const ja = await talkIn('ja');
console.log('JA:', JSON.stringify(ja, null, 1));
console.log('errors:', errors);
await browser.close();
