import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'shell',
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-gl=swiftshader','--enable-unsafe-swiftshader','--mute-audio'],
  defaultViewport: { width: 1440, height: 900 } });
const page = await browser.newPage();
const errors=[]; page.on('pageerror', e=>errors.push(e.message+' | '+(e.stack||'').split('\n')[1]));
page.on('console', m=>{ if(m.type()==='error' && !/404/.test(m.text())) errors.push('console: '+m.text()); });
await page.goto('http://127.0.0.1:5178/', { waitUntil:'networkidle2' });
await new Promise(r=>setTimeout(r,900));
await page.evaluate(()=>localStorage.clear());
await page.reload({waitUntil:'networkidle2'});
await new Promise(r=>setTimeout(r,1200));
const title = await page.evaluate(()=> document.querySelector('.title-logo')?.textContent?.trim());
await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Открыть дверь/i.test(x.textContent||''));b&&b.click();});
await new Promise(r=>setTimeout(r,1400));
const out = {};
out.start = await page.evaluate(()=>({
  zone: window.__engine.zone,
  chips: [...document.querySelectorAll('.chip')].map(c=>c.textContent.trim()),
  railPanels: [...document.querySelectorAll('.panel-title')].map(x=>x.textContent.trim()),
  hudButtons: document.querySelectorAll('.hud-actions .icon-btn').length,
}));
await page.screenshot({path:'shots/v5-home-simple.png'});

// открыть магазин главной кнопкой
await page.evaluate(()=>document.querySelector('.icon-btn-main')?.click());
await new Promise(r=>setTimeout(r,800));
out.shop = await page.evaluate(()=>({
  open: !!document.querySelector('.shop-screen'),
  title: document.querySelector('.screen-title')?.textContent,
  tabs: [...document.querySelectorAll('.shop-tab')].map(t=>t.textContent.trim()),
  wallet: [...document.querySelectorAll('.wallet-chip')].map(w=>w.textContent.trim()),
  cards: document.querySelectorAll('.shop-card').length,
}));
await page.screenshot({path:'shots/v5-shop-buy.png'});

// вкладка продать
await page.evaluate(()=>{ const t=[...document.querySelectorAll('.shop-tab')].find(x=>/Продать/i.test(x.textContent||'')); t&&t.click(); });
await new Promise(r=>setTimeout(r,500));
out.sell = await page.evaluate(()=>({
  heroes: [...document.querySelectorAll('.sell-hero-title')].map(x=>x.textContent.trim()),
  buttons: [...document.querySelectorAll('.sell-actions .btn')].map(b=>b.textContent.trim()),
}));
await page.screenshot({path:'shots/v5-shop-sell.png'});

// вкладка обменять
await page.evaluate(()=>{ const t=[...document.querySelectorAll('.shop-tab')].find(x=>/Обменять/i.test(x.textContent||'')); t&&t.click(); });
await new Promise(r=>setTimeout(r,500));
out.trade = await page.evaluate(()=>({
  cards: [...document.querySelectorAll('.trade-title')].map(x=>x.textContent.trim()),
}));
await page.screenshot({path:'shots/v5-shop-trade.png'});

// вкладка улучшения
await page.evaluate(()=>{ const t=[...document.querySelectorAll('.shop-tab')].find(x=>/Улучшения/i.test(x.textContent||'')); t&&t.click(); });
await new Promise(r=>setTimeout(r,500));
out.upgrades = await page.evaluate(()=> document.querySelectorAll('.upgrade-card').length);

// продажа дров через real UI
await page.evaluate(()=>{ const t=[...document.querySelectorAll('.shop-tab')].find(x=>/Продать/i.test(x.textContent||'')); t&&t.click(); });
await new Promise(r=>setTimeout(r,400));
const sellRes = await page.evaluate(()=>{
  const e=window.__engine;
  e.state.wood = 30; e.emit(true);
  const before={coins:e.state.coins, wood:e.state.wood};
  return { before };
});
await new Promise(r=>setTimeout(r,500));
const soldUI = await page.evaluate(()=>{
  const b=[...document.querySelectorAll('.sell-actions .btn')].find(x=>/Продать все дрова/i.test(x.textContent||''));
  if (b && !b.disabled) { b.click(); return true; } return false;
});
await new Promise(r=>setTimeout(r,600));
out.sellResult = await page.evaluate((soldUi)=>({
  soldUi,
  coins: window.__engine.state.coins,
  wood: window.__engine.state.wood,
}), soldUI);
out.sellBefore = sellRes;

// обмен через UI
await page.evaluate(()=>{ const t=[...document.querySelectorAll('.shop-tab')].find(x=>/Обменять/i.test(x.textContent||'')); t&&t.click(); });
await new Promise(r=>setTimeout(r,400));
const exch = await page.evaluate(()=>{
  const e=window.__engine;
  e.state.coins = 100;
  const before={coins:e.state.coins, seeds:e.state.seeds};
  const b=[...document.querySelectorAll('.trade-card .btn')].find(x=>/\+10 семян/i.test(x.textContent||''));
  if (b && !b.disabled) { b.click(); }
  return { before, blocked: !b };
});
await new Promise(r=>setTimeout(r,500));
out.tradeResult = await page.evaluate((x)=>({
  before: x.before, after: { coins: window.__engine.state.coins, seeds: window.__engine.state.seeds },
}), exch);

console.log(JSON.stringify({ title, out, errors }, null, 1));
await browser.close();
