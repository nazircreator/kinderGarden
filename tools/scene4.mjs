import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'shell',
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-gl=swiftshader','--enable-unsafe-swiftshader','--mute-audio'],
  defaultViewport: { width: 1280, height: 800 } });
const page = await browser.newPage();
page.on('pageerror', e=>console.log('ERR', e.message));
await page.goto('http://127.0.0.1:5178/', { waitUntil:'networkidle2' });
await new Promise(r=>setTimeout(r,1100));
await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Открыть дверь|Продолжить/i.test(x.textContent||''));b&&b.click();});
await new Promise(r=>setTimeout(r,1100));

const scene = async (label, setup) => {
  if (setup) { await page.evaluate(setup); await new Promise(r=>setTimeout(r,800)); }
  const art = await page.evaluate(() => {
    const e = window.__engine;
    const W = 96, H = 40;
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const ctx = c.getContext('2d'); ctx.imageSmoothingEnabled = true;
    ctx.drawImage(e.canvas, 0, 0, W, H);
    const d = ctx.getImageData(0,0,W,H).data;
    const cls = (r,g,b) => {
      const mx=Math.max(r,g,b), mn=Math.min(r,g,b), lum=r*0.3+g*0.6+b*0.1, sat=mx-mn;
      if (lum < 38) return '@';
      if (sat < 24) return lum>185?'W':lum>125?'w':'s';
      if (g>=r && g>=b) return lum>150?'G':lum>95?'g':'d';
      if (r>g && r>b) return (g>b*1.2)? (lum>165?'Y':'y') : (lum>150?'P':'p');
      return lum>165?'C':'c';
    };
    const rows=[];
    for (let y=0;y<H;y++){ let s=''; for(let x=0;x<W;x++){const i=(y*W+x)*4; s+=cls(d[i],d[i+1],d[i+2]);} rows.push(s); }
    return rows.join('\n');
  });
  console.log('\n=== '+label+' ===');
  console.log(art);
};

await scene('ДОМ уровень 1', () => { const e=window.__engine; e.teleportToZone('home'); e.player.x=(27+9)*16; e.player.y=(2+15)*16; e.camera.x=e.player.x-e.view.w/2; e.camera.y=e.player.y-e.view.h/2; });
await scene('ЛЕСОСЕКА', () => { const e=window.__engine; e.teleportToZone('grove'); e.player.x=(24+11)*16; e.player.y=(45+8)*16; e.camera.x=e.player.x-e.view.w/2; e.camera.y=e.player.y-e.view.h/2; });
await browser.close();
