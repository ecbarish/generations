// The founder's balance is separate from company capital. Personal assets
// survive an exit. All other assets belong to the company being sold.
const estates = [
  ['Orchard Lane',240,1.1,0,1,'Orchard','Fruit, coffee and produce'],
  ['Harbor Works',4400,19,2,3,'Factory','Parts and prefabricated walls'],
  ['Station Row',65000,290,4,5,'Warehouse','Linens and computer hardware'],
  ['Skyline Pier',1800000,8300,5,6,'Freight terminal','Precision components']
];
const luxuries = [
  ['🛵','City scooter',300,'Add one unit per manual action.'],
  ['🏡','Garden cottage',6000,'Add 10% to staff productivity.'],
  ['🚘','Vintage coupe',65000,'Raise demand by 15%.'],
  ['⛵','Lake house',950000,'Double rental income.'],
  ['✈️','Executive jet',18000000,'Add 20% to sale value.'],
  ['🛠️','Backyard workshop',1800,'Save 15% on equipment before rounding.'],
  ['🚤','Sport boat',225000,'Host client outings. Save 20% on advertising.'],
  ['🏙️','Skyline penthouse',4200000,'Save 15% on opening extra locations.'],
  ['🛥️','Private yacht',45000000,'Host leadership retreats. Save 25% on manager hires.']
];
const stocks = [
  ['Pine Utilities','PNE',12,.08,0.0008],
  ['Coastal Freight','CST',47,.21,0.00035],
  ['Lunar Robotics','LNR',118,.39,0]
];
const rivals = ['Juniper Roast','Vespa Pie','Atlas Auto','Pinnacle Homes','Cove Suites','Pixel Labs','Comet Cargo'];
const names = ['Alex','Mira','Tess','Finn','Casey','Ren','Cleo','Milo','Luca','Ivy','Dev','Nora','Tariq','Jules','Ada','Hugo'];
const surnames = ['Reed','Lane','West','Park','Finn','Hart','Cole','Wu','Rivera','Bell','Rossi','Nguyen','Patel','Brooks','Cruz','Kim'];
function founder(){
  return {wallet:0,assets:[],land:estates.map(()=>[0,0]),shares:[0,0,0],market:0,listed:false,
    rental:0,dividends:0,withdrawn:0};
}
function department(){
  return {people:[[],[],[]],pay:1,wonRival:false,loyalty:0,deal:0,pressureUntil:0};
}
function personName(i,j,k){
  const id=i*47+j*7+k*29;
  return names[id%16]+' '+surnames[(floor(id/16)+id)%16]+(k>=256?' '+(1+floor(k/256)):'');
}
function person(i,j,k,state){
  const bag=state||S;
  bag.hireSerial=(bag.hireSerial||0)+1;
  return {name:personName(i,j,k),grade:0,trained:0,spark:0,uid:i+'-'+j+'-'+bag.hireSerial};
}
function syncTeam(i){
  const b=biz(i);
  for(const j of range){
    let crew=b.people[j];
    while(crew.length<b.staff[j])crew.push(person(i,j,crew.length));
  }
}
function hasAsset(j){return S.city.assets.includes(j)}
function sharePrice(j,at=S.city.market){
  const [,symbol,base,volatility]=stocks[j],period=floor(at/60);
  const wave=.6*Math.sin(period*.84+j*2)+.4*Math.sin(period*2.11+j);
  return Math.round(base*100*(1+volatility*wave))/100;
}
function portfolioValue(){
  return sum(stocks.map((_,j)=>S.city.shares[j]*sharePrice(j)));
}
function dividends(){
  return sum(stocks.map((d,j)=>S.city.shares[j]*d[2]*d[4]));
}
function rental(){
  return sum(estates.map((d,j)=>S.city.land[j][0]===2?d[2]*2**S.city.land[j][1]:0))*(hasAsset(3)?2:1);
}
function extras(){return rental()+dividends()}
function districtTick(dt){
  const rent=rental()*dt,div=dividends()*dt;
  S.city.market+=dt;
  S.city.rental+=rent;
  S.city.dividends+=div;
  S.cash+=rent+div;
}
function supply(i){
  let benefit=0;
  estates.forEach((d,j)=>{
    const [kind,level]=S.city.land[j];
    if(kind===3&&(d[3]===i||d[4]===i))benefit+=.05+.025*level;
  });
  return 1+benefit;
}
function morale(b,p){
  return min(100,76+(b.pay-1)*16+p.grade*5+p.trained*2);
}
function strength(b,j){
  const crew=b.people[j];
  if(!crew.length)return b.staff[j];
  return sum(crew.map(p=>(1+.23*p.trained+.4*p.grade+.08*(p.spark||0))*(1+(morale(b,p)-76)/100)));
}
function wageRate(b){
  const size=sum(b.staff);
  if(!size)return 0;
  const grades=sum(b.people.flat().map(p=>p.grade));
  return [.025,.07,.135][b.pay]+.02*grades/size;
}
function marketShare(i,mode=biz(i).mode){
  const b=biz(i);
  if(b.wonRival)return 1;
  let pressure=[0,.08,.18,.04][floor(S.city.market/120)%4];
  if(b.deal>=2)pressure*=.45;
  if(b.pressureUntil>now())pressure*=.35;
  const negotiated=b.deal>=2?.06:0;
  return max(.24,min(.96,.72+(.08*(1-mode))+.035*b.marketing+.045*b.level+.045*b.loyalty+negotiated-pressure));
}
function acquisition(i){
  const base=ceil(D[i].price*(220+35*i)*(1+.25*biz(i).level));
  return (S.reputation||0)>=3?ceil(base*.95):base;
}
function rivalOpen(i){return biz(i).owned&&full(biz(i))&&biz(i).sold>=50}
function rivalPressureOpen(i){return biz(i).owned&&full(biz(i))&&biz(i).sold>=20&&!biz(i).wonRival}
function rivalTalkOpen(i){return biz(i).owned&&full(biz(i))&&biz(i).sold>=35&&biz(i).loyalty>=2&&!biz(i).wonRival}
function payFor(cost,action){
  if(!spend(cost))return toast('Need '+money(cost-S.cash)+' more.');
  action();
  finishDeal();
}
function finishDeal(){
  check();refresh();if(panelName==='city')cityView(cityPage,true);
}
function parcelCost(j,action){
  const [kind,level]=S.city.land[j],base=estates[j][1];
  if(action==='buy')return base;
  if(action==='rent')return ceil(.8*base);
  if(action==='supply')return ceil(1.3*base);
  if(action==='upgrade')return ceil(base*1.7*2**level);
  if(action==='specialize')return ceil(base*.9);
  const invested=base+(kind>=2?ceil(base*(kind===2?.8:1.3)):0);
  let total=invested;
  for(let k=0;k<level;k++)total+=ceil(base*1.7*2**k);
  return floor(.7*total);
}
function parcel(j,action){
  advance(now());
  const lot=S.city.land[j],cost=parcelCost(j,action);
  if(action==='sell'&&lot[0]){
    if(!confirm('Sell '+estates[j][0]+' and end its benefits for '+money(cost)+'?'))return;
    S.cash+=cost;S.city.land[j]=[0,0];S.parcelSpec[j]=0;log('Sold '+estates[j][0]);finishDeal();return;
  }
  const kind={buy:1,rent:2,supply:3}[action];
  if(action==='upgrade'){
    if(lot[0]<2||lot[1]>=3)return;
  }else if(action==='specialize'){
    if(lot[0]!==3||S.parcelSpec[j])return;
    payFor(parcelCost(j,'specialize'),()=>{
      S.parcelSpec[j]=1;
      log(estates[j][0]+' specialized its supply route.');
    });
    return;
  }else if(!kind||lot[0]!==Number(kind>1))return;
  payFor(cost,()=>{
    if(action==='upgrade')lot[1]++;else lot[0]=kind;
    log(estates[j][0]+' • '+['','Land purchased','Rental property','Supply route'][lot[0]]);
  });
}
function developStaff(i,j,k,promote){
  advance(now());
  let b=biz(i),p=b.people[j][k];
  if(!p||!b.owned)return;
  if(promote?(p.grade>=2||p.trained<=p.grade):p.trained>=3)return;
  let cost=staffCost(i,j,p,promote);
  payFor(cost,()=>{
    if(promote)p.grade++;else p.trained++;
    log(p.name+(promote?' earned a promotion.':' finished training.'));
  });
}
function staffCost(i,j,p,promote){
  return ceil(D[i].hire[j]*(promote?1.6*2**p.grade:.6*2**p.trained));
}
function changePay(i,n){advance(now());biz(i).pay=n;finishDeal()}
function compete(i,buyout){
  advance(now());
  const b=biz(i);
  if(!b.owned||b.wonRival)return;
  if(buyout){
    if(!rivalOpen(i))return;
    payFor(acquisition(i),()=>{
      b.wonRival=true;b.deal=3;b.locations++;
      log(rivals[i]+' joined your company with a new branch.');
    });
  }else if(b.loyalty<4){
    payFor(D[i].price*12*2**b.loyalty,()=>{b.loyalty++});
  }
}
function pressureRival(i){
  advance(now());
  const b=biz(i);
  if(!rivalPressureOpen(i))return;
  payFor(ceil(D[i].price*8),()=>{
    b.deal=max(b.deal,1);
    b.pressureUntil=now()+180000;
    log('You pressed '+rivals[i]+'. Their street campaign quieted for three minutes.');
  });
}
function negotiateRival(i){
  advance(now());
  const b=biz(i);
  if(!rivalTalkOpen(i)||b.deal>=2)return;
  payFor(ceil(acquisition(i)*.4),()=>{
    b.deal=2;
    b.loyalty=min(4,b.loyalty+1);
    log(rivals[i]+' signed a truce. Their campaigns eased and your shop keeps more of the street.');
  });
}
function drawCash(amount){
  advance(now());
  if(!Number.isFinite(amount)||amount<=0||amount>S.cash)return;
  S.cash-=amount;S.city.wallet+=amount;S.city.withdrawn+=amount;
  finishDeal();
}
function buyAsset(j){
  if(!Number.isInteger(j)||!luxuries[j])return;
  const cost=luxuries[j][2];
  advance(now());
  if(hasAsset(j)||S.city.wallet<cost)return;
  S.city.wallet-=cost;S.city.assets.push(j);
  if(S.city.goal===j)delete S.city.goal;
  log('Personal purchase • '+luxuries[j][1]);finishDeal();
}
function trade(j,count){
  advance(now());
  const c=S.city,p=sharePrice(j);
  if(!Number.isSafeInteger(count)||!count||c.shares[j]+count<0||c.shares[j]+count>1e12)return;
  if(count>0&&!spend(p*count))return toast('Insufficient company cash.');
  if(count<0)S.cash+=-p*count*.98;
  c.shares[j]+=count;finishDeal();
}
function offering(){return floor(180*max(0,idle(Infinity)-extras()))}
function listCompany(){
  advance(now());
  if(S.city.listed||owned()<3||!offering())return;
  if(!confirm('Sell 15% of future operating profits this run for '+money(offering())+'?'))return;
  S.cash+=offering();S.city.listed=true;log('Public offering completed. Investors receive 15% of operations.');finishDeal();
}
function validateEmpire(s,integer,valid,arr){
  const c=s.city;
  if(!c||![c.wallet,c.market,c.dividends,c.rental,c.withdrawn].every(v=>valid(v))||
    typeof c.listed!=='boolean'||!arr(c.shares,3,n=>integer(n))||
    !Array.isArray(c.assets)||new Set(c.assets).size!==c.assets.length||!c.assets.every(j=>integer(j,luxuries.length-1))||
    (c.goal!=null&&(!integer(c.goal,luxuries.length-1)||c.assets.includes(c.goal)))||
    !arr(c.land,4,x=>arr(x,2,n=>integer(n,3))&&(x[0]>=2||!x[1])))throw Error('Invalid holdings');
  s.biz.forEach((b,i)=>{
    if(!integer(b.pay,2)||typeof b.wonRival!=='boolean'||!integer(b.loyalty,4)||
      !arr(b.people,3,a=>Array.isArray(a)))throw Error('Invalid team');
    if(b.deal==null)b.deal=b.wonRival?3:0;
    if(b.pressureUntil==null)b.pressureUntil=0;
    if(!integer(b.deal,3)||!valid(b.pressureUntil))throw Error('Invalid rival deal');
    b.people.forEach((crew,j)=>{
      if(crew.length>b.staff[j])throw Error('Too many staff');
      while(crew.length<b.staff[j])crew.push(person(i,j,crew.length,s));
      crew.forEach((p,k)=>{
        if(!integer(p.grade,2)||!integer(p.trained,3)||p.grade>p.trained)throw Error('Invalid training');
        if(p.spark==null)p.spark=0;
        if(!integer(p.spark,2))throw Error('Invalid staff spark');
        if(p.uid==null||typeof p.uid!=='string'||!p.uid)p.uid=i+'-'+j+'-slot-'+k;
        p.name=personName(i,j,k);
      });
    });
  });
}
