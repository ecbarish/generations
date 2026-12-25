// Optional visual and input checks. Requires Playwright and its Chromium browser.
// BROWSER_EXE may point at an installed Chrome or Chromium binary.
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const assert=require('node:assert/strict');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.BROWSER_EXE||undefined});
  try {
    for(const width of [390,1440]){
      const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      await page.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href);
      const take=async label=>{
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
        assert(await page.evaluate(()=>[...document.querySelectorAll('dialog[open]')].every(d=>d.scrollWidth<=d.clientWidth+1)));
        await page.screenshot({path:'city-'+width+'-'+label+'.png',fullPage:true});
      };
      await take('start');
      const grindBox = await page.locator('#w0').boundingBox();
      assert(grindBox && grindBox.y + grindBox.height <= 900, 'Grind beans must stay above the fold');
      for(const id of ['w0','w1','w2','h0'])await page.locator('#'+id).click();
      const beforeCue = await page.evaluate(() => {
        const grind = document.querySelector('#w0').getBoundingClientRect();
        return { x: grind.x, y: grind.y };
      });
      await page.evaluate(() => { S.won = Math.max(1, S.won); S.eventReady = 0; maybeStaffEvent(); paintStaffCue(); });
      const afterCue = await page.evaluate(() => {
        const grind = document.querySelector('#w0').getBoundingClientRect();
        return { x: grind.x, y: grind.y };
      });
      assert(Math.abs(afterCue.x - beforeCue.x) <= 2 && Math.abs(afterCue.y - beforeCue.y) <= 2, 'layout shift from staff cue exceeded 2px');
      await page.evaluate(() => { S.event = null; paintStaffCue(); });
      const tapTargets = await page.evaluate(() => [...document.querySelectorAll('button')].filter(btn => !btn.hidden && btn.offsetParent !== null).map(btn => {
        const r = btn.getBoundingClientRect();
        return { id: btn.id || btn.textContent.trim().slice(0, 24), w: r.width, h: r.height };
      }));
      assert(tapTargets.every(t => t.w >= 44 && t.h >= 44), 'tap target under 44px: ' + JSON.stringify(tapTargets.filter(t => t.w < 44 || t.h < 44)));
      const contrastOk = await page.evaluate(() => {
        function lum(c) {
          const m = c.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
          if (!m) return 0;
          const rgb = [m[1], m[2], m[3]].map(v => {
            const n = Number(v) / 255;
            return n <= 0.03928 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4);
          });
          return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
        }
        function ratio(a, b) {
          const L1 = lum(a), L2 = lum(b);
          return (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
        }
        const samples = [...document.querySelectorAll('button, h1, h2, h3, .label, #w0')].slice(0, 24);
        return samples.every(el => {
          const style = getComputedStyle(el);
          let bg = style.backgroundColor;
          let node = el;
          while (node && (bg === 'rgba(0, 0, 0, 0)' || bg === 'transparent')) {
            node = node.parentElement;
            bg = node ? getComputedStyle(node).backgroundColor : 'rgb(255,255,255)';
          }
          return ratio(style.color, bg) >= 4.5;
        });
      });
      assert(contrastOk, 'contrast below 4.5:1');
      await page.getByRole('button',{name:/City map/}).first().click();
      await take('map');
      for(const label of ['People','Property','Rivals','Exchange','My life']){
        await page.locator('dialog nav').getByText(label,{exact:true}).click();
        await take(label.replace(' ','-'));
      }
      await page.keyboard.press('Escape');
      await page.reload();
      assert.equal(await page.locator('#team').textContent(),'1');
      await page.evaluate(()=>{
        S.cash=1e9;S.won=2;S.earned=1e7;
        for(let j=0;j<3;j++){if(!biz(0).staff[j]){biz(0).staff[j]=1}syncTeam(0)}
        biz(0).sold=60;biz(0).loyalty=2;biz(1).owned=true;
        S.city.land[0]=[3,0];
        refresh();
      });
      await page.getByRole('button',{name:/Contracts/}).click();
      await page.locator('dialog').evaluate(d=>d.scrollTop=d.scrollHeight);
      await take('rival-bid');
      const bidText = await page.locator('dialog').innerText();
      assert(bidText.includes('Win chance') && bidText.includes('expected value') && bidText.includes('Margin versus volume'));
      await page.keyboard.press('Escape');
      await page.evaluate(()=>{S.event=null;S.eventReady=0;maybeStaffEvent();paintStaffCue()});
      const cueBox = await page.locator('#staffcue').boundingBox();
      assert(cueBox && cueBox.width >= 44 && cueBox.height >= 44);
      await page.locator('#staffcue').click();
      const eventText = await page.locator('dialog').innerText();
      assert(/\$\d/.test(eventText) && eventText.includes('Spark') && eventText.includes('Street reputation'));
      await take('employee-event');
      await page.keyboard.press('Escape');
      await page.getByRole('button',{name:/Property/}).first().click();
      await take('property-depth');
      await page.locator('dialog nav').getByText('Rivals',{exact:true}).click();
      await take('rivals-depth');
      await page.keyboard.press('Escape');
      await page.getByRole('button',{name:'HQ'}).click();
      await page.locator('dialog').evaluate(d=>d.scrollTop=d.scrollHeight);
      await take('exit-paths');
      await page.keyboard.press('Escape');
      await page.evaluate(()=>{selectShop(0);board()});
      await page.getByRole('button',{name:/Partner with Pizza/}).click();
      await take('festival-offer');
      await page.getByRole('button',{name:/Supply festival/}).click();
      await page.reload();
      await page.getByRole('button',{name:'Manage festival'}).click();
      await take('festival-progress');
      await page.locator('dialog').getByRole('button',{name:/Visit Pizza/}).click();
      assert.equal(await page.evaluate(()=>S.selected),1);
      await page.evaluate(()=>cityView(5));
      await take('life-start');
      await page.locator('dialog article').filter({hasText:'Backyard workshop'}).getByRole('button').click();
      await page.getByRole('button',{name:/Fill amount/}).click();
      page.once('dialog', dialog=>dialog.accept());
      await page.locator('#drawButton').click();
      await page.locator('.lifeGoal button').click();
      await page.reload();
      await page.evaluate(()=>cityView(5));
      assert(await page.evaluate(()=>hasAsset(5)));
      await take('life-workshop');
      await page.evaluate(()=>{S.cash=1e8;drawCash(9e7);luxuries.forEach((_,j)=>buyAsset(j))});
      await take('life-complete');
      assert.deepEqual(errors,[]);
      await page.close();
    }
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
