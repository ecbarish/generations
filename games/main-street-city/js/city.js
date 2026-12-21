// The city is a single, keyboard-accessible view. Each district links to
// live company data. Dialog refreshes preserve the player's scroll position.
let cityPage=0,crewPage=0;
const pages=['City map','People','Property','Rivals','Exchange','My life'];
function cityView(page=0,preserve=false){
  const top=preserve?$('dlg').scrollTop:0;
  cityPage=page;
  if(!preserve)crewPage=0;
  const nav=pages.map((title,j)=>`<button class="${page===j?'active':''}" onclick="cityView(${j})">${title}</button>`).join('');
  const content=[cityMap,peopleView,landView,rivalsView,stockView,lifeView][page]();
  modal('City Hall',`<div class="split wrap citytop"><span class="pill">Company <b id="cityCash"></b></span>
    <span class="pill orange">Personal ${money(S.city.wallet)}</span><b id="cityFlow" class="good"></b></div>
    <nav class="citynav">${nav}</nav><div id="district">${content}</div>`,'city');
  $('dlg').classList.add('city');
  $('dlg').scrollTop=top;cityLive();
}
function viewShop(i){closeDlg();selectShop(i)}
function cityLive(){
  if(panelName!=='city')return;
  $('cityCash').textContent=money(S.cash);
  $('cityFlow').textContent=money(idle())+'/s';
  if(cityPage===4){
    stocks.forEach((q,j)=>{$('quote'+j).textContent=money(sharePrice(j))});
    $('portfolio').textContent=money(portfolioValue());
    $('nextprice').textContent=60-floor(S.city.market%60)+'s';
  }
  if(cityPage===3){
    $('pressure').textContent=pressureText();
    D.forEach((d,i)=>{if(biz(i).owned){
      $('share'+i).textContent=Math.round(marketShare(i)*100)+'%';
      $('bar'+i).style.width=marketShare(i)*100+'%';
      if(!biz(i).wonRival){
        $('rival'+i).disabled=!rivalOpen(i);
        $('rival'+i).textContent=rivalOpen(i)?'Acquire · '+money(acquisition(i)):'Staff all jobs · '+min(50,floor(biz(i).sold))+'/50 sales';
      }
    }});
  }
}
function building(color,height,kind){
  let windows='';
  for(let j=0;j<height;j++){
    for(let k=0;k<3;k++)windows+='<rect x="'+(21+17*k)+'" y="'+(56-10*j)+'" width="11" height="6" rx="1" fill="'+((k+j)%2?'#ffdf95':'#3e666b')+'"/>';
  }
  const roof=51-height*10;
  return `<svg viewBox="0 0 88 86" aria-hidden="true">
    <ellipse cx="45" cy="78" rx="42" ry="6" fill="#304f493d"/>
    <path d="M13 ${roof}h55v52H13z" fill="none"/>
    <rect x="13" y="${roof}" width="55" height="${78-roof}" fill="#fff1c8"/>
    <path d="M68 ${roof}l9 5V78H68Z" fill="#a58668"/>
    <rect x="10" y="${roof}" width="61" height="6" rx="2" fill="${color}"/>${windows}
    <path d="M20 66h14v12H20zm19 0h22v9H39z" fill="#345b5e"/>
    <path d="M15 59h51l5 7H10z" fill="${color}"/><path d="M17 62h50" stroke="#ffebc3" stroke-width="5" stroke-dasharray="6 7"/>
    ${kind?'<path d="M38 '+roof+'v-10h13l-5 3 5 4H39" fill="#da6a38" stroke="#94552e"/>':''}</svg>`;
}
function cityMap(){
  let sites=D.map((d,i)=>{
    const b=biz(i);
    return `<button class="block ${b.owned?'':'vacant'}" onclick="viewShop(${i})">
      ${building(b.owned?d.color:'#83938a',b.owned?1+b.level:1,b.manager)}
      <b>${d.icon} ${d.name}</b><small>${b.owned?b.locations+' sites · Tier '+(b.level+1):money(d.cost)}</small></button>`;
  });
  sites.splice(3,0,`<button class="block park" onclick="cityView(2)"><span class="parkicon">🌳</span><b>Land office</b><small>${S.city.land.filter(x=>x[0]).length} / 4 plots</small></button>`);
  let project=civic[S.built];
  return `<p>Choose a building to visit. Each evolution adds a floor. A flag means a manager is on duty.</p>
    <div class="districtMap">${sites.join('')}</div><div class="split wrap"><h3>Public works · ${S.built}/4</h3><b class="good">+${S.built*15}% base profit</b></div>
    <p>${project?project[0]+' · '+project[1]:'Every district is complete.'}</p>
    <div class="citycards">${civic.map(([name],j)=>`<div class="note">${j<S.built?'✓':j===S.built?'◆':'○'} ${name}</div>`).join('')}</div>
    ${project?'<button onclick="closeDlg();$(\'projects\').scrollIntoView({block:\'center\'})">View project requirements</button>':''}`;
}
function peopleView(){
  const i=S.selected,b=cur(),d=D[i];
  if(!b.owned||!sum(b.staff))return '<p>Hire your first employee in Operations, then come back to meet the team.</p>';
  const all=[];
  b.people.forEach((crew,j)=>crew.forEach((p,k)=>all.push({p,j,k})));
  crewPage=min(crewPage,floor((all.length-1)/6));
  const cards=all.slice(crewPage*6,crewPage*6+6).map(({p,j,k})=>`
    <div class="card">
      <div class="split"><b>${d.icons[j]} ${p.name}</b><span class="pill">${['Junior','Senior','Lead'][p.grade]}</span></div>
      <small>${d.roles[j]} · Skill ${p.trained}/3 · Morale ${morale(b,p)}%</small>
      <div class="meter"><i style="width:${morale(b,p)}%"></i></div>
      <div class="row"><button ${p.trained>=3?'disabled':''} onclick="developStaff(${i},${j},${k},false)">${p.trained>=3?'Trained':'Train '+money(staffCost(i,j,p,false))}</button>
      <button ${p.trained<=p.grade||p.grade===2?'disabled':''} onclick="developStaff(${i},${j},${k},true)">${p.grade===2?'Lead':'Promote '+money(staffCost(i,j,p,true))}</button></div>
    </div>`).join('');
  return `<h3>${d.name} · ${all.length} workers</h3>
    <p>Team pay takes ${(100*wageRate(b)).toFixed(1)}% of each sale. Higher pay raises morale and output. No wages accrue between sales. Managers have a separate hiring fee.</p>
    <div class="row">${['Lean','Standard','Generous'].map((n,j)=>`<button class="${b.pay===j?'primary':''}" onclick="changePay(${i},${j})">${n}</button>`).join('')}</div>
    <p>Training adds 23% of base speed per level. Each promotion requires training, adds 40% and increases team pay.</p>
    <div class="citycards">${cards}</div>
    ${all.length>6?'<div class="row"><button '+(!crewPage?'disabled':'')+' onclick="crewPage--;cityView(1,true)">Previous</button><button '+((crewPage+1)*6>=all.length?'disabled':'')+' onclick="crewPage++;cityView(1,true)">Next</button></div>':''}`;
}
function landView(){
  return `<h3>Land & logistics · ${money(rental())}/s rent</h3><p>Buy land and choose one use. Rentals generate cash even when closed. Supply facilities automatically deliver materials to both listed companies, increasing profit per sale. Sell for 70% of invested capital to change plans.</p>
  <div class="citycards">${estates.map(([name,base,rent,a,b,type,cargo],j)=>{
    const [kind,level]=S.city.land[j];
    const btn=(act,label)=>`<button onclick="parcel(${j},'${act}')">${label} · ${money(parcelCost(j,act))}</button>`;
    const per=rent*2**level*(hasAsset(3)?2:1);
    return `<div class="card"><div class="split"><b>${name}</b><span class="pill">${['Vacant','Owned','Rental',type][kind]}</span></div>
      ${kind!==3?'<p>Rent · '+money(per)+'/s</p>':''}
      ${kind!==2?'<p>'+type+' · '+cargo+'<br>'+D[a].name+' + '+D[b].name+'<br>+'+(5+level*2.5)+'% per sale</p>':''}
      ${kind===0?btn('buy','Buy lot'):kind===1?btn('rent','Build rental')+btn('supply','Build '+type):level<3?btn('upgrade',kind===2?'Double rent':'Add 2.5 points'):'<small>Fully developed</small>'}
      ${kind===3&&!S.parcelSpec[j]?btn('specialize','Specialize route · pairs both firms'):kind===3?'<small>Specialized · +1.5% when both firms are open</small>':''}
      ${kind?btn('sell','Sell') :''}</div>`;
  }).join('')}</div>`;
}
function pressureText(){
  return ['Normal trading','Rival coupons','Rival clearance','Quieter streets'][floor(S.city.market/120)%4]+' · next change in '+sec(120-floor(S.city.market%120));
}
function rivalsView(){
  return `<h3 id="pressure"></h3><p>Market share sets available customer demand. Compete with pricing, brand upgrades or loyalty campaigns. After 50 sales and a full team, buying the rival adds one location and captures all local demand.</p>
    <div class="citycards">${D.map((d,i)=>{
      let b=biz(i);
      return !b.owned?'':`<div class="card"><div class="split"><b>${d.icon} ${d.name}</b><b class="good" id="share${i}"></b></div>
      <div class="meter"><i id="bar${i}"></i></div><small>${rivals[i]} · ${b.wonRival?'Acquired':'Rival'}</small>
      ${b.wonRival?'<small>Lasting perk · full local demand and quiet rival campaigns.</small>':`<button ${b.loyalty>=4?'disabled':''} onclick="compete(${i},false)">${b.loyalty>=4?'Loyalty maxed':'Loyalty +4.5 pts · '+money(d.price*12*2**b.loyalty)}</button>
      <button ${rivalPressureOpen(i)?'':'disabled'} onclick="pressureRival(${i})">${rivalPressureOpen(i)?'Pressure campaign · '+money(ceil(d.price*8)):'Pressure unlocks at 20 sales'}</button>
      <button ${rivalTalkOpen(i)&&b.deal<2?'':'disabled'} onclick="negotiateRival(${i})">${b.deal>=2?'Truce signed':rivalTalkOpen(i)?'Negotiate truce · '+money(ceil(acquisition(i)*.4)):'Negotiate after 35 sales and 2 loyalty'}</button>
      <button id="rival${i}" onclick="compete(${i},true)"></button>`}</div>`;
    }).join('')}</div>`;
}
function stockView(){
  return `<div class="split"><h3>Holdings · <span id="portfolio"></span></h3><b class="good">+${money(dividends())}/s dividends</b></div>
    <p>Fictional companies. Quotes update every game minute, next in <b id="nextprice"></b>. Sales carry a 2% fee. Dividends are paid on each share at a fixed rate.</p>
    ${stocks.map(([name,code,p,v,y],j)=>`<div class="card">
    <div class="split"><b>${code} · ${name}</b><b id="quote${j}"></b></div><small>${num(S.city.shares[j])} shares · ${money(p*y)}/s each</small>
    <div class="row">${[1,10,100,-1,-10,-100].map(n=>`<button ${n<0&&S.city.shares[j]<-n?'disabled':''} onclick="trade(${j},${n})">${n<0?'Sell':'Buy'} ${Math.abs(n)}</button>`).join('')}</div></div>`).join('')}
    <h3>Public offering</h3><p>${S.city.listed?'Public shareholders receive 15% of operating profits.':'Own three businesses to sell 15% of future operating profits for three minutes of base operating profit upfront. Rent and dividends stay yours.'}</p>
    ${S.city.listed?'':'<button class="dark" '+(owned()<3||!offering()?'disabled':'')+' onclick="listCompany()">Go public · '+money(offering())+'</button>'}`;
}
function lifeView(){
  return `<h3>Personal balance · ${money(S.city.wallet)}</h3>
  <p>Take a distribution from the company. Personal money cannot be returned to the company. Cash in your wallet and purchases survive selling the empire.</p>
  <div class="row"><input aria-label="Amount to withdraw" id="draw" type="number" min="0" step="any" value="${min(300,floor(S.cash))}"><button class="primary" onclick="drawCash(Number($('draw').value))">Withdraw</button></div>
  ${luxuries.map(([icon,name,cost,desc],j)=>row(icon,name,desc,hasAsset(j)?'<span class="pill">Owned</span>':'<button style="width:auto" '+(cost>S.city.wallet?'disabled':'')+' onclick="buyAsset('+j+')">'+money(cost)+'</button>')).join('')}`;
}
