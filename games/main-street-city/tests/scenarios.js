function wait(ms){elapse(ms);tick()}
function near(a,b){assert(Math.abs(a-b)<1e-6*Math.max(1,Math.abs(b)),a+' != '+b)}
assert(!saveHeld);
work(0);work(1);work(2);
assert.equal(S.cash,30);
transact('hire',0);
assert.equal(S.cash,35);
wait(5000);
for(let k=0;k<5;k++){work(1);work(2)}
transact('hire',1);
wait(8000);
for(let k=0;k<8;k++)work(2);
transact('hire',2);
near(idle(),9.3);
board();accept(0);wait(43000);
assert.equal(S.stars,1);study(0);
board();accept(1);wait(76000);
assert(!S.order);assert.equal(S.won,1);
const old=JSON.parse(JSON.stringify(S));
delete old.city;
for(const b of old.biz)for(const k of Object.keys(department()))delete b[k];
let restored=read(JSON.stringify(old));
assert.equal(restored.biz[0].people[2].length,1);
assert.equal(restored.cash,S.cash);
assert.equal(restored.tech[0],1);
assert.throws(()=>read('{"biz":[]}'));
S.cash=1e10;
const original=calc(0).rates[0];
developStaff(0,0,0,true);assert.equal(cur().people[0][0].grade,0);
developStaff(0,0,0,false);developStaff(0,0,0,true);
assert(calc(0).rates[0]>original);
changePay(0,2);assert(wageRate(cur())>.13);
for(let i=0;i<7;i++){
  selectShop(i);S.cash=1e14;if(i)transact('open');
  for(let j=0;j<3;j++){
    transact('hire',j);transact('gear',j);transact('mode',j);
    assert(calc(i).profit>=0);
  }
  transact('boss',i%3);transact('pulse');transact('location');transact('evolve');transact('auto');transact('market');
  for(let j=0;j<4;j++)change(j);
  board();accept(0);wait(120000);assert(!S.order);assert(cur().manager);
  for(let j=0;j<6;j++){cityView(j);cityLive();closeDlg()}
  assert.equal(cur().locations,2);
  compete(i,false);compete(i,true);assert(biz(i).wonRival);assert.equal(biz(i).locations,3);
}
S.reserve=S.cash;
let c=S.cash;reinvest();assert.equal(S.cash,c);S.reserve=0;
reinvest();assert(S.cash<c);
S.biz.forEach(b=>{b.auto=false;b.stock=[0,0]});
parcel(0,'buy');parcel(0,'rent');parcel(0,'upgrade');near(rental(),2.2);
parcel(1,'buy');parcel(1,'supply');near(supply(2),1.05);parcel(1,'upgrade');near(supply(3),1.075);
parcel(1,'sell');near(supply(2),1);
{
  const prior=S.cash;
  drawCash(Infinity);drawCash(-5);drawCash(S.cash+1);buyAsset(5);
  assert.equal(S.cash,prior);assert.equal(S.city.wallet,0);
  pinGoal(5);assert.equal(read(JSON.stringify(S)).city.goal,5);
  $('draw').value='1800';requestDraw();
  assert.equal(S.cash,prior-1800);assert.equal(S.city.wallet,1800);
  const oldGear=gcost(0,0);
  buyAsset(5);buyAsset(5);
  assert.equal(S.city.wallet,0);assert.equal(S.city.assets.length,1);
  assert.equal(wealthGoal(),0);assert(gcost(0,0)<oldGear);
  assert(lifeView().includes('Backyard workshop'));
  const bad=JSON.parse(JSON.stringify(S));bad.city.assets.push(5);
  assert.throws(()=>read(JSON.stringify(bad)));
  bad.city.assets=[0,1,2,3,4];delete bad.city.goal;
  assert.equal(read(JSON.stringify(bad)).city.assets.length,5);
  bad.city.goal=999;assert.throws(()=>read(JSON.stringify(bad)));
  closeDlg();
}
const priorCosts=[mcost(0),lcost(0),bossCost(0)];
drawCash(8e7);luxuries.forEach((_,j)=>buyAsset(j));near(rental(),4.4);
assert(mcost(0)<priorCosts[0]&&lcost(0)<priorCosts[1]&&bossCost(0)<priorCosts[2]);
assert(lifeView().includes('Estate complete'));
assert.equal(wealthGoal(),undefined);
trade(0,10);trade(1,100);trade(2,1);assert(dividends()>0);
trade(2,-10);assert.equal(S.city.shares[2],1);
trade(2,-1);assert.equal(S.city.shares[2],0);
let prev=sharePrice(1);wait(60000);assert.notEqual(sharePrice(1),prev);
let value=calc(0).price;listCompany();near(calc(0).price,.85*value);
let start=S.cash,base=idle(Infinity);
wait(36e6);near(S.cash-start,base*28800);
for(let k=0;k<4;k++){
  startProject();assert(S.project);wait(1200000);
  assert.equal(S.built,k+1);assert.equal(S.project,null);
  assert.equal(read(JSON.stringify(S)).built,k+1);
}
let modern=read(JSON.stringify(S));assert(modern.city.listed);
modern.city.land[0][0]=-1;assert.throws(()=>read(JSON.stringify(modern)));
hq();milestones();menu();reserve();
// Festival quotas are independent. Surplus from one cannot fill the other.
{
  const before=JSON.stringify(S);
  const choices=festivalChoices(0);
  assert.equal(choices.length,6);
  assert(choices.every((v,j)=>!j||v.seconds>=choices[j-1].seconds));
  const pair=festivalOffer(0,1);
  near(festivalPlan(pair).seconds,Math.max(pair.qty/calc(0).flow,pair.partner.qty/calc(1).flow));
  const savedCrew=biz(1).people[1], count=biz(1).staff[1];
  biz(1).people[1]=[];biz(1).staff[1]=0;
  assert.equal(festivalChoices(0).at(-1).j,1);
  assert(festivalPlan(pair).label.includes(D[1].jobs[1]));
  pair.partner.done=pair.partner.qty;
  assert(Number.isFinite(festivalPlan(pair).seconds));
  biz(1).people[1]=savedCrew;biz(1).staff[1]=count;
  assert(festivalMenu(0).includes('Pizza'));
  previewFestival(0,1);accept(0);board();
  let order=S.order;
  const stars=S.stars, won=S.won, cash=S.cash;
  sell(2,1,1);
  assert.equal(order.done,0);
  sell(1,order.partner.qty*2,1);
  assert.equal(order.partner.done,order.partner.qty);
  assert.equal(S.stars,stars);
  S=read(JSON.stringify(S));
  const heldFestival=JSON.stringify(S.order);
  offers=[offer(0,false),offer(0,true)];
  placeBid(0,'undercut');
  assert.equal(JSON.stringify(S.order),heldFestival);
  const broken=JSON.parse(JSON.stringify(S));
  broken.order.partner.i=0;
  assert.throws(()=>read(JSON.stringify(broken)));
  broken.order.partner.i=1;broken.order.partner.done=-1;
  assert.throws(()=>read(JSON.stringify(broken)));
  sell(0,order.qty,1);sell(0,1,1);paint();
  assert.equal(S.order,null);assert.equal(S.stars,stars+2);assert.equal(S.won,won+1);
  near(S.cash,cash+2+order.partner.qty*2+order.qty+order.reward);
  previewFestival(1,0);accept(0);cancelOrder();assert.equal(S.order,null);
  previewFestival(0,1);accept(0);
  elapse(3600000);advance(now());
  assert.equal(S.order,null);assert.equal(S.stars,stars+4);
  S=read(before);closeDlg();
}
// A pinned savings goal and earlier purchases survive every exit.
const preExit=JSON.stringify(S);
for(const path of ['sale','franchise','family']){
  S=read(preExit);
  S.city.assets=S.city.assets.filter(j=>j!==8);
  S.city.goal=8;
  exitEmpire(path);
  assert.equal(S.legacy,path);
  assert.equal(read(JSON.stringify(S)).city.goal,8);
  assert.equal(wealthGoal(),8);
  assert(hasAsset(5)&&!hasAsset(8));
  assert.equal(S.city.wallet,JSON.parse(preExit).city.wallet);
}
S=read(preExit);
let wallet=S.city.wallet;sellAll();
assert.equal(owned(),1);assert(S.prestige>0);assert.equal(S.tech[0],1);
assert.equal(S.city.wallet,wallet);assert.equal(S.city.assets.length,luxuries.length);
assert.equal(bossCost(0),ceil(D[0].price*65*.75));
assert.equal(gcost(0,0),ceil(D[0].hire[0]*2.5*.85*(1-.08*S.tech[2])));
assert.equal(rental(),0);assert.equal(portfolioValue(),0);assert(!S.city.listed);
assert(!festivalMenu(0).includes('Partner with'));
save();assert(!saveHeld);assert(localStorage.getItem(key));
