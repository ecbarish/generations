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
      await page.keyboard.press('Escape');
      await page.evaluate(()=>{S.event=null;S.eventReady=0;maybeStaffEvent();paintStaffCue()});
      await page.locator('#staffcue').click();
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
      assert.deepEqual(errors,[]);
      await page.close();
    }
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
