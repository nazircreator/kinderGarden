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
await new Promise(r=>setTimeout(r,1100));

const measure = async (label) => {
  const m = await page.evaluate(()=>{
    const r=(el)=> el? {w:Math.round(el.getBoundingClientRect().width), h:Math.round(el.getBoundingClientRect().height)} : null;
    return { win:[innerWidth,innerHeight], overflow: document.documentElement.scrollHeight>innerHeight+2,
             modal: r(document.querySelector('.screen-modal')), body: r(document.querySelector('.screen-body')) };
  });
  console.log(label, JSON.stringify(m));
};

await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Открыть дверь/i.test(x.textContent||''));b&&b.click();});
await new Promise(r=>setTimeout(r,1200));
await measure('DESKTOP');
await page.evaluate(()=>document.querySelector('.icon-btn-main')?.click());
await new Promise(r=>setTimeout(r,700));
await measure('DESKTOP+SHOP');
await page.screenshot({path:'shots/v5-shop-desktop.png'});
await page.keyboard.press('Escape');

// мобильный
await page.setViewport({ width: 420, height: 860, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await new Promise(r=>setTimeout(r,700));
await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Открыть дверь|Продолжить/i.test(x.textContent||''));b&&b.click();});
await new Promise(r=>setTimeout(r,1200));
await measure('MOBILE');
await page.evaluate(()=>document.querySelector('.icon-btn-main')?.click());
await new Promise(r=>setTimeout(r,700));
await measure('MOBILE+SHOP');
const tabs = await page.evaluate(()=>[...document.querySelectorAll('.shop-tab')].map(t=>t.textContent.trim()));
await page.screenshot({path:'shots/v5-shop-mobile.png'});
// вкладка продать на мобильном
await page.evaluate(()=>{ const t=[...document.querySelectorAll('.shop-tab')].find(x=>/Продать/i.test(x.textContent||'')); t&&t.click(); });
await new Promise(r=>setTimeout(r,500));
await page.screenshot({path:'shots/v5-shop-sell-mobile.png'});
console.log('mobile tabs:', JSON.stringify(tabs));
console.log('errors:', errors);
await browser.close();
