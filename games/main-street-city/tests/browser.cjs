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
      for(const id of ['w0','w1','w2','h0'])await page.locator('#'+id).click();
      await page.getByRole('button',{name:/City map/}).first().click();
      await take('map');
      for(const label of ['People','Property','Rivals','Exchange','My life']){
        await page.locator('dialog nav').getByText(label,{exact:true}).click();
        await take(label.replace(' ','-'));
      }
      await page.keyboard.press('Escape');
      await page.reload();
      assert.equal(await page.locator('#team').textContent(),'1');
      await page.evaluate(()=>{S.cash=1e6;selectShop(1);transact('open');selectShop(0);board()});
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
